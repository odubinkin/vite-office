/** @fileoverview Ports the supported StyleApply request boundary from pinned sw/source/uibase/app/docst.cxx. */
import { createWriterDocRedlineSlots } from "./docsh-redline";
import { findCharacterStyle } from "../../core/doc/docfmt";
import { GetParagraphListStyleNames } from "../../core/doc/poolfmt-num";
import {
  editCharacterStyle,
  editFrameStyle,
  editParagraphStyle,
  findFrameStyle,
  findParagraphStyle,
  findStyleOwner,
  getListStyleItemSet,
  hasListStyle,
  noCharacterStyle,
  setListStyleItemSet,
} from "./docstyle";
import type { WriterListStyleTemplateRequest } from "../dialog/writer-dialog-controller";
import { SwGetPoolIdFromName } from "../../../inc/SwGetPoolIdFromName";
import { FindPageDescByName, GetPageStyleDisplayName } from "../../core/doc/poolfmt-page";
import { SwStyleNameMapper } from "../../core/doc/SwStyleNameMapper";

import {
  SID_STYLE_FAMILY1,
  SID_STYLE_FAMILY2,
  SID_STYLE_FAMILY3,
  SID_STYLE_FAMILY4,
  SID_STYLE_FAMILY5,
} from "../../../../sfx2/inc/sfxsids";
import { SfxInterface } from "../../../../sfx2/source/control/objface";
import { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import {
  IsPoolUserFormat,
  SwPoolFormatId,
  WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL,
} from "../../../inc/poolfmt";
import { getWriterCommandArguments, getWriterSlotId } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { getWriterCommandResource } from "../../../uiconfig/swriter/writer-command-resources";
import type { SwDoc } from "../../core/doc/doc";
import type { SwDocShell } from "./docsh";

import { SwUndoTextFormatCollCreate } from "../../core/undo/SwUndoFmt";

const SID_STYLE_HIDE = getWriterSlotId(WRITER_COMMAND_IDS.hideStyle);
const SID_STYLE_SHOW = getWriterSlotId(WRITER_COMMAND_IDS.showStyle);
const SID_STYLE_EDIT = getWriterSlotId(WRITER_COMMAND_IDS.editStyle);
const SID_STYLE_NEW = getWriterSlotId(WRITER_COMMAND_IDS.styleNewByExample);
const SID_STYLE_UPDATE = getWriterSlotId(WRITER_COMMAND_IDS.styleUpdateByExample);
const SID_STYLE_APPLY = getWriterSlotId(WRITER_COMMAND_IDS.styleApply);
const SID_STYLE_FAMILY = 5553;
const SID_STYLE_FAMILYNAME = 5566;
const SID_APPLY_STYLE = 6703;
/** Original state-only CharStyle slot from sfx.sdi. */
export const characterStyleCommand = ".uno:CharStyle";
/** Original state-only FrameStyle slot from sfx.sdi. */
export const frameStyleCommand = ".uno:FrameStyle";
/** Original state-only ParaStyle slot from sfx.sdi. */
export const paragraphStyleCommand = ".uno:ParaStyle";
/** Original state-only PageStyle slot from sfx.sdi. */
export const pageStyleCommand = ".uno:PageStyle";
/** Original state-only ListStyle slot from sfx.sdi. */
export const listStyleCommand = ".uno:ListStyle";
const paragraphFamily = 2;
const namedFamilies: Readonly<Record<string, number>> = {
  CharacterStyles: 1,
  ParagraphStyles: 2,
  FrameStyles: 4,
  PageStyles: 8,
  NumberingStyles: 16,
  TableStyles: 32,
};

/** Binds Edit Style for the Pseudo family to an independent template and the named document owner. @param document - Active Writer document. @param name - Selected list style. @returns Nested dialog request for an editable style. */
export function editListStyle(
  document: SwDoc,
  name: string,
): WriterListStyleTemplateRequest | undefined {
  const input = getListStyleItemSet(document, name);
  const rule = document.FindNumRulePtr(name);
  if (!input || !rule) return undefined;
  const nameEditable = IsPoolUserFormat(rule.GetPoolFormatId());

  /** Admits the current style name or an unused custom name in the same family. @param candidate - Normalized UI name. @returns Whether the name can be applied. */
  function isValidName(candidate: string): boolean {
    return (
      candidate === rule?.GetName() ||
      (nameEditable &&
        candidate !== "" &&
        !document.FindNumRulePtr(candidate) &&
        !GetParagraphListStyleNames(document).includes(candidate))
    );
  }

  return {
    name,
    nameEditable,
    isValidName,
    input,
    bulletStyle: SwStyleNameMapper.GetUIName(SwPoolFormatId.CHR_BULLET_LEVEL, "Bullets"),
    numberingStyle: SwStyleNameMapper.GetUIName(SwPoolFormatId.CHR_NUM_LEVEL, "Numbering Symbols"),
    characterStyles: document
      .GetCharFormats()
      .map(
        /** Returns an available character-style UI name. @param style - Native format. @returns Name. */ (
          style,
        ) => style.GetName(),
      ),
    /** Applies the accepted name and format attributes to the same live rule. @param candidate - Accepted name. @param output - Changed style items. @returns Whether the inputs were accepted. */
    apply: (candidate, output) => {
      if (!isValidName(candidate) || document.FindNumRulePtr(rule.GetName()) !== rule) return false;
      const undo = document.GetUndoManager();
      const renamed = candidate !== rule.GetName();
      if (renamed && output) undo.StartUndo("Edit List Style");
      try {
        if (renamed) {
          if (!document.RenameNumRule(rule.GetName(), candidate)) return false;
          document.GetDocumentStateManager().SetModified();
        }
        if (output) setListStyleItemSet(document, candidate, output);
        return true;
      } finally {
        if (renamed && output) undo.EndUndo();
      }
    },
  };
}

/** Runs the native Hide/Show request for the named style. @param owner - Document shell. @param request - Caller-owned request. @returns Nothing. */
function execStyleVisibility(owner: SwDocShell, request: SfxRequest): undefined {
  const shell = owner.GetWrtShell();
  if (!shell || shell.GetViewOptions().IsReadonly()) return;
  const name = readArgument(request, request.GetSlot(), "Param");
  if (typeof name !== "string" || !name) return;
  const hidden = request.GetSlot() === SID_STYLE_HIDE;
  const doc = owner.GetDoc();
  doc.GetDocumentStateManager().RunModelTransaction(
    /** Publishes one change after any pool materialization. @returns Nothing. */ () => {
      const style = findStyleOwner(doc, readStyleFamily(request), name, true);
      if (!style) return;
      style.SetHidden(hidden);
      doc.NotifyModelChange({ kind: "document-state-changed" });
    },
  );
  request.Done();
}

/** Reads a typed request item or the ordinary UNO presentation payload. @param request - Caller-owned request. @param which - Native argument identity. @param key - UNO argument name. @returns Argument value. */
function readArgument(request: SfxRequest, which: number, key: string): unknown {
  const item = request.GetArgs().find(
    /** Matches an exact native argument identity. @param candidate - Argument item. @returns Match. */
    (candidate) => candidate.Which() === which,
  );
  if (item instanceof SfxStringItem || item instanceof SfxUInt16Item) return item.GetValue();
  const payload = getWriterCommandArguments<unknown>(request.GetArgs());
  return typeof payload === "object" && payload !== null
    ? (payload as Readonly<Record<string, unknown>>)[key]
    : undefined;
}

/** Resolves the common native style-family argument precedence. @param request - Caller-owned request. @returns Source family, zero for an invalid numeric payload. */
function readStyleFamily(request: SfxRequest): number {
  const family = readArgument(request, SID_STYLE_FAMILY, "Family");
  const familyName = readArgument(request, SID_STYLE_FAMILYNAME, "FamilyName");
  const numeric = typeof family === "string" && /^\d+$/.test(family) ? Number(family) : family;
  let resolved =
    family === undefined
      ? paragraphFamily
      : typeof numeric === "number" && Number.isInteger(numeric) && numeric >= 0 && numeric <= 65535
        ? numeric
        : 0;
  if (typeof familyName === "string" && Object.hasOwn(namedFamilies, familyName))
    resolved = namedFamilies[familyName] as number;
  return resolved;
}

/** Executes the implemented StyleApply case with native family precedence and unsigned completion. @param owner - Document-shell command owner. @param request - Caller-owned request. @returns Applied family, or no result for an absent template. */
export function execStyleSheet(
  owner: SwDocShell,
  request: SfxRequest,
): number | undefined | Promise<void> {
  if (request.GetSlot() === SID_STYLE_EDIT) return execEditStyle(owner, request);
  if (request.GetSlot() === SID_STYLE_HIDE || request.GetSlot() === SID_STYLE_SHOW)
    return execStyleVisibility(owner, request);
  if (request.GetSlot() === SID_STYLE_NEW || request.GetSlot() === SID_STYLE_UPDATE)
    return execByExample(owner, request);
  if (request.GetSlot() !== SID_STYLE_APPLY) return undefined;
  const template = readArgument(request, SID_STYLE_APPLY, "Template");
  const style = readArgument(request, SID_APPLY_STYLE, "Style");
  const familyName = readArgument(request, SID_STYLE_FAMILYNAME, "FamilyName");
  let name = typeof template === "string" ? template : "";
  if (typeof style === "string" && familyName === "ParagraphStyles") {
    const doc = owner.GetDoc();
    const pool = WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL.find(
      /** Finds an available programmatic pool name. @param entry - Pool entry. @returns Match. */
      (entry) => entry.name === style,
    );
    const uiName = SwStyleNameMapper.FillUIName(style, SwGetPoolIdFromName.TxtColl);
    const owned =
      doc.FindTextFormatCollByName(uiName) ??
      (pool === undefined ? doc.FindTextFormatColl(style) : doc.FindTextFormatColl(pool.id));
    const display = owned?.GetName();
    if (display !== undefined && display.length > 0) name = display;
    else if (pool !== undefined) name = SwStyleNameMapper.GetUIName(pool.poolId, pool.name);
    else if (findParagraphStyle(doc, style) !== undefined) name = style;
  }
  if (typeof style === "string" && familyName === "CharacterStyles") {
    const doc = owner.GetDoc();
    const format = findCharacterStyle(doc, style === noCharacterStyle ? "Standard" : style);
    if (format === doc.GetDfltCharFormat()) name = noCharacterStyle;
    else if (format?.GetName()) name = format.GetName();
  }
  if (typeof style === "string" && familyName === "FrameStyles") {
    const uiName = SwStyleNameMapper.FillUIName(style, SwGetPoolIdFromName.FrmFmt);
    if (findFrameStyle(owner.GetDoc(), uiName)) name = uiName;
  }
  if (typeof style === "string" && familyName === "PageStyles") {
    const uiName = SwStyleNameMapper.FillUIName(style, SwGetPoolIdFromName.PageDesc);
    if (FindPageDescByName(owner.GetDoc(), uiName) !== undefined) name = uiName;
  }
  if (typeof style === "string" && familyName === "NumberingStyles") {
    const uiName = SwStyleNameMapper.FillUIName(style, SwGetPoolIdFromName.NumRule);
    if (hasListStyle(owner.GetDoc(), uiName)) name = uiName;
  }
  if (name.length === 0) {
    if (request.GetArgs().length === 0) owner.GetWrtShell()?.GetView().ShowStylesSidebar();
    return undefined;
  }
  const resolved = readStyleFamily(request);
  const result = owner.ApplyStyles(name, resolved, request.GetModifier());
  request.SetReturnValue(new SfxUInt16Item(SID_STYLE_APPLY, result));
  request.Done();
  return result;
}

/** Builds the document-shell interface without discarding the native SfxRequest. @returns Bounded generated interface. */
export function createWriterDocStyleInterface(): SfxInterface<SwDocShell> {
  const resource = getWriterCommandResource(WRITER_COMMAND_IDS.styleApply);
  return new SfxInterface([
    ...createWriterDocRedlineSlots(),
    {
      commandUrl: characterStyleCommand,
      slotId: SID_STYLE_FAMILY1,
      label: "Character Style",
      /** Returns the active text style, using the default label for mixed or absent style. @param owner - Document shell. @returns Original character family state. */
      getState: (owner: SwDocShell) => {
        const shell = owner.GetWrtShell();
        return {
          enabled: true,
          value: shell?.GetSelectedFlyFrame()
            ? undefined
            : (shell?.GetCurCharFormat()?.GetName() ?? noCharacterStyle),
        };
      },
    },
    {
      commandUrl: paragraphStyleCommand,
      slotId: SID_STYLE_FAMILY2,
      label: "Paragraph Style",
      /** Returns the actual current paragraph's style name. @param owner - Document shell. @returns Paragraph style state. */
      getState: (owner: SwDocShell) => ({
        enabled: true,
        value: owner.GetWrtShell()?.GetCurTextFormatColl()?.GetName(),
      }),
    },
    {
      commandUrl: pageStyleCommand,
      slotId: SID_STYLE_FAMILY4,
      label: "Page Style",
      /** Reads physical page style using the native HTML PrintLayout default. @param owner - Document shell. @returns Original page style state. */
      getState: (owner: SwDocShell) => {
        const enabled = !owner.GetDoc().GetDocumentSettingManager().get("HTML_MODE");
        const page = enabled ? owner.GetWrtShell()?.GetCurPageDesc() : undefined;
        return {
          enabled,
          value: page && GetPageStyleDisplayName(page),
        };
      },
    },
    {
      commandUrl: listStyleCommand,
      slotId: SID_STYLE_FAMILY5,
      label: "List Style",
      /** Returns the original list rule at the cursor. @param owner - Document shell. @returns List style state. */
      getState: (owner: SwDocShell) => ({
        enabled: true,
        value: owner.GetWrtShell()?.GetActiveParagraph().GetNumRule()?.GetName() ?? "",
      }),
    },
    {
      commandUrl: frameStyleCommand,
      slotId: SID_STYLE_FAMILY3,
      label: "Frame Style",
      /** Returns the original Style dialog family state and selected style name. @param owner - Document shell. @returns Frame Style slot state. */
      getState: (owner: SwDocShell) => {
        const doc = owner.GetDoc();
        if (doc.GetDocumentSettingManager().get("HTML_MODE")) return { enabled: false };
        const parent = owner.GetWrtShell()?.GetSelectedFlyFrame()?.DerivedFrom();
        return {
          enabled: true,
          value: parent && parent !== doc.GetDfltFrameFormat() ? parent.GetName() : undefined,
        };
      },
    },
    {
      commandUrl: WRITER_COMMAND_IDS.editStyle,
      slotId: SID_STYLE_EDIT,
      label: getWriterCommandResource(WRITER_COMMAND_IDS.editStyle).label,
      shortcuts: getWriterCommandResource(WRITER_COMMAND_IDS.editStyle).shortcuts,
      /** Executes the original named template request at the document shell. @param owner - Document shell. @param request - Original request. @returns Completion. */
      execute: (owner: SwDocShell, request: SfxRequest) => execEditStyle(owner, request),
      /** Admits the native edit slot only in writable documents. @param owner - Document shell. @returns Command state. */
      getState: (owner: SwDocShell) => {
        const shell = owner.GetWrtShell();
        return { enabled: shell !== undefined && !shell.GetViewOptions().IsReadonly() };
      },
    },
    ...[WRITER_COMMAND_IDS.hideStyle, WRITER_COMMAND_IDS.showStyle].map(
      /** Registers each native visibility slot on the document shell. @param commandUrl - Original UNO command. @returns Slot definition. */ (
        commandUrl,
      ) => ({
        commandUrl,
        slotId: getWriterSlotId(commandUrl),
        label: getWriterCommandResource(commandUrl).label,
        execute: execStyleVisibility,
        /** Enables style visibility changes for a writable shell. @param owner - Document shell. @returns Command state. */
        getState: (owner: SwDocShell) => {
          const shell = owner.GetWrtShell();
          return { enabled: shell !== undefined && !shell.GetViewOptions().IsReadonly() };
        },
      }),
    ),
    ...[WRITER_COMMAND_IDS.styleNewByExample, WRITER_COMMAND_IDS.styleUpdateByExample].map(
      /** Registers native by-example commands at the document shell. @param commandUrl - Original command. @returns Slot definition. */
      (commandUrl) => ({
        commandUrl,
        slotId: getWriterSlotId(commandUrl),
        label: getWriterCommandResource(commandUrl).label,
        shortcuts: getWriterCommandResource(commandUrl).shortcuts,
        /** Executes the caller-owned request. @param owner - Document shell. @param request - Original request. @returns Completion. */
        execute: (owner: SwDocShell, request: SfxRequest) => owner.ExecStyleSheet(request),
        /** The represented text/table paragraph family is eligible whenever an edit shell exists. @param owner - Actual shell. @returns State. */
        getState: (owner: SwDocShell) => ({ enabled: owner.GetWrtShell() !== undefined }),
      }),
    ),
    {
      capabilityId: "CAP-0112",
      commandUrl: WRITER_COMMAND_IDS.styleApply,
      /** Executes at the native document owner. @param owner - Owning shell. @param request - Request. @returns Applied family. */
      execute: (owner, request) => owner.ExecStyleSheet(request),
      /** Reports the current native selection style as a browser style identity. @param owner - Owning shell. @returns Binding state. */
      getState: (owner) => ({
        enabled: owner.GetWrtShell() !== undefined,
        value: owner.GetWrtShell()?.GetCurTextFormatColl()?.id,
      }),
      label: resource.label,
      shortcuts: resource.shortcuts,
      slotId: SID_STYLE_APPLY,
    },
  ]);
}

/** Opens represented named style dialogs using SID_STYLE_EDIT and SID_STYLE_FAMILY. @param owner - Document shell. @param request - Original caller-owned slot request. @returns Dialog lifetime. */
function execEditStyle(owner: SwDocShell, request: SfxRequest): Promise<void> | undefined {
  const shell = owner.GetWrtShell();
  if (!shell || shell.GetViewOptions().IsReadonly()) return;
  const view = shell.GetView();
  const requested = readArgument(request, SID_STYLE_EDIT, "Param");
  const name =
    request.GetArgs().length === 0 && !view.GetPostItMgr().GetActiveField()
      ? shell.GetCurTextFormatColl()?.GetName()
      : requested;
  if (typeof name !== "string" || !name) return;
  if (requested === undefined) request.AppendItem(new SfxStringItem(SID_STYLE_EDIT, name));
  const family = readStyleFamily(request);
  const doc = owner.GetDoc();
  const canEdit =
    /** Rechecks that the initiating document and shell are still writable. @returns Whether to accept edits. */
    () =>
      owner.GetDoc() === doc &&
      owner.GetWrtShell() === shell &&
      !shell.GetViewOptions().IsReadonly();
  if (family === paragraphFamily) {
    const template = editParagraphStyle(
      doc,
      name,
      {
        pageStyleNames: shell.GetTextShell().GetPageStyleNames(),
        editListStyle:
          /** Opens the chosen List style template. @param list - Current List style. @returns Nested request. */
          (list) => (canEdit() ? editListStyle(doc, list) : undefined),
      },
      canEdit,
    );
    if (!template) return;
    request.Done();
    return view
      .GetDialogController()
      .RequestParagraphStyleDialog(WRITER_COMMAND_IDS.editStyle, template)
      .finally(
        /** Releases the request-owned item set. @returns Nothing. */
        () => template.initialInput.Dispose(),
      );
  }
  if (family === namedFamilies.CharacterStyles) {
    const template = editCharacterStyle(doc, name, canEdit);
    if (!template) return;
    request.Done();
    return view
      .GetDialogController()
      .RequestCharacterStyleDialog(WRITER_COMMAND_IDS.editStyle, template)
      .finally(
        /** Releases the request-owned initial template snapshot. @returns Nothing. */
        () => template.initialInput.Dispose(),
      );
  }
  if (family === namedFamilies.FrameStyles) {
    const pageNumber = shell.GetPhyPageNum();
    const page =
      shell.GetLayout().GetFormattedPages()[pageNumber - 1]?.descriptor ??
      doc.GetPageDesc().GetValue();
    const template = editFrameStyle(doc, name, page, pageNumber, canEdit);
    if (!template) return;
    request.Done();
    return view
      .GetDialogController()
      .RequestFrameStyleDialog(WRITER_COMMAND_IDS.editStyle, template)
      .finally(
        /** Releases both frame inputs owned by the pending style request. @returns Nothing. */
        () => {
          template.initialInput.attributes.Dispose();
          template.initialInput.wrap.attributes.Dispose();
        },
      );
  }
  if (family === namedFamilies.NumberingStyles) {
    const template = editListStyle(doc, name);
    if (!template) return;
    request.Done();
    return view
      .GetDialogController()
      .RequestListStyleDialog(WRITER_COMMAND_IDS.editStyle, {
        ...template,
        /** Discards an edit if the active graph or its write admission changed while the modal was open. @param next - Accepted name. @param items - Accepted native delta. @returns Whether the edit committed. */
        apply: (next, items) =>
          owner.GetDoc() === doc &&
          owner.GetWrtShell() === shell &&
          !shell.GetViewOptions().IsReadonly() &&
          template.apply(next, items),
      })
      .finally(
        /** Releases the independent style input after the dialog settles. @returns Nothing. */
        () => template.input.Dispose(),
      );
  }
  if (family === namedFamilies.PageStyles && !doc.GetDocumentSettingManager().get("HTML_MODE")) {
    const match = FindPageDescByName(doc, name);
    if (match === undefined) return;
    const page =
      typeof match === "number"
        ? doc.getIDocumentStylePoolAccess().GetPageDescFromPool(match)
        : match;
    request.Done();
    return view.OpenPageDialog(page).then(
      /** Ends the void original EditStyle request after the Page dialog. @returns Nothing. */
      () => undefined,
    );
  }
  return undefined;
}

/** Resolves native paragraph by-example names, family precedence and optional asynchronous name dialog. @param owner - Document shell. @param request - Caller request. @returns Optional dialog completion. */
function execByExample(owner: SwDocShell, request: SfxRequest): undefined | Promise<void> {
  const shell = owner.GetWrtShell();
  if (shell === undefined) return;
  const slot = request.GetSlot();
  if (slot === SID_STYLE_NEW && request.GetArgs().length === 0) {
    request.Ignore();
    const document = owner.GetDoc();
    const names = document
      .GetTextFormatColls()
      .filter(
        /** The dialog lists user-defined styles only. @param collection - Actual owner. @returns User-defined. */
        (collection) =>
          IsPoolUserFormat(collection.GetPoolFormatId()) &&
          collection !== document.GetDfltTextFormatColl(),
      )
      .map(
        /** Detaches native name. @param collection - Actual owner. @returns Name. */
        (collection) => collection.GetName(),
      );
    return shell
      .GetView()
      .GetDialogController()
      .RequestNewStyleDialog(WRITER_COMMAND_IDS.styleNewByExample, names, [
        ...document
          .GetTextFormatColls()
          .filter(
            /** Protects owned builtins by current name. @param collection - Native style. @returns Builtin. */
            (collection) => !names.includes(collection.GetName()),
          )
          .map(
            /** Detaches the builtin name. @param collection - Native style. @returns Name. */
            (collection) => collection.GetName(),
          ),
        ...WRITER_AVAILABLE_PARAGRAPH_STYLE_POOL.filter(
          /** Includes native unused builtin names without materialization. @param entry - Factory metadata. @returns Absent. */
          (entry) => document.FindTextFormatColl(entry.id) === undefined,
        ).map(
          /** Uses unused pool names; the default is already represented among owned styles. @param entry - Factory metadata. @returns Name. */
          (entry) => SwStyleNameMapper.GetUIName(entry.poolId, entry.name),
        ),
      ])
      .then(
        /** Continues only the owning document request after acceptance. @param result - Accepted raw name. @returns Nothing. */
        (result) => {
          if (
            result === undefined ||
            owner.GetDoc() !== document ||
            owner.GetWrtShell() === undefined
          )
            return;
          // The native asynchronous path completes a request copy, leaving the original ignored.
          const copy = new SfxRequest(slot, request.GetArgs(), request.GetCallMode());
          copy.SetModifier(request.GetModifier());
          copy.AppendItem(new SfxStringItem(slot, result.name));
          execByExample(owner, copy);
        },
      );
  }
  const param = readArgument(request, slot, "Param");
  let name = typeof param === "string" ? param : "";
  const resolved = readStyleFamily(request);
  if (slot === SID_STYLE_UPDATE && name.length === 0 && resolved === paragraphFamily) {
    name = shell.GetCurTextFormatColl()?.GetName() ?? "";
    request.AppendItem(new SfxStringItem(slot, name));
  }
  if (name.length === 0) return;
  if (slot === SID_STYLE_UPDATE) owner.UpdateStyle(name, resolved);
  else owner.MakeByExample(name, resolved);
  request.Done();
}

/** Native document-shell paragraph UpdateStyle operation and grouped history. @param owner - Actual document shell. @param name - Exact pool name. @param family - Source family. @returns Nothing. */
export function updateStyle(owner: SwDocShell, name: string, family: number): void {
  const shell = owner.GetWrtShell();
  if (family !== paragraphFamily || shell === undefined) return;
  const document = owner.GetDoc(),
    id = findParagraphStyle(document, name);
  if (id === undefined) return;
  const collection = document.GetTextFormatColl(id),
    undo = document.GetUndoManager();
  shell.RunNotificationTransaction(
    /** Brackets native all-action notifications and final history state. @returns Nothing. */
    () =>
      document.RunModelTransaction(
        /** Mutates the actual format and resets direct items in original order. @returns Nothing. */
        () => {
          undo.StartUndo("Update Paragraph Style");
          try {
            shell.FillByEx(collection);
            shell.SetParagraphStyle(collection.id);
          } finally {
            undo.EndUndo();
          }
        },
      ),
  );
}

/** Native default-mask paragraph MakeByExample and distinct attribute/create/apply histories. @param owner - Document shell. @param name - Exact native name. @param family - Source family. @returns Nothing. */
export function makeByExample(owner: SwDocShell, name: string, family: number): void {
  const shell = owner.GetWrtShell();
  if (family !== paragraphFamily || shell === undefined) return;
  const document = owner.GetDoc();
  shell.RunNotificationTransaction(
    /** Releases notifications after native all-action work finishes. @returns Nothing. */
    () =>
      document.RunModelTransaction(
        /** Creates the original format, fills it and applies through existing collection history. @returns Nothing. */
        () => {
          const id = findParagraphStyle(document, name);
          const collection =
            id === undefined
              ? document.MakeTextFormatColl(name, document.GetDfltTextFormatColl())
              : document.GetTextFormatColl(id);
          shell.FillByEx(collection);
          const parent = shell.GetCurTextFormatColl();
          collection.SetDerivedFrom(parent);
          document
            .GetUndoManager()
            .AddUndoAction(new SwUndoTextFormatCollCreate(collection, parent, document));
          shell.SetParagraphStyle(collection.id);
        },
      ),
  );
}
