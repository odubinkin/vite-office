/** @fileoverview Writer section update history from the native unsect.cxx owner. */
import {
  ApplySectionFlags,
  FindVisibleOutsideSection,
  GetSectionFlags,
  type SectionFlags,
} from "../docnode/ndsect-update";
import type { SwSectionNode } from "../docnode/ndsect";
import { SwUndo, type SwUndoRedoContext } from "./undobj";

/** Native CHGSECTION history for section visibility and protection changes. */
export class SwUndoUpdateSection extends SwUndo {
  private readonly index: number;
  private readonly previous: SectionFlags;

  /** Captures original section state and the admitted update. @param region - Original section node. @param next - Accepted new flags. @returns Reversible update. */
  public constructor(
    region: SwSectionNode,
    private readonly next: SectionFlags,
  ) {
    super("Change Section");
    this.index = region.GetIndex();
    this.previous = GetSectionFlags(region);
  }

  /** Restores the original section attributes. @param context - Native undo context. @returns Nothing. */
  protected override UndoImpl(context: SwUndoRedoContext): void {
    this.apply(context, this.previous);
  }

  /** Applies the admitted update to the section. @param context - Native redo context. @returns Nothing. */
  protected override RedoImpl(context: SwUndoRedoContext): void {
    this.apply(context, this.next);
  }

  /** Resolves the section through the original history node index. @param context - Current undo document. @param flags - Saved values. @returns Nothing. */
  private apply(context: SwUndoRedoContext, flags: SectionFlags): void {
    const section = context.GetDoc().GetNodes().at(this.index).GetSectionNode();
    if (!section) throw new Error("Writer section history lost its original section.");
    ApplySectionFlags(section, flags);
    const cursor = context.GetCursor?.();
    if (
      !cursor ||
      !flags.hidden ||
      !flags.condHidden ||
      cursor.End().GetNodeIndex() <= section.GetIndex() ||
      cursor.Start().GetNodeIndex() >= section.EndOfSectionIndex()
    )
      return;
    const outside = FindVisibleOutsideSection(section);
    if (!outside) return;
    const offset = outside.GetIndex() < section.GetIndex() ? outside.Len() : 0;
    const pendingCharacterItems = outside.GetCharacterItemsAt(offset);
    try {
      context.RestoreCursor({
        activeParagraph: outside,
        point: { node: outside, offset },
        pendingCharacterItems,
      });
    } finally {
      pendingCharacterItems.Dispose();
    }
  }
}
