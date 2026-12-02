/** @fileoverview Native paragraph collection search strategy from findcoll.cxx and findfmt.cxx. */
import { SwTextNode } from "../txtnode/ndtxt";
import type { SwTextFormatColl } from "../doc/fmtcol";
import type { SwRootFrame } from "../layout/newfrm";
import { CheckParaRedlineMerge } from "../text/redlnitr";
import { getTextFormatCollNodes, setTextFormatCollAtNode } from "../doc/docfmt";
import { SwUndoFormatColl } from "../undo/unfmco";
import type { SwUndoCursorState } from "../undo/undobj";
import type { FindRanges, SwDocPositions } from "../../../inc/cshtyp";
import type { SwPaM } from "./pam";
import {
  FIND_FOUND,
  FIND_NOT_FOUND,
  FIND_NO_RING,
  type SwCursor,
  type SwFindParas,
  type SwSearchNodeFilter,
} from "./swcrsr";

/** Native model-text format collection strategy for ordinary Writer nodes. */
class SwFindParaFormatColl implements SwFindParas {
  /** Creates a directional search strategy. @param format - Search collection. @param replacement - Optional native replacement. @param state - Displayed cursor state for undo. @param acceptsNode - Represented layout admission. @param layout - Native layout. @returns Native strategy. */
  public constructor(
    private readonly format: SwTextFormatColl,
    private readonly replacement: SwTextFormatColl | undefined,
    private readonly state: SwUndoCursorState,
    private readonly acceptsNode?: SwSearchNodeFilter,
    private readonly layout?: SwRootFrame,
  ) {}

  /** Selects one full matching paragraph and optionally changes its native collection. @param cursor - Result PaM. @param backward - Search direction. @param region - Native model range. @returns Native result flag. */
  public DoFind(cursor: SwPaM, backward: boolean, region: SwPaM): number {
    const first = region.Start();
    const last = region.End();
    const start = backward ? last : first;
    const nodes = first.GetNode().GetNodes();
    const node = start.GetNode();
    const end = backward ? first : last;
    const step = backward ? -1 : 1;
    const offset = start.GetContentIndex();
    const hideRedlines = this.layout?.IsHideRedlines();
    let index = start.GetNodeIndex();
    // FindFormatImpl advances out of the initial paragraph at its directional edge.
    if (node instanceof SwTextNode && (backward ? offset === 0 : offset === node.Len()))
      index += step;
    let firstCandidate = true;
    for (; first.GetNodeIndex() <= index && index <= last.GetNodeIndex(); index += step) {
      const candidate = nodes.at(index);
      if (!(candidate instanceof SwTextNode)) continue;
      // GetNode accepts equality only for the first content position in the region.
      if (
        !firstCandidate &&
        index === end.GetNodeIndex() &&
        end.GetContentIndex() === (backward ? candidate.Len() : 0)
      )
        break;
      firstCandidate = false;
      if (this.acceptsNode?.(candidate) === false) continue;
      const merge = hideRedlines ? CheckParaRedlineMerge(candidate) : undefined;
      if (merge) index = (backward ? merge.first : merge.last).GetIndex();
      if ((merge?.paragraphProperties ?? candidate).GetTextFormatColl() !== this.format) continue;
      if (merge) {
        const entering = candidate === node ? offset : backward ? candidate.Len() : 0;
        const visible = merge.MapModelToView(candidate, entering);
        if (merge.text.length && visible === (backward ? 0 : merge.text.length)) continue;
        const edge = merge.MapViewToModel(backward ? 0 : merge.text.length);
        cursor.GetPoint().Assign(...(backward ? edge : ([candidate, entering] as const)));
        cursor.SetMark();
        cursor.GetMark().Assign(...(backward ? ([candidate, entering] as const) : edge));
      } else {
        cursor.GetPoint().Assign(candidate, candidate.Len());
        cursor.SetMark();
        cursor.GetMark().SetContent(0);
        if (backward) cursor.Exchange();
      }
      if (this.replacement === undefined) return FIND_FOUND;
      const document = candidate.GetDoc();
      const undo = document.GetUndoManager();
      if (undo.DoesUndo())
        undo.AddUndoAction(
          new SwUndoFormatColl(
            cursor,
            this.replacement,
            this.state,
            this.state,
            false,
            false,
            this.layout,
          ),
        );
      for (const paragraph of getTextFormatCollNodes(document, cursor, this.layout))
        setTextFormatCollAtNode(paragraph, this.replacement, false);
      return FIND_NO_RING;
    }
    return FIND_NOT_FOUND;
  }

  /** Reports whether matches are replaced by the strategy. @returns Replacement mode. */
  public IsReplaceMode(): boolean {
    return this.replacement !== undefined;
  }
}

/** Runs the native format search over the cursor ring with a grouped style replacement. @param cursor - Native search cursor. @param format - Search collection. @param replacement - Optional replacement collection. @param start - Initial boundary. @param end - Final boundary. @param ranges - Native search ranges. @param state - Displayed cursor state. @param acceptsNode - Represented layout admission. @param layout - Native layout. @returns Match count. */
export function FindFormat(
  cursor: SwCursor,
  format: SwTextFormatColl,
  replacement: SwTextFormatColl | undefined,
  start: SwDocPositions,
  end: SwDocPositions,
  ranges: FindRanges,
  state: SwUndoCursorState,
  acceptsNode?: SwSearchNodeFilter,
  layout?: SwRootFrame,
): number {
  const doc = cursor.GetPoint().GetNode().GetDoc();
  const undo = doc.GetUndoManager();
  const record = replacement !== undefined && undo.DoesUndo();
  if (record) undo.StartUndo("Replace Style");
  try {
    const count = cursor.FindAll(
      new SwFindParaFormatColl(format, replacement, state, acceptsNode, layout),
      start,
      end,
      ranges,
      [false],
    );
    if (count > 0 && replacement !== undefined) doc.GetDocumentStateManager().SetModified();
    return count;
  } finally {
    if (record) undo.EndUndo();
  }
}
