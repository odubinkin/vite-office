/** @fileoverview Owns marked Writer selection deletion and table cell boundaries from native eddel.cxx. */
import { SfxListUndoAction, type SfxUndoAction } from "../../../../svl/source/undo/undo";
import { SwPaM, SwPosition } from "../crsr/pam";
import { SwTableBoxStartNode, type SwNode } from "../docnode/node";
import { sw_GetJoinFlags } from "../doc/docedt";
import type { SwTextNode } from "../txtnode/ndtxt";
import { SwUndoDelete, type SwUndoDeleteDirection } from "../undo/undel";
import {
  createWriterCollapsedCursorState,
  createWriterUndoCursorState,
  type SwUndoCursorState,
  type SwUndoRedoContext,
} from "../undo/undobj";

/** Native delete history and sequential initial mutation; redo reuses the recorded children. */
export interface WriterDeleteSelectionOperation {
  readonly action: SfxUndoAction<SwUndoRedoContext>;
  readonly execute?: (context: SwUndoRedoContext) => void;
}

/** Retains the covered row only for endpoints inside the original master cell. @param before - Original shell boundary. @param state - Temporary deletion endpoint. @returns Cursor state for history and immediate travel. */
function retainTraversalRow(
  before: SwUndoCursorState,
  state: SwUndoCursorState,
): SwUndoCursorState {
  if (!before.rowSpanOffset) return state;
  const master = before.point.node.FindTableBoxStartNode();
  return master && master === state.point.node.FindTableBoxStartNode()
    ? { ...state, rowSpanOffset: before.rowSpanOffset }
    : state;
}

/** Prepares Delete/DeleteSel over actual marked ranges without joining different cells. @param cursor - Native editing ring. @param direction - Deletion direction. @param before - Shell state before deletion. @param after - Optional displayed table caret after entering standard mode. @returns Native operation or undefined for empty selections. */
export function createWriterDeleteSelectionOperation(
  cursor: SwPaM,
  direction: SwUndoDeleteDirection,
  before: SwUndoCursorState,
  after?: SwUndoCursorState,
): WriterDeleteSelectionOperation | undefined {
  const ranges = collectDeleteRanges(cursor);
  try {
    if (ranges.length === 0) return undefined;
    const endpoints = ranges.map(
      /** Normalizes native join direction and its surviving content position. @param range - Actual temporary PaM. @returns Post-delete cursor. */
      (range) => {
        const { joinPrev } = sw_GetJoinFlags(range);
        return createWriterCollapsedCursorState(
          (joinPrev ? range.End() : range.Start()).GetNode() as SwTextNode,
          range.Start().GetContentIndex(),
          before.pendingCharacterItems,
        );
      },
    );
    const final = retainTraversalRow(
      before,
      after ??
        (cursor.IsMultiSelection() &&
        (!cursor.HasMark() || cursor.GetPoint().compare(cursor.GetMark()) === 0)
          ? createWriterCollapsedCursorState(
              cursor.GetPoint().GetNode() as SwTextNode,
              cursor.GetPoint().GetContentIndex(),
              before.pendingCharacterItems,
            )
          : (endpoints[
              cursor.IsMultiSelection() || direction === "backspace" ? 0 : endpoints.length - 1
            ] as SwUndoCursorState)),
    );
    if (!cursor.IsMultiSelection() && ranges.length === 1)
      return {
        action: createDeleteAction(
          ranges[0] as SwPaM,
          direction,
          before,
          before.tableSelection === true,
          final,
        ),
      };
    const group = new SfxListUndoAction<SwUndoRedoContext>("Delete");
    return {
      action: group,
      /** Captures each history payload at its actual post-previous-deletion node indices. @param context - Native shell context. @returns Nothing. */
      execute:
        /** Projects actual native table ownership. @param context - Current owner. @returns Operation result. */ (
          context,
        ) => {
          const currentRanges = collectDeleteRanges(cursor);
          const finalPoint = new SwPosition(final.point.node, final.point.offset);
          try {
            for (let index = 0; index < currentRanges.length; index++) {
              const range = currentRanges[index] as SwPaM;
              sw_GetJoinFlags(range);
              const action = createDeleteAction(
                range,
                direction,
                before,
                index === 0,
                index === currentRanges.length - 1
                  ? final
                  : (endpoints[index] as SwUndoCursorState),
              );
              action.DeleteSelection(range);
              action.SetAfterDelete(
                index === currentRanges.length - 1 ? finalPoint : range.GetPoint(),
              );
              group.AddAction(action);
            }
            const point = finalPoint;
            context.RestoreCursor({
              ...final,
              activeParagraph: point.GetNode() as SwTextNode,
              point: { node: point.GetNode() as SwTextNode, offset: point.GetContentIndex() },
            });
          } finally {
            finalPoint.Dispose();
            for (const range of currentRanges) range.Dispose();
          }
        },
    };
  } finally {
    for (const range of ranges) range.Dispose();
  }
}

/** Maps extended Select All's first ordinary position to the leading structural sentinel. @param cursor - Actual visible selection. @param firstNode - First structural node in the story. @param direction - Deletion key direction. @param before - Current shell state. @returns Native structural deletion action. */
export function createWriterDeleteFromStructuralStart(
  cursor: SwPaM,
  firstNode: SwNode,
  direction: SwUndoDeleteDirection,
  before: SwUndoCursorState,
): SwUndoDelete {
  const range = new SwPaM(cursor.GetPoint(), cursor.GetMark());
  const last = range.End().GetNode() as SwTextNode;
  const end = range.End().GetContentIndex();
  const first = cursor.Start().GetNode() as SwTextNode;
  const restored = {
    ...before,
    activeParagraph: last,
    point: { node: last, offset: end },
    mark: { node: first, offset: cursor.Start().GetContentIndex() },
  };
  try {
    range.Start().Assign(firstNode);
    return SwUndoDelete.FromStructuralStart(range, direction, restored);
  } finally {
    range.Dispose();
  }
}

/** Captures one normalized native DeleteSel history payload. @param range - Actual section range. @param direction - Deletion direction. @param before - Shell boundary. @param outerSelection - Whether this first child restores the complete original selection. @param after - Collapsed post-delete state. @returns Native delete action. */
function createDeleteAction(
  range: SwPaM,
  direction: SwUndoDeleteDirection,
  before: SwUndoCursorState,
  outerSelection: boolean,
  after: SwUndoCursorState,
): SwUndoDelete {
  const point = range.GetPoint(),
    mark = range.GetMark(),
    first = range.Start().GetNode() as SwTextNode,
    last = range.End().GetNode() as SwTextNode,
    offset = range.Start().GetContentIndex();
  const localBefore = createWriterUndoCursorState(
    point.GetNode() as SwTextNode,
    point.GetContentIndex(),
    mark.GetNode() as SwTextNode,
    mark.GetContentIndex(),
    point.GetNode() as SwTextNode,
    before.pendingCharacterItems,
  );
  return new SwUndoDelete(
    first,
    offset,
    first.GetText().slice(offset, first === last ? range.End().GetContentIndex() : undefined),
    direction,
    undefined,
    outerSelection ? before : retainTraversalRow(before, localBefore),
    {
      ...after,
      activeParagraph: first,
      point: { node: first, offset },
    },
    first === last ? undefined : range,
  );
}

/** Collects native temporary selections, splitting cross-cell spans at the actual text owners. @param cursor - Real ring. @returns Independent owned PaMs. */
export function collectDeleteRanges(cursor: SwPaM): SwPaM[] {
  const ranges: SwPaM[] = [];
  for (const current of cursor.GetRingContainer()) {
    if (!current.HasMark() || current.GetPoint().compare(current.GetMark()) === 0) continue;
    const start = current.Start(),
      end = current.End(),
      firstSection = start.GetNode().FindTableBoxStartNode(),
      lastSection = end.GetNode().FindTableBoxStartNode();
    if (
      firstSection instanceof SwTableBoxStartNode &&
      lastSection instanceof SwTableBoxStartNode &&
      firstSection !== lastSection
    ) {
      // DeleteSel moves between content nodes. A nested table may be the
      // first or last child of a box, so the next paragraph need not be
      // two nodes beyond the current section end.
      const nodes = start.GetNode().GetNodes();
      let first = start.GetNode() as SwTextNode;
      for (;;) {
        const section = first.FindTableBoxStartNode();
        let last = first;
        let next: SwTextNode | undefined;
        if (section === lastSection) last = end.GetNode() as SwTextNode;
        else
          for (let i = first.GetIndex() + 1; i <= end.GetNodeIndex(); ++i) {
            const text = nodes.at(i).GetTextNode();
            if (!text) continue;
            if (text.FindTableBoxStartNode() !== section) {
              next = text;
              break;
            }
            last = text;
          }
        const point = new SwPosition(
            last,
            last === end.GetNode() ? end.GetContentIndex() : last.Len(),
          ),
          mark = new SwPosition(first, first === start.GetNode() ? start.GetContentIndex() : 0);
        try {
          if (point.compare(mark) !== 0) ranges.push(new SwPaM(point, mark));
        } finally {
          point.Dispose();
          mark.Dispose();
        }
        if (!next) break;
        first = next;
      }
    } else ranges.push(new SwPaM(current.GetPoint(), current.GetMark()));
  }
  return ranges;
}
