/** @fileoverview Browser dispatch of source conditional-format manager and reference dialogs. */
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxUnoAnyItem } from "../../../sfx2/source/view/frame";
import { SfxInt16Item } from "../../../svl/source/items/intitem";
import { ScAddress } from "../../inc/address";
import { ScConditionMode } from "../../inc/conditio";
import { GetConditionalFormats } from "../../source/core/data/documen4";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import {
  ConditionalSelection,
  ScCondFormatDlg,
  type ConditionalFormatResult,
} from "../../source/ui/condformat/condformatdlg";
import {
  ScCondFormatManagerDlg,
  type ConditionalManagerResult,
} from "../../source/ui/condformat/condformatmgr";
import type { ConditionalRuleKind } from "../../source/ui/condformat/condformatdlgentry";
import {
  CreateConditionalPreset,
  HasConditionalPreset,
} from "../../source/ui/view/cellsh1.condformat";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Original cell-shell conditional format command slots. */
export const conditionalFormatCommands = [
  [".uno:ConditionalFormatEasy", 26192, "Highlight cells", "easy"],
  [".uno:ConditionalFormatDialog", 26159, "Condition", "condition"],
  [".uno:CurrentConditionalFormatDialog", 26158, "Edit Conditional Formatting", "current"],
  [".uno:ColorScaleFormatDialog", 26166, "Color Scale", "scale3"],
  [".uno:DataBarFormatDialog", 26167, "Data Bar", "databar"],
  [".uno:IconSetFormatDialog", 26168, "Icon Set", "iconset"],
  [".uno:CondDateFormatDialog", 26169, "Date", "date"],
  [".uno:ConditionalFormatManagerDialog", 26162, "Manage Conditional Formatting", "manager"],
  [".uno:CurrentConditionalFormatManagerDialog", 26164, "Manage Conditional Formatting", "manager"],
] as const;

/** Conditional format dialog mode from an original command slot. */
type ConditionalCommand = (typeof conditionalFormatCommands)[number][3];

const FN_PARAM_1 = 21160;

/** Marker for the native overlap question on the conditional-format modal channel. */
interface ConditionalFormatOverlap {
  readonly kind: "overlap";
}

/** Response on the manager or overlap question modal channel. */
type ConditionalDialogResult =
  ConditionalManagerResult | { readonly kind: "overlap"; readonly edit: boolean };

/** Owns original asynchronous dialog requests and commits against the opening sheet. */
export class CalcConditionalWorkflows {
  readonly editors = new SfxDialogController<ScCondFormatDlg, ConditionalFormatResult>();
  readonly dialogs = new SfxDialogController<
    ScCondFormatManagerDlg | ConditionalFormatOverlap,
    ConditionalDialogResult
  >();
  private running = false;
  private closed = false;

  /** Binds the original source view. @param controller - Live Calc view. @returns Workflow. */
  constructor(private readonly controller: CalcViewController) {}

  /** Returns whether the source conditional-format flow owns a dialog. @returns Active flow. */
  IsOpen(): boolean {
    return this.running;
  }

  /** Checks whether conditional formatting can be edited at the active sheet. @param kind - Source mode. @returns Enabled state. */
  CanExecute(kind?: ConditionalCommand): boolean {
    const view = this.controller.viewData;
    const tab = view.CurrentTabForData();
    const doc = view.GetDocument();
    return (
      !this.closed &&
      !this.running &&
      !!doc.FetchTable(tab) &&
      !doc.IsTabProtected(tab) &&
      (kind !== "current" ||
        !GetConditionalFormats(doc, new ScAddress(view.GetCurX(), view.GetCurY(), tab)).next().done)
    );
  }

  /** Admits native optional Sfx arguments for the conditional-format slots. @param kind - Source slot mode. @param request - Sfx request. @returns Completion. */
  ExecuteRequest(kind: ConditionalCommand, request: SfxRequest): Promise<boolean> | false {
    const items = request.GetArgs();
    const [argument] = items;
    if (!argument) return this.Execute(kind);
    const payload = argument instanceof SfxUnoAnyItem ? argument.GetValue() : undefined;
    const record = typeof payload === "object" && payload !== null ? payload : undefined;
    if (kind === "easy") {
      const mode =
        record && "FormatRule" in record
          ? Number(record.FormatRule)
          : argument instanceof SfxInt16Item
            ? argument.GetValue()
            : undefined;
      if (mode !== undefined && ![0, 1, 2, 6, 23].includes(mode)) return false;
      return this.Execute(kind, mode);
    }
    if (!HasConditionalPreset(kind)) return false;
    const preset = items.find(
      /** Finds the native parameter by Which, also admitting the existing primitive slot transport. @param item - Request item. @returns Whether this is the signed theme. */ (
        item,
      ): item is SfxInt16Item =>
        item instanceof SfxInt16Item &&
        (item.Which() === FN_PARAM_1 || item.Which() === request.GetSlot()),
    );
    const value =
      preset?.GetValue() ?? (record && "IconSet" in record ? record.IconSet : undefined);
    const index = typeof value === "string" && /^[+-]?\d+$/u.test(value) ? Number(value) : value;
    if (typeof index !== "number" || !Number.isInteger(index) || index < -32768 || index > 32767)
      return false;
    return this.Execute(kind, undefined, index);
  }

  /** Selects the native quick operation, exact match, overlap question or manager. @param kind - Source command. @param rule - Easy quick-format mode. @param preset - Signed preset index. @returns Native acceptance. */
  private async Execute(
    kind: ConditionalCommand,
    rule?: ScConditionMode,
    preset?: number,
  ): Promise<boolean> {
    if (!this.CanExecute(kind) || !this.controller.Commit()) return false;
    this.running = true;
    const view = this.controller.viewData;
    const tab = view.CurrentTabForData();
    const doc = view.GetDocument();
    const shell = this.controller.shell;
    try {
      if (kind === "manager") return await this.Manage(new ScCondFormatManagerDlg(doc, tab));
      const ranges = ConditionalSelection(view);
      const easy = kind === "easy";
      const cursor = new ScAddress(view.GetCurX(), view.GetCurY(), tab);
      const formats = easy ? [] : [...GetConditionalFormats(doc, cursor)];
      let entry = formats.find(
        /** Uses the exact selected range list as the original edit target. @param candidate - Format at the active cell. @returns Whether selected ranges match. */ (
          candidate,
        ) => candidate.GetRange().equals(ranges),
      );
      if (preset !== undefined && HasConditionalPreset(kind)) {
        const format = CreateConditionalPreset(doc, ranges, kind, preset);
        return shell
          .GetDocFunc()
          .ReplaceConditionalFormat(entry?.GetKey() ?? 0, format, tab, ranges);
      }
      if (!entry && formats.length) {
        const response = await this.dialogs.Request({ kind: "overlap" });
        if (
          this.closed ||
          shell.GetDocument() !== doc ||
          response.kind !== "accepted" ||
          response.result.kind !== "overlap"
        )
          return false;
        if (response.result.edit) {
          const current = [...GetConditionalFormats(doc, cursor)];
          if (current.length > 1) return await this.Manage(new ScCondFormatManagerDlg(doc, tab));
          entry = current[0];
          if (!entry) return false;
        }
      }
      const model = new ScCondFormatDlg(
        doc,
        tab,
        ranges,
        kind === "current" || easy ? "condition" : kind,
        entry,
        easy ? (rule ?? ScConditionMode.Greater) : undefined,
      );
      const result = await this.editors.Request(model);
      if (result.kind !== "accepted") return false;
      const { format, ranges: editedRanges } = result.result;
      if (this.closed || shell.GetDocument() !== doc) {
        format?.Dispose();
        return false;
      }
      return shell.GetDocFunc().ReplaceConditionalFormat(model.key, format, tab, editedRanges);
    } finally {
      this.running = false;
    }
  }

  /** Mediates the original manager → rule editor → manager response loop. @param model - Draft list owner. @returns Whether the live workbook changed. */
  private async Manage(model: ScCondFormatManagerDlg): Promise<boolean> {
    const shell = this.controller.shell;
    try {
      while (!this.closed && shell.GetDocument() === model.document) {
        const response = await this.dialogs.Request(model);
        if (response.kind !== "accepted" || shell.GetDocument() !== model.document) return false;
        const action = response.result;
        if (action.kind === "overlap") return false;
        if (action.kind === "apply") {
          const list = model.TakeResult();
          return list ? shell.GetDocFunc().SetConditionalFormatList(list, model.tab) : false;
        }
        const previous =
          action.kind === "edit"
            ? model
                .GetFormats()
                .find(
                  /** Finds the staged format entry selected by the manager action. @param entry - Conditional format candidate. @returns Whether the format key matches. */ (
                    entry,
                  ) => entry.GetKey() === action.key,
                )
            : undefined;
        const selection = ConditionalSelection(this.controller.viewData);
        const editor = new ScCondFormatDlg(
          model.document,
          model.tab,
          selection,
          "condition" satisfies ConditionalRuleKind,
          previous,
        );
        const result = await this.editors.Request(editor);
        if (result.kind === "accepted") model.Edit(editor.key, result.result.format);
      }
      return false;
    } finally {
      model.Dispose();
    }
  }

  /** Cancels the active source request on document-session teardown. @returns Nothing. */
  Close(): void {
    this.closed = true;
    const editor = this.editors.GetSnapshot();
    if (editor) this.editors.Cancel(editor.id);
    const manager = this.dialogs.GetSnapshot();
    if (manager) this.dialogs.Cancel(manager.id);
  }
}
