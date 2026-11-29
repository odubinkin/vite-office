/** @fileoverview Sfx binding for the original SID_SELECT_SCENARIO command. */
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { SfxDispatcher } from "../../../sfx2/source/control/dispatch";
import type { ScDocument } from "../../inc/document";
import type { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { COL_LIGHTGRAY } from "../../../tools/inc/color";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { ScScenarioFlags } from "../../inc/global";
import { ScenarioSheets } from "../../source/core/data/documen3.scenario";
import { ReadCellStringArgument } from "../../source/ui/view/cellsh1";
import { ScNewScenarioDlg, type ScScenarioData } from "../../source/ui/dbgui/scendlg";
import type { CalcGoToSheetRequest } from "./calc-sheet-workflows";
import type { CalcViewController } from "../controller/calc-view-controller";

const SID_SELECT_SCENARIO = 26391;
const SID_EDIT_SCENARIO = 26667;
const SID_DELETE_SCENARIO = 26666;

/** Active sheet target for the original scenario argument. */
interface Target {
  readonly controller: CalcViewController;
}

/** Registers the native name request and Navigator's original scenario state list. @returns Scenario slot. */
export function createCalcScenarioSlot(): SfxSlotDefinition<Target> {
  return {
    commandUrl: ".uno:SelectScenario",
    slotId: SID_SELECT_SCENARIO,
    label: "Select Scenario",
    getState:
      /** Projects original scenario name, comment and protection triples. @param target - Sheet workflow. @returns Original slot state. */ ({
        controller,
      }) => {
        const view = controller.viewData;
        const tab = view.CurrentTabForData();
        const doc = view.GetDocument();
        const sheet = doc.FetchTable(tab);
        if (!sheet) return { enabled: false };
        if (sheet.IsScenario()) return { enabled: true, value: [sheet.GetScenarioData().comment] };
        const value: string[] = [];
        for (const [, scenario] of ScenarioSheets(doc, tab)) {
          const { comment, flags } = scenario.GetScenarioData();
          value.push(
            text(scenario.GetName()),
            comment,
            sheet.IsProtected() && flags & ScScenarioFlags.Protected ? "1" : "0",
          );
        }
        return { enabled: true, value };
      },
    execute:
      /** Passes the native scenario name to the view and returns it as the original typed reply. @param target - Sheet workflow. @param request - Sfx slot request. @returns Whether applied. */ (
        { controller },
        request,
      ) => {
        const name = ReadCellStringArgument(request, SID_SELECT_SCENARIO, "Name");
        if (name === undefined || !controller.Commit()) return false;
        const result = controller.GetViewShell().UseScenario(name);
        request.SetReturnValue(new SfxStringItem(SID_SELECT_SCENARIO, name));
        request.Done();
        return result;
      },
  };
}

const SID_SCENARIOS = 26320;
const SID_NEW_TABLENAME = 26572;

/** Original modal request types for creating or extending a scenario. */
export type CalcScenarioDialog =
  | { readonly kind: "new-scenario"; readonly model: ScNewScenarioDlg }
  | { readonly kind: "extend-scenario" | "delete-scenario" };

/** Responses accepted by the scenario modal. */
export type CalcScenarioDialogResult = ScScenarioData | true;

/** Sheet owner using its existing native dialog channel. */
interface ScenarioManagerTarget extends Target {
  readonly dialogs: SfxDialogController<
    CalcGoToSheetRequest | CalcScenarioDialog,
    string | CalcScenarioDialogResult
  >;
}

/** Connects the native Scenario Manager entry point. @param canOpen - Sheet modal admission. @returns Original slot. */
export function createCalcScenarioManagerSlot(
  canOpen: () => boolean,
): SfxSlotDefinition<ScenarioManagerTarget> {
  return {
    commandUrl: ".uno:ScenarioManager",
    slotId: SID_SCENARIOS,
    label: "Scenarios",
    getState:
      /** Uses the original marked-cell admission. @param target - Active sheet workflow. @returns Slot state. */ ({
        controller,
      }) => {
        const marks = controller.viewData.GetMarkData();
        return { enabled: canOpen() && (marks.IsMarked() || marks.IsMultiMarked()) };
      },
    execute:
      /** Creates a scenario or extends the selection of an existing one. @param target - Active sheet workflow. @param request - Sfx slot request. @returns Whether the change was made. */ async (
        { controller, dialogs },
        request,
      ) => {
        if (!canOpen() || !controller.Commit()) return false;
        const view = controller.GetViewShell();
        const data = controller.viewData;
        const tab = data.CurrentTabForData();
        const doc = data.GetDocument();
        const marks = data.GetMarkData();
        marks.MarkToMulti();
        if (!marks.IsMultiMarked()) return false;
        if (doc.IsScenario(tab)) {
          if (!request.IsAPI()) {
            const response = await dialogs.Request({ kind: "extend-scenario" });
            if (
              response.kind !== "accepted" ||
              response.result !== true ||
              doc !== data.GetDocument()
            )
              return false;
          }
          const extended = view.ExtendScenario();
          if (extended) request.Done();
          return extended;
        }

        if (request.GetArgs().length) {
          const name = ReadCellStringArgument(request, SID_SCENARIOS, "Name") ?? "";
          const comment = ReadCellStringArgument(request, SID_NEW_TABLENAME, "Comment") ?? "";
          const created = view.MakeScenario({
            name,
            comment,
            color: COL_LIGHTGRAY,
            flags: ScScenarioFlags.NONE,
          });
          if (created) controller.SyncSheetView();
          if (!request.IsAPI()) request.Done();
          return created;
        }
        const response = await dialogs.Request({
          kind: "new-scenario",
          model: new ScNewScenarioDlg(doc, tab),
        });
        if (
          response.kind !== "accepted" ||
          typeof response.result !== "object" ||
          doc !== data.GetDocument()
        )
          return false;
        const selection = response.result;
        const created = view.MakeScenario(selection);
        if (created) {
          controller.SyncSheetView();
          request.AppendItem(new SfxStringItem(SID_SCENARIOS, selection.name));
          request.AppendItem(new SfxStringItem(SID_NEW_TABLENAME, selection.comment));
          request.Done();
        }
        return created;
      },
  };
}

/** Opens the original properties dialog with its saved scenario attributes. @param canOpen - Sheet modal admission. @returns Native Edit Scenario slot. */
export function createCalcEditScenarioSlot(
  canOpen: () => boolean,
): SfxSlotDefinition<ScenarioManagerTarget> {
  return {
    commandUrl: ".uno:EditScenario",
    slotId: SID_EDIT_SCENARIO,
    label: "Properties",
    /** Enables the document shell slot when it can open a modal. @returns Slot state. */
    getState: () => ({ enabled: canOpen() }),
    /** Resolves the original ScenarioName argument and commits metadata after confirmation. @param target - Document and dialog owners. @param request - Sfx request. @returns Whether the properties changed. */
    execute: async ({ controller, dialogs }, request) => {
      const name = ReadCellStringArgument(request, SID_EDIT_SCENARIO, "ScenarioName");
      if (name === undefined || !canOpen() || !controller.Commit()) return false;
      const shell = controller.shell;
      const doc = shell.GetDocument();
      const tab = findTable(doc, name);
      if (tab === undefined) return false;
      const table = doc.FetchTable(tab);
      if (!table?.IsScenario()) return false;
      const existing = { ...table.GetScenarioData(), name: text(table.GetName()) };
      let base = tab - 1;
      while (doc.IsScenario(base)) base--;
      const response = await dialogs.Request({
        kind: "new-scenario",
        model: new ScNewScenarioDlg(doc, base, undefined, existing),
      });
      if (
        response.kind !== "accepted" ||
        typeof response.result !== "object" ||
        doc !== shell.GetDocument() ||
        table !== doc.FetchTable(tab)
      )
        return false;
      if (!shell.ModifyScenario(tab, response.result)) return false;
      controller.SyncSheetView();
      request.Done();
      return true;
    },
  };
}

/** Resolves a document-scoped original scenario name argument. @param doc - Workbook. @param name - Sheet name. @returns Original tab if found. */
function findTable(doc: ScDocument, name: string): number | undefined {
  const nativeName = unicode(name);
  const tab: [number] = [0];
  try {
    return doc.GetTable(nativeName, tab) ? tab[0] : undefined;
  } finally {
    nativeName.dispose();
  }
}

/** Asks the original Navigator question before sending its typed request. @param target - View and dialog owner. @param dispatcher - Original command dispatcher. @param name - Selected scenario name. @returns Completion. */
export async function confirmCalcScenarioDeletion(
  { controller, dialogs }: ScenarioManagerTarget,
  dispatcher: SfxDispatcher,
  name: string,
): Promise<void> {
  const doc = controller.shell.GetDocument();
  const tab = findTable(doc, name);
  if (tab === undefined) return;
  const sheet = doc.FetchTable(tab);
  const response = await dialogs.Request({ kind: "delete-scenario" });
  if (
    response.kind === "accepted" &&
    response.result === true &&
    doc === controller.shell.GetDocument() &&
    sheet === doc.FetchTable(tab)
  )
    dispatcher.Execute(".uno:DeleteScenario", { ScenarioName: name });
}

/** Binds the original document-shell delete command. @param canOpen - Sheet interaction admission. @returns Native delete slot. */
export function createCalcDeleteScenarioSlot(canOpen: () => boolean): SfxSlotDefinition<Target> {
  return {
    commandUrl: ".uno:DeleteScenario",
    slotId: SID_DELETE_SCENARIO,
    label: "Delete",
    /** Exposes the command when the active workbook can accept actions. @returns Native slot state. */
    getState: () => ({ enabled: canOpen() }),
    /** Delegates the typed name directly to native sheet deletion. @param target - Active Calc view. @param request - Original slot request. @returns Whether deleted. */
    execute: ({ controller }, request) => {
      const name = ReadCellStringArgument(request, SID_DELETE_SCENARIO, "ScenarioName");
      if (name === undefined || !canOpen() || !controller.Commit()) return false;
      const data = controller.viewData;
      const tab = findTable(data.GetDocument(), name);
      if (tab === undefined) return false;
      const view = controller.GetViewShell();
      const displayed = data.CurrentTabForData();
      if (!view.DeleteTable(tab)) return false;
      view.SetTabNo(displayed);
      controller.SyncSheetView();
      request.Done();
      return true;
    },
  };
}

/** Supplies the native scenario slots sharing one modal admission rule. @param canOpen - Sheet interaction admission. @returns Original scenario commands. */
export function createCalcScenarioSlots(
  canOpen: () => boolean,
): SfxSlotDefinition<ScenarioManagerTarget>[] {
  return [
    createCalcScenarioSlot(),
    createCalcEditScenarioSlot(canOpen),
    createCalcScenarioManagerSlot(canOpen),
    createCalcDeleteScenarioSlot(canOpen),
  ];
}
