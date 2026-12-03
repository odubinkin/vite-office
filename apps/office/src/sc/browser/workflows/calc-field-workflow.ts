/** @fileoverview Calc CellShell clock commands and EditShell field insertion slots. */
import {
  SvxDateField,
  SvxFileField,
  SvxTableField,
  type SvxFieldData,
} from "../../../editeng/inc/flditem";
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SvNumFormatType as T } from "../../../svl/inc/zforlist";
import {
  CanInsertCurrentTime,
  FormatCurrentTime,
  InsertCurrentTime,
  type ScCurrentTimeFormat,
} from "../../source/ui/view/viewfun6.datetime";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { GetEditSelection, SetEditedInput } from "../controller/calc-cell-input";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Native worksheet clock slot URLs and Calc resource identities. */
const clockSlots = [
  [".uno:InsertCurrentDate", 25016, T.DATE],
  [".uno:InsertCurrentTime", 25017, T.TIME],
] as const;

/** Native EditShell field slot URLs and Calc resource identities. */
const fieldSlots = [
  [".uno:InsertFieldSheet", 26668, "sheet"],
  [".uno:InsertFieldDocTitle", 26669, "title"],
  [".uno:InsertFieldDateVariable", 26670, "date"],
] as const;

/** Native dynamic field kinds available during cell editing. */
type FieldKind = (typeof fieldSlots)[number][2];

/** Active field workflow binding on the view-owned Calc shell. */
interface CalcFieldCommandTarget {
  readonly textCommands: { readonly fields: CalcFieldWorkflow };
}

/** Registers the source CellShell clock and EditShell dynamic fields on their existing resources. @returns Calc slots. */
export function createCalcFieldSlots(): SfxSlotDefinition<CalcFieldCommandTarget>[] {
  return [
    ...clockSlots.map<SfxSlotDefinition<CalcFieldCommandTarget>>(
      /** Maps the clock resource and accelerator to the view clock path. @param slot - Native command, resource ID and format. @returns Slot binding. */
      ([commandUrl, slotId, format]) => {
        const resource = getCalcCommandResource(commandUrl);
        return {
          commandUrl,
          slotId,
          label: resource.label,
          shortcuts: resource.shortcuts.map(normalizeCommandShortcut),
          /** Admits native text input or an editable cursor cell. @param target - Active Calc view. @returns Bindings state. */
          getState: (target) => ({ enabled: target.textCommands.fields.CanInsertClock() }),
          /** Inserts the source localized clock text or value. @param target - Active Calc view. @returns Success. */
          execute: (target) => target.textCommands.fields.InsertClock(format, resource.label),
        };
      },
    ),
    ...fieldSlots.map<SfxSlotDefinition<CalcFieldCommandTarget>>(
      /** Maps a native dynamic text field slot. @param slot - Native command, slot and field kind. @returns Slot binding. */
      ([commandUrl, slotId, kind]) => ({
        commandUrl,
        slotId,
        label: getCalcCommandResource(commandUrl).label,
        /** Fields are offered only during original edit mode. @param target - Active Calc view. @returns Bindings state. */
        getState: (target) => ({ enabled: target.textCommands.fields.CanInsertField() }),
        /** Inserts the original EditEngine field item. @param target - Active Calc view. @returns Success. */
        execute: (target) => target.textCommands.fields.InsertField(kind),
      }),
    ),
  ];
}

/** Adapts Calc's active input and worksheet state to the original field commands. */
export class CalcFieldWorkflow {
  /** Connects the active view and its existing modal admission. @param view - Calc controller. @param canOpen - Sheet modal admission. @returns Workflow. */
  constructor(
    private readonly view: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Tests original cell-shell state and active edit admission. @returns Whether a clock command is available. */
  CanInsertClock(): boolean {
    return (
      this.IsInputAvailable() &&
      (this.view.inputHandler.IsInputMode() || CanInsertCurrentTime(this.view.viewData))
    );
  }

  /** Tests original edit-shell state. @returns Whether an inline field can be inserted. */
  CanInsertField(): boolean {
    return this.IsInputAvailable() && this.view.inputHandler.IsInputMode();
  }

  /** Tests whether the active Calc input is available to commands. @returns Whether input can be changed. */
  private IsInputAvailable(): boolean {
    return this.canOpen() && !this.view.inputHandler.validityAlerts.GetSnapshot();
  }

  /** Runs the native cell-sheet or EditView clock branch. @param format - Current date or time. @param undoLabel - Source undo caption. @returns Success. */
  InsertClock(format: ScCurrentTimeFormat, undoLabel: string): boolean {
    if (!this.CanInsertClock()) return false;
    const edit = GetEditSelection.call(this.view);
    if (!edit) {
      const inserted = InsertCurrentTime.call(
        this.view.GetViewShell(),
        this.view.shell,
        format,
        undoLabel,
      );
      if (inserted) this.view.SyncSheetView();
      return inserted;
    }
    const stamp = FormatCurrentTime(edit.doc, edit.position, format);
    const [draft, cursor] = edit.input
      .EnsureEditEngine(edit.doc, edit.position, edit.draft)
      .PasteText(...edit.selection, stamp);
    SetEditedInput.call(this.view, draft, [cursor, cursor]);
    return true;
  }

  /** Inserts a single native field and collapses the EditView selection after it. @param kind - Original field type. @returns Success. */
  InsertField(kind: FieldKind): boolean {
    const edit = GetEditSelection.call(this.view);
    if (!edit || !this.CanInsertField()) return false;
    let field: SvxFieldData;
    switch (kind) {
      case "sheet":
        field = new SvxTableField(this.view.viewData.CurrentTabForData());
        break;
      case "title":
        field = new SvxFileField();
        break;
      case "date":
        field = new SvxDateField();
        break;
    }
    const [draft, [, cursor]] = edit.input
      .EnsureEditEngine(edit.doc, edit.position, edit.draft)
      .InsertField(...edit.selection, field);
    SetEditedInput.call(this.view, draft, [cursor, cursor]);
    return true;
  }
}
