/** @fileoverview Calc tab-view rename commands and original string dialog procedure. */
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxUnoAnyItem } from "../../../sfx2/source/view/frame";
import { SfxUInt16Item } from "../../../svl/source/items/intitem";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { ReadCellStringArgument } from "../../source/ui/view/cellsh1";
import type { CalcSheetWorkflows } from "./calc-sheet-workflows";

const FID_TAB_MENU_RENAME = 26358;
const FID_TAB_RENAME = 26359;
const FN_PARAM_1 = 21160;

/** Original string input content and optional retry warning. */
export interface CalcRenameSheetDialog {
  readonly kind: "rename-sheet";
  readonly name: string;
  readonly invalid?: boolean;
}

/** Checks the source menu slot rules against the active sheet and selected group. @param target - Active worksheet. @returns Whether rename can execute. */
function canRename({ controller }: CalcSheetWorkflows): boolean {
  const view = controller.viewData;
  const doc = view.GetDocument();
  return (
    !doc.IsDocProtected() &&
    !doc.IsTabProtected(view.GetTabNumber()) &&
    view.GetMarkData().GetSelectCount() <= 1
  );
}

/** Parses the original optional one-based macro index. Zero targets the first sheet. @param request - Source request. @param current - Active tab. @returns Target index or undefined for a malformed argument. */
function resolveTab(request: SfxRequest, current: number): number | undefined {
  for (const item of request.GetArgs()) {
    if (item instanceof SfxUInt16Item && item.Which() === FN_PARAM_1)
      return Math.max(0, item.GetValue() - 1);
    if (!(item instanceof SfxUnoAnyItem)) continue;
    const payload = item.GetValue();
    if (!payload || typeof payload !== "object" || !("Index" in payload)) continue;
    const index = payload.Index;
    if (typeof index !== "number" || !Number.isInteger(index) || index < 0 || index > 65535)
      return undefined;
    return Math.max(0, index - 1);
  }
  return current;
}

/** Registers the menu rename and the name property on the original tab-view frame. @param canOpen - Existing worksheet modal admission. @returns Both native commands. */
export function createCalcRenameSheetSlots(
  canOpen: () => boolean,
): SfxSlotDefinition<CalcSheetWorkflows>[] {
  /** Executes typed rename or stages a native string request and warning. @param target - Active sheet workflow. @param request - Original command. @returns Whether renamed. */
  async function execute(target: CalcSheetWorkflows, request: SfxRequest): Promise<boolean> {
    const { controller, dialogs } = target;
    if (!canOpen() || !canRename(target) || !controller.Commit()) return false;
    const data = controller.viewData;
    const doc = data.GetDocument();
    const current = data.GetTabNumber();
    const view = controller.GetViewShell();
    if (request.GetArgs().length) {
      const name =
        ReadCellStringArgument(request, FID_TAB_RENAME, "Name") ??
        ReadCellStringArgument(request, FID_TAB_MENU_RENAME, "Name");
      const tab = resolveTab(request, current);
      if (name === undefined || tab === undefined || !view.RenameTable(name, tab, request.IsAPI()))
        return false;
      controller.SyncSheetView();
      request.Done();
      return true;
    }

    const table = doc.FetchTable(current);
    if (!table) return false;
    let name = text(table.GetName());
    let invalid = false;
    for (;;) {
      const response = await dialogs.Request({ kind: "rename-sheet", name, invalid });
      if (response.kind !== "accepted" || typeof response.result !== "string") return false;
      if (
        doc !== data.GetDocument() ||
        table !== doc.FetchTable(current) ||
        current !== data.GetTabNumber() ||
        !canRename(target)
      )
        return false;
      name = response.result;
      if (view.RenameTable(name, current)) {
        controller.SyncSheetView();
        request.AppendItem(new SfxStringItem(FID_TAB_RENAME, name));
        request.Done();
        return true;
      }
      invalid = true;
    }
  }

  return [
    {
      slotId: FID_TAB_MENU_RENAME,
      commandUrl: ".uno:RenameTable",
      label: "Rename Sheet",
      /** Reports the actual menu admission. @param target - Active sheet view. @returns Enabled state. */
      getState: (target) => ({ enabled: canOpen() && canRename(target) }),
      execute,
    },
    {
      slotId: FID_TAB_RENAME,
      commandUrl: ".uno:Name",
      label: "Name",
      /** Exposes the active tab's name as the native property state. @param target - Active sheet view. @returns Property state. */
      getState: ({ controller }) => {
        const view = controller.viewData;
        const sheet = view.GetDocument().FetchTable(view.GetTabNumber());
        return { enabled: !!sheet, value: sheet ? text(sheet.GetName()) : undefined };
      },
      execute,
    },
  ];
}
