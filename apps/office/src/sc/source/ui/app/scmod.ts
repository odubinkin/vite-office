/** @fileoverview Original normal-input ScModule reference dispatch;active-view lookup is an explicit browser host borrow. Reference dialogs and edit-command services remain unported. */
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import {
  ScInputCfg,
  IsInputMoveDirection,
  type ScInputOptions,
  type ScInputValues,
} from "../../core/tool/inputopt";
import { inputBooleanItems, SID_SC_INPUT_SELECTIONPOS } from "../optdlg/tplayout";
import { SID_SC_INPUT_RANGEFINDER, SID_SC_OPT_SYNCZOOM } from "../optdlg/tpview";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import type { SfxRequest } from "../../../../sfx2/source/control/request";
import { ScAppOptions } from "../../../inc/appoptio";
import { type ScViewOptions, type ScTpViewItem } from "../../../inc/viewopti";
import { ScViewCfg } from "../../core/tool/viewopti.layout";
import { ScDisplayCfg } from "../../core/tool/viewopti.display";
import { EditableColorConfig } from "../../../../svtools/source/config/colorcfg";
import type { ScViewData } from "../inc/viewdata";
import type { Grammar } from "../../../../formula/inc/grammar";
import type { ScCalcConfig } from "../../../inc/calcconfig";
import { ScDocOptions, type ScTpCalcItem } from "../../../inc/docoptio";
import { ScInterpreter } from "../../core/tool/interpr4";
import type { ScDocShell } from "../docshell/docsh";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScUserListItem } from "./uiitems.userlist";
import type { ScInputHandler } from "../inc/inputhdl";
/** Application profile owners used by the native worksheet display slots. */
export interface ScWorksheetDisplayProfiles {
  readonly display?: ScDisplayCfg;
  readonly colors?: EditableColorConfig;
}
/** Actual module-owned reference-input receiver,scoped to one browser Calc host rather than a process-global window singleton. */
export class ScModule {
  private m_pRefInputHandler: ScInputHandler | null = null;
  private readonly displayConfig: ScDisplayCfg;
  private readonly colorConfig: EditableColorConfig;
  /** Borrows the actual active-view lookup. @param activeInput - Active native input handler. @param appOptions - Platform-backed application defaults. @param viewOptions - Layout profile defaults. @param inputOptions - Calc input configuration. @param displayProfiles - Application display and color profiles. @returns Module. */
  constructor(
    private readonly activeInput: () => ScInputHandler | null,
    private readonly appOptions = new ScAppOptions(),
    private readonly viewOptions = new ScViewCfg(),
    private readonly inputOptions = new ScInputCfg(),
    displayProfiles: ScWorksheetDisplayProfiles = {},
  ) {
    this.displayConfig = displayProfiles.display ?? new ScDisplayCfg();
    this.colorConfig = displayProfiles.colors ?? new EditableColorConfig();
  }
  /** Borrows the worksheet display preference owner. @returns Application display settings. */
  GetDisplayConfig(): ScDisplayCfg {
    return this.displayConfig;
  }
  /** Borrows the application color configuration. @returns Selected color scheme. */
  GetColorConfig(): EditableColorConfig {
    return this.colorConfig;
  }
  /** Original reference receiver takes precedence over the active view when requested. @param useRef - Consult reference handler. @returns Receiver. */
  GetInputHdl(useRef = true): ScInputHandler | null {
    return useRef && this.m_pRefInputHandler ? this.m_pRefInputHandler : this.activeInput();
  }
  /** Original borrowed reference handler assignment. @param handler - Receiver or null. @returns Nothing. */
  SetRefInputHdl(handler: ScInputHandler | null): void {
    this.m_pRefInputHandler = handler;
  }
  /** Original ordinary-input formula-mode dispatch. @returns Formula mode. */
  IsFormulaMode(): boolean {
    return this.GetInputHdl()?.IsFormulaMode() ?? false;
  }
  /** Original ScModule always orders both range endpoints before dispatching to the actual input handler. @param reference - Pointer range. @param doc - Reference document. @returns Nothing. */
  SetReference(reference: ScRange, doc: ScDocument): void {
    const ordered = new ScRange(reference);
    ordered.PutInOrder();
    this.GetInputHdl()?.SetReference(ordered, doc);
  }
  /** Applies the represented source Calculate and Formula items, then updates the source formula tree when required. @param shell - Active document shell. @param item - Changed Calculate item. @param grammar - Changed Formula syntax. @param config - Changed calculation options. @param writeConfig - Changed scope for calculation options. @returns Whether an item changed. */
  ModifyOptions(
    shell: ScDocShell,
    item?: ScTpCalcItem,
    grammar?: Grammar,
    config?: ScCalcConfig,
    writeConfig?: boolean,
  ): boolean {
    if (!item && grammar === undefined && !config && writeConfig === undefined) return false;
    const doc = shell.GetDocument();
    const old = doc.GetDocOptions();
    let recalculate = Boolean(config);
    if (grammar !== undefined) doc.SetGrammar(grammar);
    if (config) {
      doc.GetCalcConfig().MergeDocumentSpecific(config);
      if (writeConfig ?? old.IsWriteCalcConfig())
        ScInterpreter.GetGlobalConfig().MergeDocumentSpecific(config);
    }
    if (item || writeConfig !== undefined) {
      const next = new ScDocOptions(item?.GetDocOptions() ?? old);
      if (writeConfig !== undefined) next.SetWriteCalcConfig(writeConfig);
      if (item)
        recalculate =
          old.IsIter() !== next.IsIter() ||
          old.GetIterCount() !== next.GetIterCount() ||
          old.GetIterEps() !== next.GetIterEps() ||
          old.IsIgnoreCase() !== next.IsIgnoreCase() ||
          old.IsCalcAsShown() !== next.IsCalcAsShown() ||
          (next.IsCalcAsShown() && old.GetStdPrecision() !== next.GetStdPrecision()) ||
          old.IsMatchWholeCell() !== next.IsMatchWholeCell() ||
          old.GetYear2000() !== next.GetYear2000() ||
          old.IsFormulaRegexEnabled() !== next.IsFormulaRegexEnabled() ||
          old.IsFormulaWildcardsEnabled() !== next.IsFormulaWildcardsEnabled();
      doc.SetDocOptions(next);
    }
    if (recalculate) doc.CalcAll();
    shell.SetDocumentModified();
    return true;
  }
  /** Applies the original list preference without changing workbook contents. @param item - Changed Sort Lists item. @returns Whether the application preference was updated. */
  ModifyUserLists(item: ScUserListItem | undefined): boolean {
    const lists = item?.GetUserList();
    if (!lists) return false;
    this.appOptions.SetUserList(lists);
    return true;
  }

  /** Applies the native options item that controls sheet zoom synchronization. @param item - Changed option item. @returns Whether the preference was applied. */
  ModifySynchronizeZoom(item: SfxBoolItem | undefined): boolean {
    if (item?.Which() !== SID_SC_OPT_SYNCZOOM) return false;
    this.appOptions.SetSynchronizeZoom(item.GetValue());
    return true;
  }

  /** Toggles the original application AutoInput preference. @param request - Original slot request. @returns Nothing. */
  ExecuteAutoComplete(request: SfxRequest): void {
    this.appOptions.SetAutoComplete(!this.appOptions.GetAutoComplete());
    request.Done();
  }

  /** Executes the application-wide automatic Detective option request. @param request - Native optional boolean item. @returns Nothing. */
  ExecuteDetectiveAuto(request: SfxRequest): void {
    const slot = request.GetSlot();
    const item = request.GetArgs().find(
      /** Looks up the explicit slot argument. @param argument - Native item. @returns Whether its slot matches. */
      (argument) => argument.Which() === slot,
    );
    const value =
      item instanceof SfxBoolItem ? item.GetValue() : !this.appOptions.GetDetectiveAuto();
    this.appOptions.SetDetectiveAuto(value);
    request.AppendItem(new SfxBoolItem(slot, value));
    request.Done();
  }
  /** Borrows the Calc application's option owner. @returns Application options. */
  GetAppOptions(): ScAppOptions {
    return this.appOptions;
  }
  /** Moves the selected function to the front of native wizard history. @param id - Original function index. @returns Nothing. */
  InsertEntryToLRUList(id: number): void {
    if (!id) return;
    const options = this.GetAppOptions();
    const recent = options.GetLRUFuncList().slice(0, 10);
    const index = recent.indexOf(id);
    if (index >= 0) recent.splice(index, 1);
    recent.unshift(id);
    options.SetLRUFuncList(recent.slice(0, 10));
  }

  /** Sets the original application-wide favorite function flag. @param id - Original function index. @param insert - Whether to add the favorite. @returns Nothing. */
  InsertOrEraseFavouritesListEntry(id: number, insert: boolean): void {
    const options = this.GetAppOptions();
    const favourites = new Set(options.GetFavouritesList());
    if (insert) favourites.add(id);
    else favourites.delete(id);
    options.SetFavouritesList(favourites);
  }

  /** Borrows the native input configuration's live options. @returns Input options. */
  GetInputOptions(): ScInputOptions {
    return this.inputOptions.GetOptions();
  }
  /** Applies the represented typed Calc Input options through the module. @param doc - Active document. @param items - Changed source items. @returns Whether changed. */
  ModifyInputOptions(doc: ScDocument, items: readonly SfxPoolItem[]): boolean {
    const changes: Partial<ScInputValues> = {};
    for (const item of items) {
      const slot = item.Which();
      if (slot === SID_SC_INPUT_SELECTIONPOS && item instanceof SfxUInt16Item) {
        const direction = item.GetValue();
        if (IsInputMoveDirection(direction)) changes.MoveSelectionDirection = direction;
      } else if (slot === SID_SC_INPUT_RANGEFINDER && item instanceof SfxBoolItem)
        changes.ShowReference = item.GetValue();
      else if (item instanceof SfxBoolItem) {
        const property = inputBooleanItems.find(
          /** Finds the original source slot. @param entry - Property and slot pair. @returns Match. */ (
            entry,
          ) => entry[1] === slot,
        );
        if (property) changes[property[0]] = item.GetValue();
      }
    }
    const changed = this.inputOptions.SetOptions(changes);
    if (changes.ExpandReference !== undefined)
      doc.SetExpandRefs(this.GetInputOptions().GetExpandRefs());
    return changed;
  }
  /** Borrows Calc application defaults independently of the document view. @returns Module view defaults. */
  GetViewOptions(): Readonly<ScViewOptions> {
    return this.viewOptions;
  }
  /** Initializes application-scoped layout on each new view. @param view - Newly opened view. @returns Nothing. */
  InitViewOptions(view: ScViewData): void {
    this.viewOptions.ApplyLayout(view.GetOptions());
    view.GetDocument().SetExpandRefs(this.GetInputOptions().GetExpandRefs());
  }
  /** Applies the view item to the active view and document. @param shell - Document shell. @param view - Active view. @param item - Changed view item. @returns Whether the item was applied. */
  ModifyViewOptions(shell: ScDocShell, view: ScViewData, item?: ScTpViewItem): boolean {
    if (!item) return false;
    const options = item.GetViewOptions();
    const defaultsChanged = this.viewOptions.SetOptions(options);
    if (view.GetOptions().equals(options)) return defaultsChanged;
    view.SetOptions(options);
    shell.GetDocument().SetViewOptions(options);
    shell.SetDocumentModified();
    return true;
  }
  /** Original ordinary-input reference continuation dispatch. @returns Nothing. */
  AddRefEntry(): void {
    this.GetInputHdl()?.AddRefEntry();
  }
}
