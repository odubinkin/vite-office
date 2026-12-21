/** @fileoverview Browser projection of the native AutoFilter slots, popup and header question. */
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { ScAddress } from "../../inc/address";
import type { ScSplitPos } from "../../source/ui/inc/viewdata";
import { ScInputMode, ScQueryOp } from "../../inc/global";
import { QueryOperation } from "../../source/ui/operation/QueryOperation";
import { ScSpecialFilterDlg, type ScFilterOutput } from "../../source/ui/dbgui/sfiltdlg";
import { ScFilterDlg } from "../../source/ui/dbgui/filtdlg";
import { isQueryColorItem, type ScDBQueryColorItem } from "../../source/core/tool/queryparam";
import { ScDBData } from "../../source/core/tool/dbdata";
import { STR_DB_LOCAL_NONAME } from "../../inc/globalnames";
import { FormatNameReference } from "../../source/ui/namedlg/namedefdlg";
import { GetFilterColors } from "../../source/core/data/table5.filtercolors";
import { CanQuery } from "../../source/core/data/table3.query";
import { GetFilterEntries, type ScCheckListMember } from "../../source/ui/cctrl/checklistmenu";
import {
  AdoptFilterRange,
  ApplyColorFilter,
  ApplyFilterQuery,
  ApplyQueryParam,
  CanUseAutoFilter,
  ExecuteAutoFilter,
  FilterEntry,
  GetAutoFilterRange,
  GetAutoFilterState,
  HasAutoFilterButton,
  ToggleAutoFilter,
  type ScAutoFilterCommand,
} from "../../source/ui/view/dbfunc.autofilter";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Active header and native checklist state for the browser anchored popup. */
export interface CalcAutoFilterPopupRequest {
  readonly position: ScAddress;
  readonly pane: ScSplitPos;
  readonly entries: readonly ScCheckListMember[];
  readonly hasCriterion: boolean;
  readonly colors: readonly ScDBQueryColorItem[];
  readonly currentColor: ScDBQueryColorItem | undefined;
}

/** Native checklist response and context commands. */
export type CalcAutoFilterResult =
  | { readonly kind: "values"; readonly selected: ReadonlySet<string> }
  | { readonly kind: "clear" | "standard" }
  | { readonly kind: "empty" | "nonempty" | "top" | "bottom" }
  | { readonly kind: "color"; readonly color: ScDBQueryColorItem };

/** Owns browser modal and native AutoFilter operations for a view session. */
export class CalcAutoFilterWorkflow {
  readonly standard = new SfxDialogController<ScFilterDlg | ScSpecialFilterDlg, ScFilterOutput>();
  readonly dialogs = new SfxDialogController<"header", boolean>();
  readonly popups = new SfxDialogController<CalcAutoFilterPopupRequest, CalcAutoFilterResult>();
  private closed = false;

  /** Borrows the native view and sheet modal guard. @param controller - Active Calc view. @param canOpen - Shared modal admission. @returns AutoFilter workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Reads the grid arrow state from all in-place criteria for the header field. @param position - Header address. @returns Whether this column participates in the active filter. */
  HasFilterCriterion(position: ScAddress): boolean {
    const database = this.controller.shell.GetDocument().GetDBCollection().GetDBAtCursor(position);
    return database?.HasInPlaceQueryForField(position.Col()) ?? false;
  }

  /** Queries one original AutoFilter command. @param command - Native action. @returns Slot state. */
  GetState(command: ScAutoFilterCommand): { enabled: boolean; checked?: boolean } {
    return this.CanUseCells()
      ? GetAutoFilterState(this.controller.GetViewShell(), command)
      : { enabled: false };
  }

  /** Runs a native command, applying header choice only to its originating view. @param command - Original slot action. @returns Whether the operation ran. */
  async Execute(command: ScAutoFilterCommand): Promise<boolean> {
    if (!this.GetState(command).enabled) return false;
    const popup = this.popups.GetSnapshot();
    if (popup) this.popups.Cancel(popup.id);
    const { controller } = this;
    const view = controller.GetViewShell();
    const shell = controller.shell;
    if (command !== "toggle") {
      const changed = ExecuteAutoFilter(view, shell, command);
      if (changed) controller.SyncSheetView();
      return changed;
    }

    const range = GetAutoFilterRange(view);
    if (!range) return false;
    const doc = shell.GetDocument();
    const { aStart, aEnd } = range.area;
    let header = range.header;
    if (
      !range.buttons &&
      !header &&
      !doc.IsBlockEmpty(aStart.Col(), aStart.Row(), aEnd.Col(), aEnd.Row(), aStart.Tab())
    ) {
      const revision = controller.GetCommandStateRevision();
      const reply = await this.dialogs.Request("header");
      if (
        this.closed ||
        controller.GetCommandStateRevision() !== revision ||
        doc !== shell.GetDocument() ||
        view !== controller.GetViewShell()
      )
        return false;
      header = reply.kind === "accepted" && reply.result;
    }
    const changed = ToggleAutoFilter(shell, range, header);
    if (changed) controller.SyncSheetView();
    return changed;
  }

  /** Reads the Standard or Advanced Filter slot state independently of the toolbar check. @param advanced - Native child kind. @returns Native command state. */
  GetStandardState(advanced = false): { enabled: boolean } {
    const active = this.standard.GetSnapshot();
    return {
      enabled: active
        ? active.request instanceof ScSpecialFilterDlg === advanced
        : this.GetState("toggle").enabled,
    };
  }

  /** Opens the original Standard Filter editor. @param position - Optional AutoFilter header origin. @returns Whether handled. */
  OpenStandard(position?: ScAddress): Promise<boolean> {
    return this.OpenFilter(false, position);
  }

  /** Opens the original Advanced Filter editor. @returns Whether handled. */
  OpenAdvanced(): Promise<boolean> {
    return this.OpenFilter(true);
  }

  /** Opens the selected modeless filter and applies the original output item. @param advanced - Native criteria range mode. @param position - Optional AutoFilter header origin. @returns Whether handled. */
  private async OpenFilter(advanced: boolean, position?: ScAddress): Promise<boolean> {
    const active = this.standard.GetSnapshot();
    if (active) return this.GetStandardState(advanced).enabled && this.standard.Cancel(active.id);
    if (position ? !this.CanUseCells() : !this.GetStandardState(advanced).enabled) return false;
    const { controller } = this;
    const view = controller.GetViewShell();
    const data = view.GetViewData();
    const doc = controller.shell.GetDocument();
    if (position) {
      const owner = doc.GetDBCollection().GetDBAtCursor(position);
      if (!owner) return false;
      view.MarkRange(owner.GetArea(), false);
      view.SetCursor(position.Col(), position.Row());
    }
    const selected = GetAutoFilterRange(view);
    if (!selected) return false;
    const initial =
      selected.database?.Clone() ??
      new ScDBData(STR_DB_LOCAL_NONAME, selected.area, true, selected.header);
    initial.SetArea(selected.area);
    initial.ExtendDataArea(doc);
    const range = { ...selected, area: initial.GetArea() };
    const query = initial.GetQueryParam();
    const column = data.GetCurX();
    view.MarkRange(range.area, false);
    controller.SyncSheetView();
    const areaLabel =
      initial.GetName() === STR_DB_LOCAL_NONAME
        ? ""
        : `${FormatNameReference(doc, range.area)} (${initial.GetName()})`;
    const response = await this.standard.Request(
      advanced
        ? new ScSpecialFilterDlg(doc, query, areaLabel, initial.GetAdvancedQuerySource())
        : new ScFilterDlg(doc, query, column, areaLabel),
    );
    if (
      response.kind !== "accepted" ||
      this.closed ||
      doc !== controller.shell.GetDocument() ||
      controller.GetViewShell() !== view ||
      !doc.FetchTable(query.nTab) ||
      !CanUseAutoFilter(doc, query.nTab) ||
      !CanQuery(response.result.query)
    )
      return true;
    if (data.CurrentTabForData() !== query.nTab) view.SetTabNo(query.nTab);
    const { query: outputQuery, criteria } = response.result;
    const copy = outputQuery.bInplace
      ? undefined
      : new QueryOperation(controller.shell, outputQuery, criteria);
    if (copy && !copy.CanCopy()) return false;
    const database = AdoptFilterRange(doc, range, query.bHasHeader, true);
    if (copy) {
      const output = copy.Run(database);
      view.MarkRange(output, false);
      view.SetCursor(output.aStart.Col(), output.aStart.Row());
    } else if (!ApplyQueryParam(controller.shell, database, outputQuery, criteria)) return false;
    controller.SyncSheetView();
    return true;
  }

  /** Opens the source column checklist and applies its accepted criteria. @param position - Filter header position. @param pane - Pane hosting the original filter button. @returns Whether filtering was applied. */
  async OpenPopup(
    position: ScAddress,
    pane = this.controller.viewData.GetActivePart(),
  ): Promise<boolean> {
    const { controller } = this;
    const doc = controller.shell.GetDocument();
    if (
      !this.CanUseCells() ||
      !CanUseAutoFilter(doc, position.Tab()) ||
      !HasAutoFilterButton(doc, position)
    )
      return false;
    const database = doc.GetDBCollection().GetDBAtCursor(position);
    if (!database) return false;
    const query = database.GetQueryParam();
    if (!CanQuery(query)) return false;
    const active = this.popups.GetSnapshot();
    if (active) this.popups.Cancel(active.id);
    const column = position.Col();
    const entries = GetFilterEntries(doc, query, column);
    const criterion = query.entries.find(
      /** Reads the original first field condition. @param entry - Database criterion. @returns Match. */ (
        entry,
      ) => entry.nField === column,
    );
    const hasCriterion = criterion !== undefined;
    const item = criterion?.items[0];
    const first = new ScAddress(column, query.nRow1 + Number(query.bHasHeader), query.nTab);
    const colors = GetFilterColors(doc, first, query.nRow2 - Number(query.bHasTotals));
    const currentColor = item && isQueryColorItem(item) ? item : undefined;
    const response = await this.popups.Request({
      position,
      pane,
      entries,
      hasCriterion,
      colors,
      currentColor,
    });
    if (
      response.kind !== "accepted" ||
      this.closed ||
      controller.shell.GetDocument() !== doc ||
      controller.viewData.GetTabNumber() !== position.Tab() ||
      doc.GetDBCollection().GetDBAtCursor(position) !== database
    )
      return false;
    const { result } = response;
    if (result.kind === "standard") return this.OpenStandard(position);
    if (result.kind === "color") {
      const changed = ApplyColorFilter(controller.shell, database, column, result.color);
      if (changed) controller.SyncSheetView();
      return changed;
    }
    let entry;
    if (result.kind === "top" || result.kind === "bottom")
      entry = {
        ...FilterEntry(column, [{ type: "string", value: "10" }]),
        eOp: result.kind === "top" ? ScQueryOp.SC_TOPVAL : ScQueryOp.SC_BOTVAL,
      };
    if (result.kind === "empty" || result.kind === "nonempty")
      entry = FilterEntry(column, [], result.kind === "empty");
    if (result.kind === "values") {
      const selected = entries.filter(
        /** Chooses checked list members. @param member - Native list value. @returns Whether selected. */ (
          member,
        ) => result.selected.has(member.id),
      );
      if (selected.length < entries.length) {
        entry = FilterEntry(
          column,
          selected.map(
            /** Restores native numeric or text filter items. @param member - Checked value. @returns Query item. */ (
              member,
            ) =>
              member.value.date
                ? { type: "date", value: member.value.text }
                : member.value.value === undefined
                  ? { type: "string", value: member.value.text }
                  : { type: "number", value: member.value.value, lexical: member.value.text },
          ),
        );
      } else if (!hasCriterion) return false;
    }
    const changed = ApplyFilterQuery(controller.shell, database, column, entry);
    if (changed) controller.SyncSheetView();
    return changed;
  }

  /** Checks input and the shared dialog before dispatching a worksheet operation. @returns Whether requested input is available. */
  private CanUseCells(): boolean {
    return !this.closed && this.canOpen() && this.controller.mode === ScInputMode.SC_INPUT_NONE;
  }

  /** Releases the view's popup and question on session close. @returns Nothing. */
  Close(): void {
    this.closed = true;
    const standard = this.standard.GetSnapshot();
    if (standard) this.standard.Cancel(standard.id);
    const popup = this.popups.GetSnapshot();
    if (popup) this.popups.Cancel(popup.id);
    const dialog = this.dialogs.GetSnapshot();
    if (dialog) this.dialogs.Cancel(dialog.id);
  }
}

/** Widget adapter's native AutoFilter command target. */
type Target = { readonly autoFilter: CalcAutoFilterWorkflow };

/** Original AutoFilter command identities in the Calc cell shell. @returns Sfx definitions. */
export function createCalcAutoFilterSlots(): SfxSlotDefinition<Target>[] {
  const slots = [
    [".uno:DataFilterAutoFilter", 26333, "toggle"],
    [".uno:DataFilterHideAutoFilter", 26349, "hide"],
    [".uno:DataFilterRemoveFilter", 26334, "remove"],
    [".uno:ClearAutoFilter", 26689, "clear"],
  ] as const;
  const commands: SfxSlotDefinition<Target>[] = slots.map(
    /** Binds a pinned slot and original menu shortcuts. @param slot - Slot definition. @returns Native command binding. */ ([
      commandUrl,
      slotId,
      action,
    ]) => {
      const resource = getCalcCommandResource(commandUrl);
      return {
        commandUrl,
        slotId,
        label: resource.label,
        shortcuts: resource.shortcuts.map(normalizeCommandShortcut),
        getState:
          /** Reads original command admission. @param target - Active Calc shell. @returns Native state. */ (
            target,
          ) => target.autoFilter.GetState(action),
        execute:
          /** Executes the selected AutoFilter action. @param target - Active Calc shell. @returns Completion. */ (
            target,
          ) => target.autoFilter.Execute(action),
      };
    },
  );
  commands.push({
    commandUrl: ".uno:DataFilterStandardFilter",
    slotId: 26331,
    label: getCalcCommandResource(".uno:DataFilterStandardFilter").label,
    getState:
      /** Reads the child-window slot state. @param target - Active sheet shell. @returns Availability. */ (
        target,
      ) => target.autoFilter.GetStandardState(),
    execute:
      /** Opens or closes the modeless Standard Filter window. @param target - Active sheet shell. @returns Completion. */ (
        target,
      ) => target.autoFilter.OpenStandard(),
  });
  commands.push({
    commandUrl: ".uno:DataFilterSpecialFilter",
    slotId: 26332,
    label: getCalcCommandResource(".uno:DataFilterSpecialFilter").label,
    getState:
      /** Reads the state of the native Advanced Filter child. @param target - Active sheet shell. @returns Availability. */ (
        target,
      ) => target.autoFilter.GetStandardState(true),
    execute:
      /** Opens or closes the Advanced Filter child. @param target - Active sheet shell. @returns Completion. */ (
        target,
      ) => target.autoFilter.OpenAdvanced(),
  });
  return commands;
}
