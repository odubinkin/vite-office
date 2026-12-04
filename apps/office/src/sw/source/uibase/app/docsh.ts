/**
 * @fileoverview Reimplements the bounded Writer document-shell load/save boundary from pinned
 * `sw/source/uibase/app/docsh.cxx` and `docshini.cxx`.
 */
import { GetNumRuleFromPool } from "../../core/doc/poolfmt-num";
import { SwXTextDocument } from "../uno/unotxdoc";
import { MapUnit } from "../../../../tools/inc/mapunit";
import type { XmlPackage } from "../../../../svl/source/misc/storage";
import { SfxObjectShell, type SfxObjectShellState } from "../../../../sfx2/source/doc/objsh";
import { ThrowFilterLoadError } from "../../../../sfx2/source/doc/objstor";
import { createSfxShell, type SfxShell } from "../../../../sfx2/source/control/shell";
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { FindPageDescByName } from "../../core/doc/poolfmt-page";
import { findCharacterStyle } from "../../core/doc/docfmt";
import { SetAttrMode } from "../../../inc/swtypes";
import { SwGetPoolIdFromName } from "../../../inc/SwGetPoolIdFromName";
import { SwStyleNameMapper } from "../../core/doc/SwStyleNameMapper";
import { SwFormatCharFormat } from "../../core/txtnode/fmtatr2";
import { KEY_MOD1, KEY_SHIFT } from "../../../../vcl/keycodes";
import type { SwView } from "../uiview/view";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { createWriterDocStyleInterface, execStyleSheet, updateStyle, makeByExample } from "./docst";
import { findParagraphStyle, findFrameStyle, hasListStyle, noListStyle } from "./docstyle";
import {
  acquireSfxMedium,
  type SfxMedium,
  type SfxMediumInput,
  type SfxMediumInputOrInstance,
  type SfxMediumOperation,
} from "../../../../sfx2/source/doc/docfile";
import { type SfxUndoAction, type SfxUndoSavePosition } from "../../../../svl/source/undo/undo";
import { MIMETYPE_OASIS_OPENDOCUMENT_TEXT as ODT_MIMETYPE } from "../../../../comphelper/inc/documentconstants";
import { SwClient, SwModify, subscribeToSwModify } from "../../../inc/calbck";
import type { SwModelHint } from "../../../inc/hints";
import { SwDoc, type SwDocOptions } from "../../core/doc/doc";
import { SvxAutoKernItem } from "../../../../editeng/inc/autokernitem";
import { SvxOpticalSizingItem } from "../../../../editeng/inc/opticalsizingitem";
import { RES_CHRATR_AUTOKERN, RES_CHRATR_OPTICAL_SIZING } from "../../../inc/hintids";
import { SwASCWriter } from "../../filter/ascii/wrtasc";
import { RtfExport } from "../../filter/ww8/rtfexport";
import { RtfDocumentImpl } from "../../writerfilter/rtftok/rtfdocumentimpl";
import { DocxExport } from "../../filter/ww8/docxexport";
import { importOOXML } from "../../writerfilter/filter/WriterFilter";
import { MarkdownReader } from "../../filter/md/swmd";
import { SwMDWriter } from "../../filter/md/wrtmd";
import type { DefaultFontDevice } from "../../core/doc/default-font";
import type { SwUndoRedoContext } from "../../core/undo/undobj";
import {
  createOdtFilterDocument,
  createInlineOdtFilterService,
  OdtFilterError,
  restoreOdtFilterDocument,
  type OdtFilterOperationOptions,
  type OdtFilterService,
} from "../../filter/xml/odt-filter-service";

/** Writer document shell that owns lifecycle/medium state around a model-only SwDoc. */
export class SwDocShell extends SfxObjectShell {
  /** MIME type used by Writer's OpenDocument Text filter. */
  public static readonly ODT_MEDIA_TYPE = ODT_MIMETYPE;
  /** MIME type of a non-macro Writer OOXML document. */
  public static readonly DOCX_MEDIA_TYPE =
    "application/vnd.openxmlformats-officedocument.wordprocessingml.document";

  private openRequestGeneration = 0;
  private importModel: SwXTextDocument | undefined;
  private readonly modelClient: SwClient;
  private readonly notifications = new SwModify();
  private readonly defaultFontDevice: DefaultFontDevice | undefined;
  private readonly defaultLocale: string;
  private view: SwView | undefined;
  private readonly commandShell = createSfxShell(this, createWriterDocStyleInterface());

  /** Creates a shell around an existing Writer model and explicit object-shell state. @param document - Active model. @param documentState - Shell lifecycle state. @param medium - Current medium. @param odtFilter - ODT filter service. @param copyDocxExportDocument - Optional isolated document copy from the host. @returns Nothing. */
  public constructor(
    private document: SwDoc,
    documentState: SfxObjectShellState,
    medium: SfxMediumInput = { kind: "untitled", name: documentState.title },
    private readonly odtFilter: OdtFilterService = createInlineOdtFilterService(),
    private readonly copyDocxExportDocument?: (document: SwDoc) => SwDoc,
  ) {
    super(documentState, medium);
    this.SetMapUnit(MapUnit.MapTwip);
    this.defaultFontDevice = document.GetDefaultFontDevice();
    this.defaultLocale = document.GetLocale();
    this.BindUndoManager();
    if (documentState.isModified) this.document.GetUndoManager().ClearSavePosition();
    this.modelClient = new SwClient(
      /** Relays one model notification into shell policy. @param _source - Model source. @param hint - Typed hint. @returns Nothing. */ (
        _source,
        hint,
      ) => this.ReceiveModelHint(hint),
    );
    this.modelClient.RegisterToModify(document.GetDocumentStateManager());
  }

  /** Borrows the stable Writer API model used by import filters; model replacement invalidates its ranges. @returns Import-facing model. */
  public GetModel(): SwXTextDocument {
    this.EnsureOpen();
    return (this.importModel ??= new SwXTextDocument(this.document));
  }

  /** Returns the shell-owned Writer model. @returns Active model. */
  public GetDoc(): SwDoc {
    return this.document;
  }

  /** Serializes the complete body through Writer's native ASCII filter. @returns Plain text. */
  public SerializeText(): string {
    this.EnsureOpen();
    return new SwASCWriter().WriteDocument(this.document);
  }

  /** Serializes the live Writer model through the native RTF writer. @returns RTF bytes. */
  public SerializeRtf(): Uint8Array {
    this.EnsureOpen();
    return RtfExport.WriteDocument(this.document, this.GetTitle());
  }

  /** Serializes the live Writer document through its OOXML export filter. @returns DOCX bytes. */
  public async SerializeDocx(): Promise<Uint8Array> {
    this.EnsureOpen();
    const document = this.document;
    const saved = document
      .GetIDocumentRedlineAccess()
      .GetRedlineTable()
      .entries()
      .some(
        /** Finds redlines that Word export must show before traversing runs. @param range - Original range. @returns Whether it owns saved content. */ (
          range,
        ) => range.GetContentIdx() !== undefined,
      );
    if (!saved || !this.copyDocxExportDocument) return DocxExport.WriteDocument(document);
    const exportDocument = this.copyDocxExportDocument(document);
    try {
      exportDocument.GetIDocumentRedlineAccess().ShowChanges();
      return await DocxExport.WriteDocument(exportDocument);
    } finally {
      exportDocument.Dispose();
    }
  }

  /** Serializes the live Writer model through the native Markdown writer. @returns UTF-8 Markdown bytes. */
  public SerializeMarkdown(): Uint8Array {
    this.EnsureOpen();
    return new SwMDWriter().WriteDocument(this.document);
  }

  /** Reads Markdown before atomically replacing the active model. @param bytes - Complete UTF-8 stream. @param metadata - Target identity. @param medium - Source medium. @returns Installed model. */
  public OpenMarkdown(
    bytes: Uint8Array,
    metadata: SfxObjectShellState,
    medium: SfxMediumInput,
  ): SwDoc {
    this.EnsureOpen();
    const document = new MarkdownReader().Read(
      bytes,
      {
        ...(this.defaultFontDevice === undefined
          ? {}
          : { defaultFontDevice: this.defaultFontDevice }),
        locale: this.defaultLocale,
      },
      URL.canParse(medium.name) ? medium.name : "",
    );
    const state: SfxObjectShellState = Object.freeze({
      ...metadata,
      isModified: false,
      lifecycle: "saved",
      recoveryGeneration: null,
    });
    return this.ReplaceDocument(
      document,
      state,
      setMediumOperation(acquireSfxMedium(medium), "open", "succeeded", state.contentGeneration),
    );
  }

  /** Reads an RTF candidate before atomically replacing the active model. @param bytes - Complete RTF stream. @param metadata - Target identity. @param medium - Source medium. @returns Installed model. */
  public OpenRtf(bytes: Uint8Array, metadata: SfxObjectShellState, medium: SfxMediumInput): SwDoc {
    this.EnsureOpen();
    const reader = new RtfDocumentImpl();
    const document = reader.ResolveBytes(bytes, {
      ...(this.defaultFontDevice === undefined
        ? {}
        : { defaultFontDevice: this.defaultFontDevice }),
      locale: this.defaultLocale,
    });
    const title = reader.GetDocumentTitle();
    const state: SfxObjectShellState = Object.freeze({
      ...metadata,
      title: title?.trim() ? title : metadata.title,
      isModified: false,
      lifecycle: "saved",
      recoveryGeneration: null,
    });
    return this.ReplaceDocument(
      document,
      state,
      setMediumOperation(acquireSfxMedium(medium), "open", "succeeded", state.contentGeneration),
    );
  }

  /** Parses WordprocessingML in a separate graph and installs only the current result. @param bytes - Complete DOCX bytes. @param metadata - Replacement identity. @param medium - Source medium. @returns Installed graph. */
  public async OpenDocx(
    bytes: Uint8Array,
    metadata: SfxObjectShellState,
    medium: SfxMediumInput,
  ): Promise<SwDoc> {
    this.EnsureOpen();
    this.odtFilter.Cancel();
    const requestGeneration = ++this.openRequestGeneration;
    const contentGeneration = this.GetContentGeneration();
    const graph = await importOOXML(bytes, {
      ...(this.defaultFontDevice === undefined
        ? {}
        : { defaultFontDevice: this.defaultFontDevice }),
      locale: this.defaultLocale,
    }).catch(ThrowFilterLoadError);
    try {
      if (
        this.openRequestGeneration !== requestGeneration ||
        this.GetContentGeneration() !== contentGeneration
      )
        throw new Error("DOCX open result is stale.");
      const state: SfxObjectShellState = Object.freeze({
        ...metadata,
        isModified: false,
        lifecycle: "saved",
        recoveryGeneration: null,
      });
      return this.ReplaceDocument(
        graph,
        state,
        setMediumOperation(acquireSfxMedium(medium), "open", "succeeded", state.contentGeneration),
      );
    } finally {
      if (this.document !== graph) graph.Dispose();
    }
  }

  /** Associates the current Writer view like native SwDocShell::SetView. @param view - Active view or no view. @returns Nothing. */
  public SetView(view: SwView | undefined): void {
    this.view = view;
  }

  /** Resolves the current view's editing shell. @returns Active editing shell. */
  public GetWrtShell(): SwWrtShell | undefined {
    return this.GetDocumentState().lifecycle === "closed" ? undefined : this.view?.GetWrtShell();
  }

  /** Returns the stable document-shell command owner. @returns Document interface shell. */
  public GetCommandShell(): SfxShell {
    return this.commandShell;
  }

  /** Executes the bounded native style-sheet request. @param request - Caller-owned request. @returns Applied family. */
  public ExecStyleSheet(request: SfxRequest): number | undefined | Promise<void> {
    return execStyleSheet(this, request);
  }

  /** Applies an existing or supported character, paragraph, frame, page or list style and returns the native family even for no-op application. @param name - Exact display name. @param family - Native style family. @param modifier - Native request key mask, initially zero. @returns Applied family or None when unsupported or missing. */
  public ApplyStyles(name: string, family: number, modifier = 0): number {
    const shell = this.GetWrtShell();
    if (shell === undefined) return 0;
    if (family === 1) {
      const style = findCharacterStyle(
        this.document,
        SwStyleNameMapper.FillProgName(name, SwGetPoolIdFromName.ChrFmt),
      );
      if (style === undefined) return 0;
      if (
        !shell.GetSelectedFlyFrame() &&
        !shell.GetViewOptions().IsReadonly() &&
        !shell.HasReadonlyTableSelection()
      ) {
        const item = new SwFormatCharFormat(style);
        const mode =
          (modifier & KEY_SHIFT ? SetAttrMode.DONTREPLACE : SetAttrMode.DEFAULT) |
          (modifier & KEY_MOD1 ? SetAttrMode.REMOVE_ALL_ATTR : SetAttrMode.DEFAULT);
        try {
          shell.SetAttrItem(item, mode);
        } finally {
          item.Dispose();
        }
      }
      return family;
    }
    if (family === 4) {
      const match = findFrameStyle(this.document, name);
      if (match === undefined) return 0;
      if (shell.GetSelectedFlyFrame() && !shell.GetViewOptions().IsReadonly()) {
        const style =
          typeof match === "number"
            ? this.document.getIDocumentStylePoolAccess().GetFrameFormatFromPool(match)
            : match;
        if (style) shell.SetFrameFormat(style);
      }
      return family;
    }
    if (family === 8) {
      if (FindPageDescByName(this.document, name) === undefined) return 0;
      if (!shell.GetViewOptions().IsReadonly() && !shell.HasReadonlyTableSelection())
        shell.SetPageStyle(name);
      return family;
    }
    if (family === 16) {
      if (!hasListStyle(this.document, name)) return 0;
      if (
        shell.GetViewOptions().IsReadonly() ||
        shell.HasReadonlyTableSelection() ||
        shell.GetSelectedFlyFrame()
      )
        return family;
      if (name === noListStyle) shell.DelNumRules();
      else {
        const rule = GetNumRuleFromPool(this.document, name);
        if (rule) shell.SetCurNumRule(rule, false, rule.GetDefaultListId(), true);
      }
      return family;
    }
    if (family !== 2) return 0;
    const style = findParagraphStyle(this.document, name);
    if (style === undefined) return 0;
    if (!shell.GetViewOptions().IsReadonly() && !shell.HasReadonlyTableSelection())
      shell.SetParagraphStyle(style, (modifier & KEY_MOD1) !== 0);
    return family;
  }

  /** Updates the current paragraph style using native FillByEx and grouped reapplication. @param name - Exact style name. @param family - Native family. @returns Nothing. */
  public UpdateStyle(name: string, family: number): void {
    updateStyle(this, name, family);
  }
  /** Creates a paragraph style by example using the native default mask and separate history owners. @param name - Exact style name. @param family - Native family. @returns Nothing. */
  public MakeByExample(name: string, family: number): void {
    makeByExample(this, name, family);
  }

  /** Returns the session output device used when constructing document defaults. @returns Device or undefined. */
  public GetDefaultFontDevice(): DefaultFontDevice | undefined {
    return this.defaultFontDevice;
  }

  /** Returns the document-owned action manager. @returns Current undo manager. */
  public GetUndoManager() {
    return this.document.GetUndoManager();
  }

  /** Renames the active document and marks the metadata change as unsaved. @param title - New user-facing title. @returns Whether the title changed. */
  public RenameDocument(title: string): boolean {
    this.EnsureOpen();
    const nextTitle = title.trim();
    if (nextTitle.length === 0) return false;
    const wasModified = this.IsModified();
    const changed = this.SetTitle(nextTitle);
    if (!changed) return false;
    if (!wasModified)
      this.notifications.CallSwClientNotify({ kind: "document-modified", modified: true });
    this.notifications.CallSwClientNotify({ kind: "document-state-changed" });
    return true;
  }

  /** Adopts a committed browser Save As copy while keeping the live Writer model and undo queue. */
  /**
   * Handles the Writer browser operation.
   * @param id - Input value.
   * @param title - Input value.
   * @param generation - Input value.
   * @returns Operation result.
   */ public AdoptSavedBrowserCopy(id: string, title: string, generation: number): void {
    this.EnsureOpen();
    const medium = acquireSfxMedium({
      kind: "primary",
      name: title,
      storageKey: id,
    });
    this.AdoptPrimaryIdentity(id, title, medium);
    this.SaveCompleted(generation);
    if (generation === this.GetContentGeneration()) this.GetUndoManager().SetSavePosition();
    medium.SetOperation("save-as", "succeeded", generation);
    this.notifications.CallSwClientNotify({ kind: "document-state-changed" });
    this.notifications.CallSwClientNotify({ kind: "medium-operation-changed" });
  }

  /** Subscribes one typed shell consumer through the Writer notification graph. @param listener - Typed receiver. @returns Cleanup callback. */
  public Subscribe(listener: (hint: SwModelHint) => void): () => void {
    return subscribeToSwModify(
      this.notifications,
      /** Forwards one shell hint. @param _source - Shell notification source. @param hint - Typed hint. @returns Nothing. */ (
        _source,
        hint,
      ) => listener(hint),
    );
  }

  /** Executes and records one semantic Writer action as one notification transaction. @param action - Reversible operation. @param context - Writer undo context. @param tryMerge - Whether adjacent history may merge. @param execute - Initial native operation when its flags differ from redo. @returns True after execution. */
  public ApplyUndoAction(
    action: SfxUndoAction<SwUndoRedoContext>,
    context: SwUndoRedoContext,
    tryMerge = false,
    execute?: () => void,
  ): boolean {
    this.EnsureOpen();
    this.notifications.RunNotificationTransaction(
      /** Executes one shell transaction. @returns Nothing. */ () => {
        this.document.RunModelTransaction(
          /** Executes the initial operation or ordinary redo against the model. @returns Nothing. */ () => {
            if (execute === undefined) action.RedoWithContext(context);
            else execute();
          },
        );
        this.document.GetUndoManager().AddUndoAction(action, tryMerge);
      },
    );
    return true;
  }

  /** Reverts the current top Writer action and updates lifecycle against the save mark. @param context - Writer undo context. @returns Whether an action ran. */
  public Undo(context: SwUndoRedoContext): boolean {
    this.EnsureOpen();
    return this.notifications.RunNotificationTransaction(
      /** Executes one shell undo transaction. @returns Whether an action ran. */ () => {
        const changed = this.document.RunModelTransaction(
          /** Executes the current undo action. @returns Whether an action ran. */ () =>
            this.document.GetUndoManager().Undo(context),
        );
        if (changed) this.document.GetUndoManager().ReconcileHistoryPosition();
        return changed;
      },
    );
  }

  /** Reapplies the next Writer action and updates lifecycle against the save mark. @param context - Writer undo context. @returns Whether an action ran. */
  public Redo(context: SwUndoRedoContext): boolean {
    this.EnsureOpen();
    return this.notifications.RunNotificationTransaction(
      /** Executes one shell redo transaction. @returns Whether an action ran. */ () => {
        const changed = this.document.RunModelTransaction(
          /** Executes the current redo action. @returns Whether an action ran. */ () =>
            this.document.GetUndoManager().Redo(context),
        );
        if (changed) this.document.GetUndoManager().ReconcileHistoryPosition();
        return changed;
      },
    );
  }

  /** Atomically replaces model, lifecycle, medium, and history for New/Open/Load. @param document - Replacement model. @param documentState - Replacement lifecycle. @param medium - Replacement medium. @returns Installed model. */
  public ReplaceDocument(
    document: SwDoc,
    documentState: SfxObjectShellState,
    medium: SfxMediumInputOrInstance,
  ): SwDoc {
    this.EnsureOpen();
    if (document === this.document)
      throw new Error("Replacement document must be a new Writer graph.");
    const replacementState = this.PrepareObjectStateReplacement(documentState, medium);
    this.openRequestGeneration += 1;
    this.odtFilter.Cancel();
    const previous = this.document;
    this.modelClient.Dispose();
    this.importModel?.dispose();
    this.importModel = undefined;
    previous.Dispose();
    this.document = document;
    this.CommitObjectStateReplacement(replacementState);
    this.BindUndoManager();
    if (documentState.isModified) this.document.GetUndoManager().ClearSavePosition();
    this.modelClient.RegisterToModify(document.GetDocumentStateManager());
    this.notifications.CallSwClientNotify({ kind: "document-replaced" });
    return document;
  }

  /** Applies document-shell defaults to a newly created Writer graph before it is bound to a shell. @param options - Native model construction options. @returns New unmodified model. */
  public static CreateNewDocument(options: SwDocOptions): SwDoc {
    const document = new SwDoc(options);
    const undo = document.GetUndoManager();
    const recording = undo.DoesUndo();
    undo.DoUndo(false);
    try {
      document.SetDefault(new SvxAutoKernItem(true, RES_CHRATR_AUTOKERN));
      document.SetDefault(new SvxOpticalSizingItem(true, RES_CHRATR_OPTICAL_SIZING));
    } finally {
      undo.DoUndo(recording);
    }
    return document;
  }

  /** Replaces the shell contents with a new empty Writer graph. @param metadata - New lifecycle metadata. @returns New model. */
  public InitNew(metadata: SfxObjectShellState): SwDoc {
    return this.ReplaceDocument(
      SwDocShell.CreateNewDocument({
        ...(this.defaultFontDevice === undefined
          ? {}
          : { defaultFontDevice: this.defaultFontDevice }),
        locale: this.defaultLocale,
      }),
      metadata,
      {
        kind: "untitled",
        name: metadata.title,
      },
    );
  }

  /** Loads an ODT candidate before atomically replacing the active graph. @param bytes - Complete ODT bytes. @param metadata - Fallback lifecycle metadata. @param medium - Open medium. @param options - Filter controls. @returns Loaded model. */
  public async Open(
    bytes: Uint8Array | XmlPackage,
    metadata: SfxObjectShellState,
    medium?: SfxMediumInput,
    options?: OdtFilterOperationOptions,
  ): Promise<SwDoc> {
    this.EnsureOpen();
    this.odtFilter.Cancel();
    const requestGeneration = ++this.openRequestGeneration;
    const transfer = await this.odtFilter.Import(
      bytes,
      {
        title: metadata.title,
        locale: this.defaultLocale,
      },
      {
        ...options,
        ...(this.defaultFontDevice === undefined
          ? {}
          : { defaultFontDevice: this.defaultFontDevice }),
      },
    );
    if (requestGeneration !== this.openRequestGeneration)
      throw new OdtFilterError("stale", "ODT open result is stale.");
    const loaded = restoreOdtFilterDocument(transfer);
    const loadedState: SfxObjectShellState = Object.freeze({
      ...metadata,
      isModified: false,
      lifecycle: "saved",
      recoveryGeneration: null,
      title: loaded.title,
    });
    const openMedium =
      medium ??
      ({
        filterId: "writer8",
        kind: "input",
        mediaType: SwDocShell.ODT_MEDIA_TYPE,
        name: metadata.title,
        source: { kind: "external", reference: bytes },
      } satisfies SfxMediumInput);
    return this.ReplaceDocument(
      loaded.document,
      loadedState,
      setMediumOperation(
        acquireSfxMedium(openMedium),
        "open",
        "succeeded",
        loadedState.contentGeneration,
      ),
    );
  }

  /** Alias for the atomic ODT open boundary. @param bytes - Complete ODT bytes. @param metadata - Fallback metadata. @param medium - Optional open medium. @returns Loaded model. */
  public Load(
    bytes: Uint8Array | XmlPackage,
    metadata: SfxObjectShellState,
    medium?: SfxMediumInput,
  ): Promise<SwDoc> {
    return medium === undefined ? this.Open(bytes, metadata) : this.Open(bytes, metadata, medium);
  }

  /** Serializes a captured active model/state snapshot without changing medium state. @param options - Filter controls. @returns ODT bytes. */
  /**
   * Handles the Writer browser operation.
   * @param options - Input value.
   * @param title - Input value.
   * @returns Operation result.
   */ public SerializeOdt(
    options?: OdtFilterOperationOptions,
    title = this.GetTitle(),
  ): Promise<Uint8Array> {
    this.EnsureOpen();
    const generation = this.GetContentGeneration(),
      document = this.document;
    return this.odtFilter.Export(createOdtFilterDocument(this.document, title), {
      ...options,
      isCurrent:
        /** Rejects graph capture after the live document generation changes.  @returns Operation result. */ () =>
          generation === this.GetContentGeneration() && document === this.document,
    });
  }

  /** Serializes browser XML without ZIP headers or checksums. @param title - Saved title. @returns XML streams. */
  public SerializeXml(title = this.GetTitle()): Promise<XmlPackage> {
    this.EnsureOpen();
    const generation = this.GetContentGeneration(),
      document = this.document;
    return this.odtFilter.ExportXml(createOdtFilterDocument(this.document, title), {
      isCurrent:
        /** Rejects graph capture after the live document generation changes.  @returns Operation result. */ () =>
          generation === this.GetContentGeneration() && document === this.document,
    });
  }

  /** Saves to the current confirmed writable primary medium. @param persist - Confirmed write adapter. @returns Completion after acknowledgement. */
  public Save(
    persist: (document: SwDoc, medium: SfxMedium) => Promise<SwPrimarySaveEvidence>,
  ): Promise<void> {
    this.EnsureOpen();
    if (
      this.medium.readOnly ||
      !this.medium.capabilities.canWrite ||
      !this.medium.capabilities.canConfirmWrite
    )
      return Promise.reject(new Error("The current medium requires Save As."));
    return this.PerformPrimarySave("save", this.medium, persist, false);
  }

  /** Saves to and adopts a new confirmed writable primary medium. @param medium - Candidate medium. @param persist - Confirmed write adapter. @returns Completion after acknowledgement. */
  public SaveAs(
    medium: SfxMediumInput,
    persist: (document: SwDoc, medium: SfxMedium) => Promise<SwPrimarySaveEvidence>,
  ): Promise<void> {
    this.EnsureOpen();
    const candidate = acquireSfxMedium(medium);
    if (
      candidate.readOnly ||
      !candidate.capabilities.canWrite ||
      !candidate.capabilities.canConfirmWrite
    )
      return Promise.reject(new Error("Save As requires a confirmed writable medium."));
    return this.PerformPrimarySave("save-as", candidate, persist, true);
  }

  /** Stores an external representation without replacing the primary medium. @param medium - Export target. @param persist - Export adapter. @returns Completion after export. */
  public async Export(
    medium: SfxMediumInput,
    persist: (document: SwDoc, medium: SfxMedium) => Promise<void> | void,
  ): Promise<void> {
    this.EnsureOpen();
    this.GetWrtShell()?.EndAllTableBoxEdit();
    const generation = this.GetContentGeneration();
    const destination = acquireSfxMedium(medium);
    destination.SetOperation("export", "pending", generation);
    try {
      await persist(this.document, destination);
      destination.SetOperation("export", "succeeded", generation);
    } catch (error) {
      destination.SetOperation("export", "failed", generation, getErrorMessage(error));
      throw error;
    }
  }

  /** Closes the shell, model, filter, and broadcaster graph. @returns Nothing. */
  public Close(): void {
    if (this.GetDocumentState().lifecycle === "closed") return;
    this.SetView(undefined);
    this.openRequestGeneration += 1;
    this.odtFilter.Close();
    this.notifications.RunNotificationTransaction(
      /** Publishes the terminal lifecycle transaction. @returns Nothing. */ () => {
        this.CloseObjectShell();
        this.notifications.CallSwClientNotify({ kind: "document-disposed" });
      },
    );
    this.modelClient.Dispose();
    this.importModel?.dispose();
    this.importModel = undefined;
    this.document.Dispose();
    this.notifications.DisposeModify();
    this.Dispose();
  }

  /** Restores a clean shell after a native visibility transition. @returns Nothing. */
  public ResetModified(): void {
    this.SetModified(false);
  }

  /** Publishes direct object-shell modified transitions. @param modified - Next flag. @param contentChanged - Whether the browser race generation advances. @returns Whether state changed. */
  protected override SetModified(modified = true, contentChanged = false): boolean {
    const previousModified = this.IsModified();
    const changed = super.SetModified(modified, contentChanged);
    if (changed) this.PublishObjectShellState(previousModified);
    return changed;
  }

  /** Publishes successful primary-save transitions. @param generation - Confirmed generation. @returns Whether state changed. */
  protected override SaveCompleted(generation = this.GetContentGeneration()): boolean {
    const previousModified = this.IsModified();
    const changed = super.SaveCompleted(generation);
    if (changed) this.PublishObjectShellState(previousModified);
    return changed;
  }

  /** Reconciles one model transaction with shell lifecycle and republishes its typed hints. @param hint - Model hint. @returns Nothing. */
  private ReceiveModelHint(hint: SwModelHint): void {
    this.notifications.RunNotificationTransaction(
      /** Reconciles and republishes one source transaction. @returns Nothing. */ () => {
        if (isContentMutationHint(hint)) this.SetModified(true, true);
        if (hint.kind === "model-transaction")
          for (const nested of hint.hints) this.notifications.CallSwClientNotify(nested);
        else this.notifications.CallSwClientNotify(hint);
      },
    );
  }

  /** Connects Writer history navigation to object-shell save state. @returns Nothing. */
  private BindUndoManager(): void {
    this.document.GetUndoManager().SetHistoryPositionChanged(
      /** Applies the Writer save mark to shell lifecycle. @param isSavePosition - Whether history matches the last primary save. @returns Nothing. */
      (isSavePosition) => {
        this.SetHistorySavePosition(isSavePosition);
      },
    );
  }

  /** Emits the bounded lifecycle hints for one direct object-shell transition. @param previousModified - Modified flag before the transition. @returns Nothing. */
  private PublishObjectShellState(previousModified: boolean): void {
    if (previousModified !== this.IsModified())
      this.notifications.CallSwClientNotify({
        kind: "document-modified",
        modified: this.IsModified(),
      });
    this.notifications.CallSwClientNotify({ kind: "document-state-changed" });
  }

  /** Performs primary Save/Save As and adopts the candidate only after commit. @param operation - Save operation. @param candidate - Candidate medium. @param persist - Confirmed adapter. @param replaceMedium - Whether to adopt candidate. @returns Completion after acknowledgement. */
  private async PerformPrimarySave(
    operation: "save" | "save-as",
    candidate: SfxMedium,
    persist: (document: SwDoc, medium: SfxMedium) => Promise<SwPrimarySaveEvidence>,
    replaceMedium: boolean,
  ): Promise<void> {
    this.GetWrtShell()?.EndAllTableBoxEdit();
    const document = this.document;
    const previousMedium = this.medium;
    const generation = this.GetContentGeneration();
    const savePosition: SfxUndoSavePosition = this.document.GetUndoManager().CaptureSavePosition();
    const operationMedium = replaceMedium ? candidate : previousMedium;
    operationMedium.SetOperation(operation, "pending", generation);
    this.notifications.CallSwClientNotify({ kind: "medium-operation-changed" });
    try {
      const evidence = await persist(document, candidate);
      if (evidence.generation !== generation)
        throw new Error("Primary save evidence does not match the requested generation.");
      if (this.document !== document)
        throw new Error("Primary save completed for a document that is no longer active.");
      this.SaveCompleted(generation);
      this.document.GetUndoManager().SetSavePosition(savePosition);
      if (replaceMedium) {
        previousMedium.Close();
        this.medium = candidate;
      }
      this.medium.SetOperation(operation, "succeeded", generation);
      this.notifications.CallSwClientNotify({ kind: "medium-operation-changed" });
    } catch (error) {
      if (this.document === document) {
        if (replaceMedium) candidate.Close();
        this.medium = previousMedium;
        previousMedium.SetOperation(operation, "failed", generation, getErrorMessage(error));
        this.notifications.CallSwClientNotify({ kind: "medium-operation-changed" });
      }
      throw error;
    }
  }

  /** Updates medium operation feedback and publishes typed invalidation. @param operation - Operation kind. @param state - Operation state. @param generation - Captured generation. @param message - Optional failure. @returns Nothing. */
  public SetMediumOperation(
    operation: SfxMediumOperation,
    state: SfxMedium["lastOperation"]["state"],
    generation?: number,
    message?: string,
  ): void {
    this.medium.SetOperation(operation, state, generation, message);
    this.notifications.CallSwClientNotify({ kind: "medium-operation-changed" });
  }
}

/** Records an initial operation while retaining the supplied medium identity. @param medium - Medium identity. @param operation - Operation kind. @param state - Initial state. @param generation - Optional generation. @returns Same medium. */
function setMediumOperation(
  medium: SfxMedium,
  operation: SfxMediumOperation,
  state: SfxMedium["lastOperation"]["state"],
  generation?: number,
): SfxMedium {
  medium.SetOperation(operation, state, generation);
  return medium;
}

/** Confirms the exact content generation committed by a primary-medium adapter. */
export interface SwPrimarySaveEvidence {
  readonly generation: number;
}

/** Checks whether a model hint represents serializable Writer content. @param hint - Typed model hint. @returns Whether content changed. */
function isContentMutationHint(hint: SwModelHint): boolean {
  if (hint.kind === "model-transaction") return hint.hints.some(isContentMutationHint);
  return (
    (hint.kind === "document-modified" && hint.modified) ||
    hint.kind === "attribute-set-changed" ||
    hint.kind === "format-inheritance-changed" ||
    hint.kind === "node-content-changed" ||
    hint.kind === "redline-table-changed" ||
    hint.kind === "node-inserted" ||
    hint.kind === "node-removed" ||
    (hint.kind === "numbering-changed" &&
      !hint.poolMaterialization &&
      (hint.ruleName !== undefined || hint.nodeIndex === undefined)) ||
    hint.kind === "line-number-info-changed"
  );
}

/** Returns deterministic error feedback without retaining platform Error objects. @param error - Unknown error. @returns Stable message. */
function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : String(error);
}
