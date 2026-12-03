/** @fileoverview Source ScRedComDialog navigation and workbook comment application. */
import type { ScChangeAction } from "../../core/tool/chgtrack";
import {
  ChangeCommentFilter,
  LocalChangeTime,
  ScChangeViewSettings,
} from "../../core/tool/chgviset";
import type { ScDocShell } from "../docshell/docsh";
import type { ScTabViewShell } from "../view/tabvwsh4";
import { DescribeChange, IsActionShown } from "../view/viewutil.changes";

/** Contents of one native change comment prompt. */
export interface ScChangeCommentPage {
  readonly title: string;
  readonly author: string;
  readonly timestamp: string;
  readonly comment: string;
  readonly previous: boolean;
  readonly next: boolean;
}

/** Result returned by the native comment dialog controls. */
export interface ScChangeCommentResult {
  readonly action: "accept" | "previous" | "next";
  readonly comment: string;
}

/** Retains the selected original action and filters review navigation against the active workbook. */
export class ScRedComDialog {
  /** Associates the dialog with the current action and its view. @param shell - Document owner. @param view - View owner. @param action - Starting action. @returns Original comment dialog model. */
  constructor(
    private readonly shell: ScDocShell,
    private readonly view: ScTabViewShell,
    private action: ScChangeAction,
  ) {}

  /** Projects native title, author, timestamp, text and travel state. @returns Current page. */
  GetPage(): ScChangeCommentPage {
    const { action, shell } = this;
    return {
      title: DescribeChange(shell.GetDocument(), action),
      author: action.GetUser(),
      timestamp: LocalChangeTime(action.GetDateTimeUTC()),
      comment: action.GetComment(),
      previous: !!this.FindTravel("previous"),
      next: !!this.FindTravel("next"),
    };
  }

  /** Applies the current edit and selects the next requested action. @param result - Native dialog response. @returns Whether to display the selected action. */
  Apply(result: ScChangeCommentResult): boolean {
    const { action, shell, view } = this;
    const doc = shell.GetDocument();
    if (doc.GetChangeTrack()?.GetAction(action.GetActionNumber()) !== action) return false;
    if (result.comment !== action.GetComment()) shell.SetChangeComment(action, result.comment);
    if (result.action === "accept") return false;
    const next = this.FindTravel(result.action);
    if (!next) return true;
    this.action = next;
    const range = next.GetBigRange();
    if (range.IsValid(doc)) view.MarkRange(range.MakeRange(doc), true);
    return true;
  }

  /** Finds the adjacent native dialog root admitted by the current view criteria. @param direction - Travel direction. @returns Adjacent action. */
  private FindTravel(direction: "previous" | "next"): ScChangeAction | undefined {
    const doc = this.shell.GetDocument();
    const track = doc.GetChangeTrack();
    if (!track) return undefined;
    const settings = doc.GetChangeViewSettings() ?? new ScChangeViewSettings();
    const matchComment = ChangeCommentFilter(doc, settings.hasComment ? settings.comment : "");
    const method = direction === "previous" ? "GetPrev" : "GetNext";
    for (let action = this.action[method](); action; action = action[method]()) {
      if (
        action.IsDialogRoot() &&
        IsActionShown(action, doc, settings, track.GetLastSavedActionNumber(), matchComment)
      )
        return action;
    }
  }
}
