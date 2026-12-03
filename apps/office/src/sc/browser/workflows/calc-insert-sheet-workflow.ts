/** @fileoverview Native blank-sheet insertion and append slot routing. */
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxUnoAnyItem } from "../../../sfx2/source/view/frame";
import { SfxUInt16Item } from "../../../svl/source/items/intitem";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { type ScDocShell } from "../../source/ui/docshell/docsh";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { OpenCalcSourceFile, GetCalcSourceFileReference } from "./calc-source-file";
import { MAXTABCOUNT } from "../../inc/address";
import { CreateValidTabName } from "../../source/core/data/document.sheet-names";
import { ReadCellStringArgument } from "../../source/ui/view/cellsh1";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

const FID_INS_TABLE = 26269;
const FID_INS_TABLE_EXT = 26275;
const FID_TAB_APPEND = 26362;
const FN_PARAM_1 = 21160;

/** Source sheets presented in their native document order. */
export interface CalcInsertSheetSource {
  readonly path: string;
  readonly sheets: readonly { readonly index: number; readonly name: string }[];
}

/** Initial state and detached source loader for the native Insert Sheet dialog. */
export interface CalcInsertSheetDialog {
  readonly kind: "insert-sheet";
  readonly fromFile: boolean;
  readonly load: (file: File) => Promise<CalcInsertSheetSource | undefined>;
  readonly count: number;
  readonly maximum: number;
  readonly name: string;
}

/** Initial native string input for the append command. */
export interface CalcAppendSheetDialog {
  readonly kind: "append-sheet";
  readonly name: string;
  readonly invalid?: boolean;
}

/** Position and either blank-sheet options or selected source-sheet indices. */
export type CalcInsertSheetResult =
  | { readonly before: boolean; readonly count: number; readonly name: string }
  | { readonly before: boolean; readonly sheets: readonly number[]; readonly link: boolean };

/** Reads the required native unsigned insertion index. @param request - Original arguments. @returns One-based index or undefined. */
function readIndex(request: SfxRequest): number | undefined {
  for (const item of request.GetArgs()) {
    if (item instanceof SfxUInt16Item && item.Which() === FN_PARAM_1) return item.GetValue();
    if (!(item instanceof SfxUnoAnyItem)) continue;
    const value = item.GetValue();
    if (!value || typeof value !== "object" || !("Index" in value)) continue;
    const index = value.Index;
    if (typeof index === "number" && Number.isInteger(index) && index >= 0 && index <= 65535)
      return index;
  }
  return undefined;
}

/** Checks the source document admission and maximum number of sheets. @param workflow - Worksheet owner. @returns Whether a worksheet can be inserted. */
function canInsert({ controller }: CalcSheetWorkflows): boolean {
  const doc = controller.viewData.GetDocument();
  return !doc.IsDocProtected() && doc.GetTableCount() < MAXTABCOUNT;
}

/** Registers the original Insert and Add slots. @param canOpen - Whether the worksheet can present a dialog. @returns Both sheet commands. */
export function createCalcInsertSheetSlots(
  canOpen: () => boolean,
): SfxSlotDefinition<CalcSheetWorkflows>[] {
  /** Computes state for both insertion commands. @param target - Worksheet owner. @returns Source state. */
  function getState(target: CalcSheetWorkflows): { enabled: boolean } {
    return { enabled: canOpen() && canInsert(target) };
  }

  /** Completes a successful sheet request and synchronizes the selected tab. @param target - Worksheet owner. @param request - Original request. @param inserted - Whether the document accepted the insertion. @returns Whether inserted. */
  function finish(target: CalcSheetWorkflows, request: SfxRequest, inserted: boolean): boolean {
    if (!inserted) return false;
    target.controller.SyncSheetView();
    request.Done();
    return true;
  }

  /** Presents the native Insert dialog and applies the selected position. @param target - Worksheet owner. @param request - Original request. @returns Whether inserted. */
  async function insertFromDialog(
    target: CalcSheetWorkflows,
    request: SfxRequest,
  ): Promise<boolean> {
    const { controller, dialogs } = target;
    const data = controller.viewData;
    const doc = data.GetDocument();
    const active = data.GetTabNumber();
    const anchor = doc.FetchTable(active);
    const marks = data.GetMarkData();
    const lastSelected = marks.GetLastSelected();
    const maximum = MAXTABCOUNT - doc.GetTableCount();
    let source: ScDocShell | undefined;
    let sourceReference = "";
    let generation = 0;
    let closed = false;
    /** Loads the current dialog source and releases superseded shells. @param file - Selected file. @returns Native source sheet list. */
    async function load(file: File): Promise<CalcInsertSheetSource | undefined> {
      const serial = ++generation;
      source?.Close();
      source = undefined;
      const shell = await OpenCalcSourceFile(file);
      if (closed || serial !== generation) {
        shell.Close();
        return undefined;
      }
      source = shell;
      sourceReference = GetCalcSourceFileReference(file.name);
      const document = shell.GetDocument();
      const sheets: { index: number; name: string }[] = [];
      for (let index = 0; index < document.GetTableCount(); index++) {
        const sheet = document.FetchTable(index);
        if (sheet) sheets.push({ index, name: text(sheet.GetName()) });
      }
      return { path: file.name, sheets };
    }

    try {
      const response = await dialogs.Request({
        kind: "insert-sheet",
        fromFile: request.GetSlot() === FID_INS_TABLE_EXT,
        load,
        count: Math.max(1, Math.min(marks.GetSelectCount(), maximum)),
        maximum,
        name: CreateValidTabName(doc),
      });
      if (
        response.kind !== "accepted" ||
        typeof response.result !== "object" ||
        !("before" in response.result) ||
        data.GetDocument() !== doc ||
        !canInsert(target) ||
        !anchor ||
        doc.FetchTable(active) !== anchor
      )
        return false;
      const result = response.result;
      const { before } = result;
      if ("sheets" in result) {
        if (
          !source ||
          !result.sheets.length ||
          result.sheets.length > MAXTABCOUNT - doc.GetTableCount()
        )
          return false;
        let tab = active;
        if (!before) {
          tab++;
          for (let scan = active + 1; scan < doc.GetTableCount(); scan++) {
            if (doc.FetchTable(scan)?.IsScenario()) continue;
            tab = scan;
            break;
          }
        }
        return finish(
          target,
          request,
          controller
            .GetViewShell()
            .ImportTables(source, result.sheets, result.link, tab, sourceReference),
        );
      }

      const { count, name } = result;
      if (count < 1 || count > MAXTABCOUNT - doc.GetTableCount() || !Number.isInteger(count))
        return false;
      let tab = active;
      if (!before) {
        tab++;
        for (let scan = lastSelected + 1; scan < doc.GetTableCount(); scan++) {
          tab = scan;
          if (!doc.FetchTable(scan)?.IsScenario()) break;
          tab++;
        }
      }
      const view = controller.GetViewShell();
      let inserted: boolean;
      if (count === 1) {
        request.AppendItem(new SfxStringItem(FID_INS_TABLE, name));
        request.AppendItem(new SfxUInt16Item(FN_PARAM_1, tab + 1));
        request.Done();
        inserted = view.InsertTable(name, tab);
      } else {
        inserted = view.InsertTables(tab, count);
      }
      if (inserted) controller.SyncSheetView();
      return inserted;
    } finally {
      closed = true;
      source?.Close();
    }
  }

  /** Runs the original append string input and validation retry. @param target - Worksheet owner. @param request - Original request. @returns Whether appended. */
  async function appendFromDialog(
    target: CalcSheetWorkflows,
    request: SfxRequest,
  ): Promise<boolean> {
    const { controller, dialogs } = target;
    const doc = controller.viewData.GetDocument();
    let name = CreateValidTabName(doc);
    let invalid = false;
    for (;;) {
      const response = await dialogs.Request({ kind: "append-sheet", name, invalid });
      if (
        response.kind !== "accepted" ||
        typeof response.result !== "string" ||
        controller.viewData.GetDocument() !== doc ||
        !canInsert(target)
      )
        return false;
      name = response.result;
      if (controller.GetViewShell().AppendTable(name)) {
        request.AppendItem(new SfxStringItem(FID_TAB_APPEND, name));
        return finish(target, request, true);
      }
      invalid = true;
    }
  }

  return [
    {
      slotId: FID_INS_TABLE,
      commandUrl: ".uno:Insert",
      label: "Insert Sheet",
      getState,
      /** Handles native typed insertion and its interactive variant. @param target - Worksheet owner. @param request - Native slot request. @returns Whether inserted. */
      execute: (target, request) => {
        const { controller } = target;
        if (!getState(target).enabled || !controller.Commit()) return false;
        if (!request.GetArgs().length) return insertFromDialog(target, request);
        const name = ReadCellStringArgument(request, FID_INS_TABLE, "Name");
        const index = readIndex(request);
        if (name === undefined || index === undefined) return false;
        const doc = controller.viewData.GetDocument();
        const last = doc.GetTableCount();
        const tab = index === 0 ? last : Math.min(last, index - 1);
        return finish(
          target,
          request,
          controller.GetViewShell().InsertTable(CreateValidTabName(doc, name), tab),
        );
      },
    },
    {
      slotId: FID_INS_TABLE_EXT,
      commandUrl: ".uno:InsertSheetFromFile",
      label: "Insert Sheet from File",
      getState,
      /** Opens the native Insert Sheet dialog with file mode selected. @param target - Worksheet owner. @param request - Original slot. @returns Whether inserted. */
      execute: (target, request) =>
        getState(target).enabled && target.controller.Commit() && insertFromDialog(target, request),
    },
    {
      slotId: FID_TAB_APPEND,
      commandUrl: ".uno:Add",
      label: "Insert Sheet at End",
      getState,
      /** Handles original append Name and string dialog. @param target - Worksheet owner. @param request - Native slot request. @returns Whether appended. */
      execute: (target, request) => {
        if (!getState(target).enabled || !target.controller.Commit()) return false;
        if (!request.GetArgs().length) return appendFromDialog(target, request);
        const name = ReadCellStringArgument(request, FID_TAB_APPEND, "Name");
        return (
          name !== undefined &&
          finish(target, request, target.controller.GetViewShell().AppendTable(name))
        );
      },
    },
  ];
}
