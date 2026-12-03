/** @fileoverview Native structural review side effects for tracked rows and columns. */
import { SvxPrintItem } from "../../../../editeng/inc/prntitem";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { RES_PRINT } from "../../../inc/hintids";
import { SwPosition } from "../crsr/pam";
import { isContentProtected } from "../crsr/trvltbl";
import { SwNodes } from "../docnode/nodes";
import { SwTable, type SwTableBox, type SwTableLine } from "../table/swtable";
import { GetStructuralRowRedline, GetTextChangesOnly } from "../table/swtable-redline";
import { ExpandColumnSelection, FindSuperfluousRows } from "../table/swnewtable-delete";
import { SwUndoDeleteTable } from "./undel-table";
import { type SwUndo, type SwUndoCursorState, type SwUndoRedoContext } from "./undobj";
import { SwUndoTableDelete } from "./untbl-delete";

/** Direct RES_PRINT value retained for a cell or row whose tracking was cleared. */
interface TrackingMarker {
  readonly node: SwUndoCursorState["point"]["node"];
  readonly row: boolean;
  readonly previous: boolean | undefined;
}

/** Owns the structural consequences of accepting or rejecting one native text redline. */
export class SwUndoTableReview {
  private readonly markers: TrackingMarker[] = [];
  private deletion: SwUndo | undefined;
  private caret: SwUndoCursorState["point"];

  /** Stores the cell caret after text review. @param point - Surviving text owner. @returns Nothing. */
  public constructor(point: SwUndoCursorState["point"]) {
    this.caret = point;
  }

  /** Applies original empty-cell/empty-row finalization or clears a retained structural marker. @param context - Active Writer context. @param point - Current cell caret after text review. @param removeText - Whether this review deletes text. @param type - Original change type. @returns Final caret after structural processing. */
  public Apply(
    context: SwUndoRedoContext,
    point: SwUndoCursorState,
    removeText: boolean,
    type: RedlineType,
  ): SwUndoCursorState["point"] {
    const node = point.point.node,
      box = node.GetTableBox(),
      row = box?.GetUpper(),
      table = node.FindTableNode();
    if (!table || !box || !row) return this.caret;
    const trackedBox = GetTextChangesOnly(box.GetFrameFormat()) === false,
      trackedRow = GetTextChangesOnly(row.GetFrameFormat()) === false;
    if (removeText) {
      // The pinned column path intentionally checks only the current cell (WRITER-848).
      const deleteColumn = trackedBox && box.IsEmpty(),
        deleteRow =
          trackedRow &&
          row
            .GetTabBoxes()
            .every(
              /** Checks the original row empty predicate. @param cell - Original box. @returns Whether empty. */ (
                cell,
              ) => cell.IsEmpty(),
            );
      if (deleteColumn || deleteRow) {
        this.deletion ??= CreateTableReviewDeletion(box, point, deleteColumn);
        if (this.deletion) {
          this.deletion.RedoWithContext({
            /** Uses the shared document of the review. @returns Native document. */
            GetDoc: () => context.GetDoc(),
            /** Adopts the native caret of the physical deletion. @param state - Deletion cursor. @returns Nothing. */
            RestoreCursor: (state) => {
              this.caret = state.point;
              state.pendingCharacterItems.Dispose();
            },
          });
        }
        return this.caret;
      }
      if (trackedRow && !GetStructuralRowRedline(row)) {
        // UpdateTextChangesOnly clears this fallback marker without recording undo.
        const format = row.ClaimFrameFormat();
        format.LockModify();
        try {
          format.SetFormatAttr(new SvxPrintItem(RES_PRINT, true));
        } finally {
          format.UnlockModify();
        }
      }
    } else {
      if (trackedBox) this.ClearTracking(box, node, false);
      if (trackedRow && (type === RedlineType.Delete || !GetStructuralRowRedline(row)))
        this.ClearTracking(row, node, true);
    }
    return this.caret;
  }

  /** Reattaches a physically deleted section, then restores explicitly cleared tracking markers. @param context - Writer undo context. @returns Nothing. */
  public Undo(context: SwUndoRedoContext): void {
    this.deletion?.UndoWithContext(context);
    for (const { node, row, previous } of this.markers.splice(0)) {
      const box = node.GetTableBox(),
        owner = row ? box?.GetUpper() : box;
      if (!owner) continue;
      const format = owner.ClaimFrameFormat();
      if (previous === undefined) format.ResetFormatAttr(RES_PRINT);
      else format.SetFormatAttr(new SvxPrintItem(RES_PRINT, previous));
    }
  }

  /** Releases a physically deleted table action. @returns Nothing. */
  public Dispose(): void {
    this.deletion?.Dispose();
  }

  /** Records an explicit RES_PRINT change while retaining its original direct/default state. @param owner - Actual structural owner. @param node - Cell text owner for restoration. @param row - Whether the marker belongs to the row. @returns Nothing. */
  private ClearTracking(
    owner: SwTableBox | SwTableLine,
    node: SwUndoCursorState["point"]["node"],
    row: boolean,
  ): void {
    this.markers.push({ node, row, previous: GetTextChangesOnly(owner.GetFrameFormat(), false) });
    owner.ClaimFrameFormat().SetFormatAttr(new SvxPrintItem(RES_PRINT, true));
  }
}

/** Builds the native physical row or column action after tracked text was deleted. @param box - Cell where deletion finished. @param before - Cursor prior to physical removal. @param columns - Whether to delete the column. @returns Physical history when admitted. */
function CreateTableReviewDeletion(
  box: SwTableBox,
  before: SwUndoCursorState,
  columns: boolean,
): SwUndo | undefined {
  const start = box.GetStartNode(),
    table = start.FindTableNode();
  if (!table) return undefined;
  const model = table.GetTable(),
    boxes: SwTableBox[] = [];
  model.CreateSelection(start, start, boxes, columns ? SwTable.SEARCH_COL : SwTable.SEARCH_ROW);
  if (
    !model.IsNewModel() ||
    !boxes.length ||
    boxes.some(
      /** Applies the original physical deletion protection check. @param cell - Expanded cell. @returns Whether protected. */
      (cell) => isContentProtected(cell.GetFrameFormat()),
    )
  )
    return undefined;
  const selection = columns
    ? ExpandColumnSelection(model, new Set(boxes))
    : { boxes: new Set(boxes), columns: undefined };
  FindSuperfluousRows(model, selection.boxes);
  if (selection.boxes.size === model.GetTabSortBoxes().size())
    return new SwUndoDeleteTable(table, before);
  const first = boxes[0]?.GetSttIdx() ?? 0,
    last = boxes.at(-1)?.GetSttIdx() ?? 0;
  let target = columns ? FindColumnCaret(box, selection.boxes) : undefined;
  if (!target) {
    let previous: SwUndoCursorState["point"]["node"] | undefined;
    for (const row of model.GetTabLines()) {
      for (const candidate of row.GetTabBoxes()) {
        if (selection.boxes.has(candidate) || isContentProtected(candidate.GetFrameFormat()))
          continue;
        const text = candidate.GetParagraphs()[0];
        if (candidate.GetSttIdx() > last) target ??= text;
        if (candidate.GetSttIdx() < first) previous = text;
      }
    }
    target ??= previous;
  }
  if (!target) {
    const end = new SwPosition(table.EndOfSectionNode());
    try {
      target = SwNodes.GoNext(end)?.GetTextNode() ?? undefined;
    } finally {
      end.Dispose();
    }
  }
  return target
    ? new SwUndoTableDelete(table, selection.columns, selection.boxes, target, before)
    : undefined;
}

/** Finds the next or preceding surviving cell in the same row after physical column removal. @param box - Original caret cell. @param removed - Cells physically removed. @returns Surviving paragraph when present. */
function FindColumnCaret(box: SwTableBox, removed: ReadonlySet<SwTableBox>) {
  const row = box.GetUpper()?.GetTabBoxes() ?? [],
    position = row.indexOf(box);
  for (const cell of [...row.slice(position + 1), ...row.slice(0, position).reverse()]) {
    if (removed.has(cell) || isContentProtected(cell.GetFrameFormat())) continue;
    const text = cell.GetParagraphs()[0];
    if (text) return text;
  }
  return undefined;
}
