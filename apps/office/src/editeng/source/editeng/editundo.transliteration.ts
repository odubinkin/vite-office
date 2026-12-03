/** @fileoverview Original EditUndoTransliteration over an owned native edit selection and payload. */
import { ESelection } from "../../inc/ESelection";
import { EditSelection } from "../../inc/EditSelection";
import { EDITUNDO_TRANSLITERATE } from "../../inc/editdata";
import type { EditTextObject } from "../../inc/editobj";
import type { OUString } from "../../../sal/inc/rtl/ustring";
import type { TransliterationFlags } from "../../../i18nutil/inc/transliteration";
import { EditUndo } from "./editund2";
import type { EditEngine } from "./editeng.lifecycle";
import { TransliterateText } from "./impedit4.transliteration";
import { InsertTextObject } from "./impedit4.textobject";

/** Records one native transliteration, retaining the rich selection when needed. */
export class EditUndoTransliteration extends EditUndo {
  private readonly oldSelection: ESelection;
  private readonly newSelection = new ESelection();

  /** Owns source selection coordinates and the pre-conversion payload. @param editor - Original engine. @param selection - Original selection. @param mode - Native conversion. @param payload - Owned rich or plain text. @returns Edit undo. */
  constructor(
    private readonly editor: EditEngine,
    selection: ESelection,
    private readonly mode: TransliterationFlags,
    private readonly payload: EditTextObject | OUString,
  ) {
    super(EDITUNDO_TRANSLITERATE, editor);
    this.oldSelection = new ESelection(selection);
  }

  /** Saves the converted selection, including expansion and contraction. @param selection - Source result coordinates. @returns Nothing. */
  SetNewSelection(selection: ESelection): void {
    this.newSelection.assign(selection);
  }

  /** Temporarily inserts a paragraph boundary so that restoration cannot extend neighboring attributes. @returns Nothing. */
  override Undo(): void {
    const engine = this.editor.getImpl();
    const range = engine.CreateNormalizedSel(this.newSelection);
    const first = engine.ImpDeleteSelection(range);
    const next = engine.ImpInsertParaBreak(first);
    next.GetNode()?.GetCharAttribs().DeleteEmptyAttribs();
    const restored =
      "GetParagraphCount" in this.payload
        ? InsertTextObject(engine, this.payload, next)
        : new EditSelection(next, engine.ImpInsertText(new EditSelection(next), this.payload));
    for (const position of [restored.Min(), restored.Max()]) {
      if (position.GetNode() !== next.GetNode()) continue;
      position.SetNode(first.GetNode());
      position.SetIndex(position.GetIndex() + first.GetIndex());
    }
    engine.ImpDeleteSelection(new EditSelection(first, next));
    engine.GetActiveView()?.getImpl().SetEditSelection(restored);
  }

  /** Redoes the conversion over the original selection with normal source dispatch. @returns Nothing. */
  override Redo(): void {
    const engine = this.editor.getImpl();
    const result = TransliterateText(
      engine,
      engine.CreateNormalizedSel(this.oldSelection),
      this.mode,
    );
    engine.GetActiveView()?.getImpl().SetEditSelection(result.selection);
  }

  /** Disposes the owned original text selection. @returns Nothing. */
  override Dispose(): void {
    this.payload.dispose();
  }
}
