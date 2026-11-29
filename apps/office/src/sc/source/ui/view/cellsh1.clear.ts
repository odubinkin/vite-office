/** @fileoverview ScCellShell ExecuteEdit dispatch for both native Clear Contents commands. */
import { SfxRequest } from "../../../../sfx2/source/control/request";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { InsertDeleteFlags as F } from "../../../inc/global";
import { ScEditableTester } from "../docshell/editable";
import { ScDeleteContentsDlg, type ScDeleteContentsSelection } from "../miscdlgs/delcodlg";
import { ReadCellStringArgument } from "./cellsh1";
import type { ScViewFunc } from "./viewfunc";

export const SID_DELETE = 5713;
export const SID_DELETE_CONTENTS = 26553;

const flagCodes = [
  ["S", F.STRING],
  ["V", F.VALUE],
  ["D", F.DATETIME],
  ["F", F.FORMULA],
  ["N", F.NOTE],
  ["T", F.ATTRIB],
  ["O", F.OBJECTS],
] as const;

/** Decodes the original case-insensitive macro flags, including ALL precedence. @param value - Typed Flags input. @returns Native deletion mask. */
export function FlagsFromString(value: string): F {
  const flags = value.replace(
    /[a-z]/g,
    /** Uppercases original ASCII macro syntax. @param letter - Lowercase flag. @returns Uppercase flag. */ (
      letter,
    ) => letter.toUpperCase(),
  );
  if (flags.includes("A")) return F.ALL;
  let result = F.NONE;
  for (const [code, flag] of flagCodes) if (flags.includes(code)) result |= flag;
  return result;
}

/** Tests the actual marked selection or a cursor block on the selected sheets. @param view - Active view shell. @returns Native editable result. */
export function TestClearContents(view: ScViewFunc): ScEditableTester {
  const data = view.GetViewData();
  const marks = data.GetMarkData();
  const doc = data.GetDocument();
  if (marks.IsMarked() || marks.IsMultiMarked())
    return ScEditableTester.CreateAndTestSelection(doc, marks);
  const col = data.GetCurX();
  const row = data.GetCurY();
  return ScEditableTester.CreateAndTestSelectedBlock(doc, col, row, col, row, marks);
}

/** Asks the host to run the native dialog. */
export type RunDeleteContentsDlg = (
  dialog: ScDeleteContentsDlg,
) => Promise<ScDeleteContentsSelection | undefined>;

/** Executes the direct shortcut, typed argument or async dialog at the original shell boundary. @param view - Current native cell view. @param request - Original slot request. @param confirm - Host dialog callback. @returns Whether deletion was admitted. */
export async function ExecuteDeleteContents(
  view: ScViewFunc,
  request: SfxRequest,
  confirm: RunDeleteContentsDlg,
): Promise<boolean> {
  if (request.GetSlot() === SID_DELETE_CONTENTS) {
    const changed = view.DeleteContents(F.CONTENTS);
    request.Done();
    return changed;
  }

  const tester = TestClearContents(view);
  if (!tester.IsEditable()) {
    view.ErrorMessage(tester.GetMessageId());
    return false;
  }
  const args = request.GetArgs();
  let target = request;
  let flags: F;
  if (args.length)
    flags = FlagsFromString(ReadCellStringArgument(request, SID_DELETE, "Flags") ?? "A");
  else {
    const data = view.GetViewData();
    const dialog = new ScDeleteContentsDlg(
      data.GetDocument().IsTabProtected(data.CurrentTabForData()),
    );
    target = new SfxRequest(request.GetSlot(), args, request.GetCallMode());
    target.SetModifier(request.GetModifier());
    request.Ignore();
    const selection = await confirm(dialog);
    if (!selection) return false;
    flags = dialog.GetDelContentsCmdBits(selection);
  }
  if (!flags) return false;
  const changed = view.DeleteContents(flags);
  if (!target.IsAPI()) {
    const recorded =
      flags === F.ALL
        ? "A"
        : flagCodes
            .filter(
              /** Records each active native flag. @param pair - Flag entry. @returns Whether present. */ ([
                ,
                flag,
              ]) => Boolean(flags & flag),
            )
            .map(
              /** Emits a flag's native code. @param pair - Flag entry. @returns Code. */ ([
                code,
              ]) => code,
            )
            .join("");
    target.AppendItem(new SfxStringItem(SID_DELETE, recorded));
    target.Done();
  }
  return changed;
}
