/** @fileoverview Browser caret/draft binding for original input reference contracts;no cell data or formula evaluator is retained here. */
import { ScCompiler } from "../../source/core/tool/compiler";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { CalcViewController } from "./calc-view-controller";
import { ESelection } from "../../../editeng/inc/ESelection";
import { ScRange, ScAddress } from "../../inc/address";
import type { ScFollowMode } from "../../source/ui/view/tabview.page";
import { GetAreaMoveEndPosition } from "../../source/ui/view/tabview.cursor";
import { ScRefType } from "../../source/ui/inc/viewdata";
/** Borrows the controller's sole draft and native UTF16 selection for the active browser edit view. @param this - Actual controller. @returns Nothing. */
export function BindReferenceInput(this: CalcViewController): void {
  if (this.scModule.GetAppOptions().GetAutoComplete())
    this.inputHandler.GetColData(this.shell.GetDocument(), this.Position());
  this.inputHandler.SetRangeFinderContext(
    this.shell.GetTitle(),
    this.scModule.GetInputOptions().GetRangeFinder(),
  );
  this.inputHandler.BindReferenceInput(
    {
      /** Reads the sole actual editor draft. @returns Draft. */ GetText: () => this.inputText,
      /** Copies native selection endpoints. @returns Selection. */ GetSelection: () =>
        new ESelection(0, this.inputSelection[0], 0, this.inputSelection[1]),
      /** Retains actual UTF16 selection without creating another editor model. @param selection - Native selection. @returns Nothing. */ SetSelection:
        (selection) => {
          this.inputSelection = [selection.start.nIndex, selection.end.nIndex];
        },
      /** Performs actual controlled input replacement. @param text - Inserted UTF16 text. @param select - Select inserted reference. @returns Nothing. */ InsertText:
        (text, select) => {
          const selection = new ESelection(0, this.inputSelection[0], 0, this.inputSelection[1]);
          selection.Adjust();
          const start = selection.start.nIndex,
            end = selection.end.nIndex;
          const next = this.inputText.slice(0, start) + text + this.inputText.slice(end);
          this.inputHandler.GetEditEngine()?.ReplaceText(this.inputText, next, start + text.length);
          this.inputText = next;
          this.inputSelection = [select ? start : start + text.length, start + text.length];
        },
    },
    this.Position(),
    this["viewShell"],
  );
}
/** Routes formula pointing before ordinary cursor selection/Commit. @param this - Actual controller. @param position - Pointed cell. @param extend - Extend existing reference anchor. @param append - Add native argument separator. @returns Whether formula reference mode consumed the pointer. */
export function PointReference(
  this: CalcViewController,
  position: ScAddress,
  extend: boolean,
  append: boolean,
): boolean {
  if (!this.inputHandler.IsFormulaMode()) return false;
  const view = this["viewShell"],
    data = this.viewData;
  if (extend && data.IsRefMode()) view.UpdateRef(position.Col(), position.Row(), position.Tab());
  else {
    view.DoneRefMode();
    if (append) this.scModule.AddRefEntry();
    view.InitRefMode(position.Col(), position.Row(), position.Tab(), ScRefType.SC_REFTYPE_REF);
  }
  this["Changed"]();
  return true;
}
/** Updates an active mouse reference without moving or committing the edit origin. @param this - Actual controller. @param position - Pointed endpoint. @returns Nothing. */
export function DragReference(this: CalcViewController, position: ScAddress): void {
  this["viewShell"].UpdateRef(position.Col(), position.Row(), position.Tab());
  this["Changed"]();
}
/** Copies the actual ordered native reference rectangle for overlay painting. @param this - Actual controller. @returns Reference or null. */
export function ReferenceRange(this: CalcViewController): ScRange | null {
  if (!this.inputHandler.IsFormulaMode() || !this.viewData.IsRefMode()) return null;
  const data = this.viewData,
    range = new ScRange(
      data.GetRefStartX(),
      data.GetRefStartY(),
      data.GetRefStartZ(),
      data.GetRefEndX(),
      data.GetRefEndY(),
      data.GetRefEndZ(),
    );
  range.PutInOrder();
  return range;
}

/** Native TYPE reference-cursor motion uses ref end separately from the actual editing cell;TABLE/TOP arrows remain DOM caret input. @param this - Actual controller. @param dx - Column movement. @param dy - Row movement. @param extend - Shift extends the reference anchor. @param area - Jump to the next data boundary. @param mode - Follow policy of a resolved cursor slot. @returns Nothing. */
export function NavigateReference(
  this: CalcViewController,
  dx: number,
  dy: number,
  extend: boolean | "endpoint",
  area = false,
  mode?: ScFollowMode,
): void {
  const data = this.viewData,
    view = this["viewShell"];
  // ScTabView::AlignToCursor uses GetCurX/Y for SC_FOLLOW_FIX even
  // when GetPageMoveEndPosition starts at the moving reference endpoint.
  const cursor: [number, number] = [data.GetCurX(), data.GetCurY()];
  const old: [number, number] = data.IsRefMode() ? [data.GetRefEndX(), data.GetRefEndY()] : cursor;
  const doc = data.GetDocument();
  if (area) {
    [dx, dy] = GetAreaMoveEndPosition.call(
      view,
      dx,
      dy,
      this.scModule.GetInputOptions().GetLegacyCellSelection(),
    );
  }
  const jump =
    area && !(dx && old[0] + dx === doc.MaxCol()) && !(dy && old[1] + dy === doc.MaxRow());
  // ExecutePageSel delegates to MoveCursorEnd even with Shift. Only block
  // movements apply moveRefByCell's extra step out of a merge.
  const target =
    extend === true ? view.ExpandReference(dx, dy) : view.GetRelativeCursor(...old, dx, dy);
  if (!target) return;
  if (extend === true) {
    // ExpandBlock aligns an entire row or column with the original edit position.
    if (target[0] !== doc.MaxCol() || target[1] !== doc.MaxRow()) {
      if (data.GetRefStartX() === 0 && target[0] === doc.MaxCol()) target[0] = data.GetCurX();
      if (data.GetRefStartY() === 0 && target[1] === doc.MaxRow()) target[1] = data.GetCurY();
    }
    this["Changed"]();
  } else {
    if (!view.CanSelectCell(...target)) return;
    if (extend === "endpoint" && !data.IsRefMode())
      view.InitRefMode(...cursor, data.CurrentTabForData(), ScRefType.SC_REFTYPE_REF);
    if (
      !this.PointReference(
        new ScAddress(...target, data.GetTabNumber()),
        extend === "endpoint",
        false,
      )
    )
      return;
  }
  if (this["gridViewport"].FollowCursor(data, cursor, target, mode ?? (jump ? "jump" : "line")))
    this["PublishView"](true);
}

/** Shows the original F9 formula preview without changing the selection or accepting the edit. @param this - Actual controller. @returns Nothing. */
export function FormulaPreview(this: CalcViewController): void {
  this.inputHandler.FormulaPreview(
    this.shell.GetDocument(),
    this.Position(),
    this.inputText,
    this.inputSelection,
  );
  this["Changed"]();
}

/** Checks the cell format and signed expression state from ScTabViewShell::IsRefInputMode. @param this - Active controller. @returns Whether cursor keys can supply a reference. */
export function IsRefInputMode(this: CalcViewController): boolean {
  if (!this.inputHandler.IsFormulaMode()) return false;
  const doc = this.shell.GetDocument(),
    pos = this.Position();
  if (doc.GetFormatTable().IsTextFormat(doc.GetNumberFormat(pos.Col(), pos.Row(), pos.Tab())))
    return false;
  const draft = this.inputText;
  if (this.inputHandler.IsReferenceSelection() || draft.length <= 1 || !/^[-+]/u.test(draft))
    return true;
  const compiler = new ScCompiler(doc, pos, doc.GetGrammar());
  compiler.SetCloseBrackets(false);
  const value = unicode(draft);
  try {
    return compiler.CompileString(value).MayReferenceFollow();
  } catch {
    // Keep unsupported, incomplete expressions in the editor.
    return true;
  } finally {
    value.dispose();
  }
}
