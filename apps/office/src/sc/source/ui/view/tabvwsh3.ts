/** @fileoverview Calc tab shell execution for native sheet protection and syntax view state. */
import { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { ScAddress } from "../../../inc/address";
import type { ScDocShell } from "../docshell/docsh";
import type { ScChangeAction } from "../../core/tool/chgtrack";
import { FID_CHG_COMMENT, FID_PROTECT_DOC, FID_PROTECT_TABLE } from "../../../sdi/tabvwsh";
import { ScTableProtectionDlg, type ScSheetProtectionResult } from "../miscdlgs/protectiondlg";
import type { ScTabViewShell } from "./tabvwsh4";

/** Executes the original FID_TOGGLESYNTAX request. @param view - Actual tab shell. @param request - Native request. @returns Nothing. */
export function ToggleSyntax(view: ScTabViewShell, request: SfxRequest): void {
  const data = view.GetViewData();
  const slot = request.GetSlot();
  const item = request.GetArgs().find(
    /** Locates the original explicit bool item by slot. @param candidate - Native argument. @returns Whether it matches. */
    (candidate) => candidate.Which() === slot,
  );
  const enabled = item instanceof SfxBoolItem ? item.GetValue() : !data.IsSyntaxMode();
  data.SetSyntaxMode(enabled);
  request.AppendItem(new SfxBoolItem(slot, enabled));
  request.Done();
}

/** Finds the action at the native cursor for slot state and execution. @param view - Active tab shell. @param shell - Document shell. @returns Selected change action. */
export function GetCursorChangeAction(
  view: ScTabViewShell,
  shell: ScDocShell,
): ScChangeAction | undefined {
  const data = view.GetViewData();
  return shell.GetChangeAction(
    new ScAddress(data.GetCurX(), data.GetCurY(), data.CurrentTabForData()),
  );
}

/** Executes the original comment slot with a typed item or the modal dialog. @param view - Active tab shell. @param shell - Document shell. @param request - Native request. @param executeDialog - Opens the original comment dialog. @returns Whether an action handled the request. */
export async function ExecChangeComment(
  view: ScTabViewShell,
  shell: ScDocShell,
  request: SfxRequest,
  executeDialog: (action: ScChangeAction) => Promise<void>,
): Promise<boolean> {
  const action = GetCursorChangeAction(view, shell);
  if (!action) return false;
  const argument = request.GetArgs().find(
    /** Matches the original Comment parameter. @param item - Native argument. @returns Whether it matches. */
    (item) => item.Which() === FID_CHG_COMMENT,
  );
  if (argument instanceof SfxStringItem) shell.SetChangeComment(action, argument.GetValue());
  else await executeDialog(action);
  request.Done();
  return true;
}

/** View-owned boundary for the native workbook password prompts. */
export interface ScProtectDocHost {
  RequestPassword(protect: boolean): Promise<string | undefined>;
  ShowIncorrectPassword(): Promise<void>;
  IsCurrent(): boolean;
}

/** Runs the original FID_PROTECT_DOC request. @param view - Actual tab shell. @param request - Source request. @param host - Modal and view host. @returns Whether workbook protection changed. */
export async function ExecProtectDoc(
  view: ScTabViewShell,
  request: SfxRequest,
  host: ScProtectDocHost,
): Promise<boolean> {
  const doc = view.GetViewData().GetDocument();
  const protection = doc.GetDocProtection();
  const wasProtected = doc.IsDocProtected();
  const argument = request.GetArgs().find(
    /** Finds the original Protect item. @param item - Request argument. @returns Whether the slot matches. */
    (item) => item.Which() === FID_PROTECT_DOC,
  );
  if (argument instanceof SfxBoolItem && argument.GetValue() === wasProtected) {
    request.Ignore();
    return false;
  }

  /** Preserves the request's original workbook and protection across awaits. @returns Whether current. */
  function isCurrent(): boolean {
    return host.IsCurrent() && doc.GetDocProtection() === protection;
  }

  const needsPrompt = !wasProtected || protection?.isProtectedWithPass();
  const password = needsPrompt ? await host.RequestPassword(!wasProtected) : "";
  if (password === undefined || !isCurrent()) return false;

  if (wasProtected) {
    const result = await view.UnprotectDoc(password, isCurrent);
    if (!result.changed && !result.wrongPassword) return false;
    if (result.wrongPassword) await host.ShowIncorrectPassword();
    request.AppendItem(new SfxBoolItem(FID_PROTECT_DOC, false));
    request.Done();
    return result.changed;
  }

  if (!(await view.ProtectDoc(password, isCurrent))) return false;
  request.AppendItem(new SfxBoolItem(FID_PROTECT_DOC, true));
  request.Done();
  return true;
}

/** View-owned boundary for native protection prompts and host input. */
export interface ScProtectTableHost {
  Configure(dialog: ScTableProtectionDlg): Promise<ScSheetProtectionResult | undefined>;
  RequestPassword(): Promise<string | undefined>;
  ShowIncorrectPassword(): Promise<void>;
  CommitInput(): boolean;
  IsCurrent(): boolean;
}

/** Runs the original FID_PROTECT_TABLE request against the current view. @param view - Actual tab shell. @param request - Source request. @param host - Modal and input host. @returns Whether any protection changed. */
export async function ExecProtectTable(
  view: ScTabViewShell,
  request: SfxRequest,
  host: ScProtectTableHost,
): Promise<boolean> {
  const data = view.GetViewData();
  const doc = data.GetDocument();
  const tab = data.GetTabNumber();
  const old = doc.GetTabProtection(tab);
  const wasProtected = old?.isProtected() ?? false;
  const args = request.GetArgs();
  const arg = args.find(
    /** Reads the native BoolItem Which ID. @param item - Request item. @returns Match. */
    (item) => item.Which() === FID_PROTECT_TABLE,
  );
  if (arg instanceof SfxBoolItem && arg.GetValue() === wasProtected) {
    request.Ignore();
    return false;
  }

  const origin = [...data.GetMarkData()].map(
    /** Captures active sheet identities across modal and digest awaits. @param index - Selected tab. @returns Sheet and its protection. */
    (index) => ({ index, sheet: doc.FetchTable(index), protection: doc.GetTabProtection(index) }),
  );
  /** Tests the original command target after a deferred response. @returns Whether the view and target are current. */
  function isCurrent(): boolean {
    const selected = [...data.GetMarkData()];
    return (
      host.IsCurrent() &&
      data.GetTabNumber() === tab &&
      origin.length === selected.length &&
      origin.every(
        /** Checks unchanged sheet ownership and current marks. @param entry - Original sheet. @param index - Selection index. @returns Match. */
        (entry, index) =>
          entry.index === selected[index] &&
          entry.sheet === doc.FetchTable(entry.index) &&
          entry.protection === doc.GetTabProtection(entry.index),
      )
    );
  }

  const promptPassword = old?.isProtectedWithPass() ?? false;
  const modal = !wasProtected || promptPassword;
  const recorded =
    args.length === 0 && modal
      ? new SfxRequest(request.GetSlot(), [], request.GetCallMode())
      : undefined;
  if (recorded) request.Ignore();

  if (wasProtected) {
    const password = promptPassword ? await host.RequestPassword() : "";
    if (!isCurrent()) return false;
    const result =
      password === undefined
        ? { changed: false, wrongPassword: false }
        : await view.Unprotect(tab, password, isCurrent);
    if (result.wrongPassword) await host.ShowIncorrectPassword();
    const completed = recorded ?? (args.length === 0 ? request : undefined);
    completed?.AppendItem(new SfxBoolItem(FID_PROTECT_TABLE, false));
    completed?.Done();
    return result.changed;
  }

  const dialog = new ScTableProtectionDlg(old);
  const result = await host.Configure(dialog);
  if (!result || !isCurrent() || !host.CommitInput()) return false;
  const protection = await dialog.WriteData(result);
  if (!isCurrent()) return false;
  const changed = view.ProtectSheet(protection);
  recorded?.AppendItem(new SfxBoolItem(FID_PROTECT_TABLE, true));
  recorded?.Done();
  return changed;
}
