/** @fileoverview Native tracked-change comment command and note travel from textfld.cxx. */
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { SwCursor } from "../../core/crsr/swcrsr";
import { GetRedlineAuthor, type SwRangeRedline } from "../../core/doc/docredln";
import { GotoRedline } from "../../core/doc/DocumentRedlineManager-navigation";
import type {
  WriterDialogController,
  WriterRedlineCommentState,
} from "../dialog/writer-dialog-controller";
import { GetCurrRedline, MoveRedline } from "../wrtsh/move-redline";
import type { SwWrtShell } from "../wrtsh/wrtsh1";

/** Opens the selected redline's comment and saves each accepted text, including edits accepted by travel. @param shell - Original Writer text shell. @param dialogs - Shared native request owner. @param trackingId - Optional direct change ID. @returns Whether the dialog was accepted. */
export async function EditRedlineComment(
  shell: SwWrtShell,
  dialogs: WriterDialogController,
  trackingId?: number,
): Promise<boolean> {
  if (dialogs.GetSnapshot() || shell.IsTableMode()) return false;
  const document = shell.GetDoc();
  const manager = document.GetIDocumentRedlineAccess();
  const requested =
    trackingId === undefined
      ? undefined
      : manager
          .GetRedlineTable()
          .entries()
          .find(
            /** Tries the direct native slot argument before reading the active cursor. @param range - Original redline. @returns Whether the ID matches. */
            (range) => range.GetId() === trackingId,
          );
  const initial = requested ?? GetCurrRedline(shell);
  if (!initial) return false;
  let current: SwRangeRedline = initial;
  const working = new SwCursor(current.Start());
  try {
    const selected = manager.SelNextRedline(working);
    if (selected !== initial && !GotoRedline(working, current)) return false;
    shell.SetPaM(working.Start(), working.HasMark() ? working.End() : undefined);
  } finally {
    working.Dispose();
  }

  /** Projects the current note and native travel admission. @param direction - Direction just travelled, if any. @returns Input state for the shared comment dialog. */
  function state(direction?: boolean): WriterRedlineCommentState {
    const data = current.GetRedlineData();
    const previous = MoveRedline(shell, false, undefined, true);
    const next = MoveRedline(shell, true, undefined, true);
    return {
      type: data.GetType(),
      author: GetRedlineAuthor(data.GetAuthor()),
      stamp: data.GetTimeStamp().GetUNODateTime(),
      text: data.GetComment().replace(/\r\n?/gu, "\n"),
      previous: direction === true || previous !== undefined,
      next: direction === false || next !== undefined,
    };
  }

  /** Writes through the original selected redline range, provided its document is still attached. @param text - Dialog comment. @returns Whether it applied. */
  function save(text: string): boolean {
    if (shell.GetDoc() !== document || !manager.GetRedlineTable().entries().includes(current))
      return false;
    return manager.SetRedlineComment(shell.GetCursor(false), text);
  }

  try {
    const text = await dialogs.RequestRedlineComment(
      state(),
      /** Saves the preceding buffer before changing the actual shell selection. @param text - Editing buffer. @param forward - Travel direction. @returns New native state if travel succeeded. */
      (text, forward) => {
        if (!save(text)) return undefined;
        const change = MoveRedline(shell, forward);
        if (!change) return undefined;
        const cursor = shell.GetCursor(false);
        shell.SetPaM(cursor.Start(), cursor.HasMark() ? cursor.End() : undefined);
        current = GetCurrRedline(shell) ?? change;
        return state(forward);
      },
    );
    return text !== undefined && save(text);
  } finally {
    if (shell.GetDoc() === document) shell.ClearMark();
  }
}

/** Source redline-kind strings appended to the comment dialog title in textfld.cxx. @param type - Leading change type. @returns Native English title. */
export function GetRedlineCommentTitle(type: RedlineType): string {
  switch (type) {
    case RedlineType.Insert:
      return "Comment: Insertion";
    case RedlineType.Delete:
      return "Comment: Deletion";
    case RedlineType.Format:
    case RedlineType.ParagraphFormat:
      return "Comment: Formats";
    case RedlineType.Table:
      return "Comment: Table Changes";
    case RedlineType.FmtColl:
      return "Comment: Applied Paragraph Styles";
    default:
      return "Comment";
  }
}
