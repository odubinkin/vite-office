/** @fileoverview Routes Calc File Properties from the native slot to the active document information notebook. */
import { Any } from "../../../cppu/inc/com/sun/star/uno/Any";
import { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxUnoAnyItem } from "../../../sfx2/source/view/frame";
import {
  FN_PARAM_1,
  FN_PARAM_2,
  SetDocProperties,
  SID_DOCINFO,
} from "../../../sfx2/source/doc/objserv";
import {
  documentFontFields,
  SfxDocumentFontsPage,
} from "../../../sfx2/source/dialog/documentfontsdialog";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { SfxDocumentInfoItem } from "../../../sfx2/source/dialog/dinfdlg";
import { SfxCustomPropertiesPage } from "../../../sfx2/source/dialog/dinfdlg.custom";
import { GetDocStat } from "../../source/ui/docshell/tpstat";
import type { CalcFileWorkflows } from "./calc-file-workflows";

const SID_DOC_READONLY = 5590;
const calcFontAccess = {
  EmbedFonts: "EmbedFonts",
  EmbedOnlyUsedFonts: "EmbedUsedFontsOnly",
  EmbedLatinScriptFonts: "EmbedFontScriptLatin",
  EmbedAsianScriptFonts: "EmbedFontScriptAsian",
  EmbedComplexScriptFonts: "EmbedFontScriptComplex",
} as const;

/** Source notebook draft with the Calc-specific Font and Statistics pages. */
export interface CalcDocumentInfoDialog {
  readonly title: string;
  readonly readOnly: boolean;
  readonly info: SfxDocumentInfoItem;
  readonly custom: SfxCustomPropertiesPage;
  readonly fonts: SfxDocumentFontsPage;
  readonly statistics: ReadonlyArray<readonly [string, number]>;
}

/** Creates one active notebook workflow attached to the file shell. */
export class CalcDocumentPropertiesWorkflow {
  readonly dialogs = new SfxDialogController<CalcDocumentInfoDialog, true>();

  /** Cancels the notebook when its owning workspace closes. @returns Nothing. */
  Close(): void {
    const shown = this.dialogs.GetSnapshot();
    if (shown) this.dialogs.Cancel(shown.id);
  }

  /** Executes SID_DOCINFO with original UpdatedProperties and FileSize arguments. @param target - Active file owner. @param request - Sfx dispatch. @returns Whether handled. */
  async Execute(target: CalcFileWorkflows, request: SfxRequest): Promise<boolean> {
    if (this.dialogs.GetSnapshot() || target.dialogs.GetSnapshot() || !target.controller.Commit())
      return false;
    const shell = target.controller.shell,
      document = shell.GetDocument();
    const properties = document.documentProperties.GetDocumentProperties();
    let fileSize: string | undefined;
    let readOnly = false;
    for (const item of request.GetArgs()) {
      if (item instanceof SfxBoolItem && item.Which() === SID_DOC_READONLY)
        readOnly = item.GetValue();
      if (item instanceof SfxStringItem && item.Which() === FN_PARAM_2) fileSize = item.GetValue();
      if (item instanceof SfxUnoAnyItem) {
        const payload = item.GetValue();
        if (item.Which() === FN_PARAM_1 && payload instanceof Any) {
          if (SetDocProperties(properties, payload)) shell.SetDocumentModified();
          return true;
        }
        if (item.Which() === SID_DOCINFO && payload && typeof payload === "object") {
          const args = payload as Readonly<Record<string, unknown>>;
          if (args.UpdatedProperties instanceof Any) {
            if (SetDocProperties(properties, args.UpdatedProperties)) shell.SetDocumentModified();
            return true;
          }
          if (typeof args.FileSize === "string") fileSize = args.FileSize;
        }
      }
    }
    const medium = shell.GetMedium(),
      title = shell.GetTitle();
    const source = medium.source.kind === "external" ? medium.source.reference : undefined;
    const bytes =
      fileSize === undefined
        ? source instanceof File
          ? source.size
          : undefined
        : Number(fileSize);
    const info = new SfxDocumentInfoItem(properties, [
      ["Name", title],
      ["Type", medium.mediaType ?? "ODF Spreadsheet"],
      ["Location", source instanceof File ? source.name : ""],
      [
        "Size",
        bytes !== undefined && Number.isFinite(bytes) && bytes >= 0
          ? `${bytes.toLocaleString()} bytes`
          : "Unknown",
      ],
    ]);
    const custom = new SfxCustomPropertiesPage(properties);
    const fonts = new SfxDocumentFontsPage(
      /** Bridges the document Settings property to its Calc getter. @param key - Native Settings property. @returns Existing flag. */
      (key) => document[`Is${calcFontAccess[key]}`](),
    );
    const completion = await this.dialogs.Request({
      title,
      readOnly,
      info,
      custom,
      fonts,
      statistics: GetDocStat(document),
    });
    if (completion.kind === "cancelled" || shell.GetDocument() !== document) {
      request.Ignore();
      return false;
    }
    if (!readOnly) {
      let changed = info.UpdateDocumentInfo();
      if (custom.Apply()) changed = true;
      for (const [field] of documentFontFields) {
        const accessor = calcFontAccess[field];
        const value = fonts.Get(field);
        if (document[`Is${accessor}`]() !== value) {
          document[`Set${accessor}`](value);
          changed = true;
        }
      }
      if (changed) shell.SetDocumentModified();
    }
    request.Done();
    return true;
  }
}

/** Supplies the original Sfx Properties slot on the active Calc file shell. @returns Slot definition. */
export function calcDocumentPropertiesSlot(): SfxSlotDefinition<CalcFileWorkflows> {
  return {
    commandUrl: ".uno:SetDocumentProperties",
    slotId: SID_DOCINFO,
    label: "Properties",
    getState:
      /** Disables overlapping file dialog requests. @param target - File owner. @returns Slot state. */
      (target) => ({
        enabled:
          target.controller.shell.GetMedium().lastOperation.state !== "pending" &&
          !target.documentProperties.dialogs.GetSnapshot() &&
          !target.dialogs.GetSnapshot(),
      }),
    execute:
      /** Dispatches the native command. @param target - File owner. @param request - Native slot arguments. @returns Outcome. */
      (target, request) => target.documentProperties.Execute(target, request),
  };
}
