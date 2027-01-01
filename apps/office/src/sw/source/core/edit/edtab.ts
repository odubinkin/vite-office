/** @fileoverview Owns represented body table insertion from native edtab.cxx. */
import { SwEditShell as SwNumberingEditShell } from "./edatmisc";
import { IsInFootnoteSection } from "../docnode/ndtbl-table-to-text";
import { SwUndoTableToText } from "../undo/untbl-table-to-text";
import { IsTextToTableRange } from "../docnode/ndtbl-convert";
import { SwUndoTextToTable } from "../undo/untbl-text-to-table";
import { SwUndoInsTable } from "../undo/untbl";
import { SwTextNode } from "../txtnode/ndtxt";
import type { SwTable, SwTableBoxFormat } from "../table/swtable";
import type { SwInsertTableOptions } from "../../../inc/itabenum";
import type { SwFrameFormat } from "../layout/atrfrm";
import { RES_BOXATR_FORMULA } from "../../../inc/hintids";
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SetTableBoxFormulaAttrs } from "../docnode/ndtbl.numformat";
import { FindNumTextNode } from "../table/swtable.numformat";
import { IsProtectedContent, IsProtectedRange } from "../crsr/trvltbl";
import type { SwTableBox } from "../table/swtable";

/** Source-owned table operations extend the existing editing shell's native numbering methods. */
export abstract class SwEditShell extends SwNumberingEditShell {
  protected cursorRevealRevision = 0;

  /** Delegates native table rename to the document. @param format - Frame owner. @param name - Requested name. @returns Nothing. */
  public SetTableName(format: SwFrameFormat, name: string): void {
    this.GetDoc().SetTableName(format, name);
  }
  /** Finds the original table selection or the cell at the shell cursor. @returns Selected cells in their native order. */
  public GetTableBoxSelection(): readonly SwTableBox[] {
    const selected = this.GetTableCrs();
    if (selected) return selected.GetSelectedBoxes();
    const box = this.GetCursor().GetPoint().GetNode().GetTableBox();
    return box ? [box] : [];
  }

  /** Reads explicit common cell items, invalidating mixed values. @param items - Output set with the requested cell ranges. @returns Whether items were supplied. */
  public GetTableBoxFormulaAttrs(items: SfxItemSet): boolean {
    for (const [index, box] of this.GetTableBoxSelection().entries()) {
      const format = box.GetFrameFormat().GetAttrSet();
      if (index === 0) items.PutSet(format);
      else items.MergeValues(format);
    }
    return items.Count() !== 0;
  }

  /** Reads the existing cell text for the Numbers preview. @returns Current numeric paragraph text or an empty string. */
  public GetTableBoxText(): string {
    const box = this.GetCursor().GetPoint().GetNode().GetTableBox();
    return !this.IsTableMode() && box ? (FindNumTextNode(box)?.GetText() ?? "") : "";
  }

  /** Checks the original shell and all selected cells are writable. @returns Whether the selection admits cell formatting. */
  public CanSetTableBoxFormulaAttrs(): boolean {
    if (this.GetViewOptions().IsReadonly() || IsProtectedRange(this.getShellCursor())) return false;
    const boxes = this.GetTableBoxSelection();
    return (
      boxes.length !== 0 &&
      boxes.every(
        /** Checks the content and frame protection of this box. @param box - Original table box. @returns Whether editable. */ (
          box,
        ) => {
          const node = box.GetContentNodes()[0];
          return node !== undefined && !IsProtectedContent(node);
        },
      )
    );
  }

  /** Applies the number formats as the original grouped table edit. @param items - Explicit box items. @param afterDeletion - Undo must remove the calculated value before restoring deleted text. @returns Whether applied. */
  public SetTableBoxFormulaAttrs(items: SfxItemSet, afterDeletion = false): boolean {
    if (!this.CanSetTableBoxFormulaAttrs()) return false;
    if (items.GetItemIfSet(RES_BOXATR_FORMULA, false)) this.ClearTableBoxContent();
    const doc = this.GetDoc();
    const boxes = this.GetTableBoxSelection();
    return this.RunNotificationTransaction(
      /** Brackets updates to the selected boxes with a single notification. @returns Whether applied. */ () =>
        doc.RunModelTransaction(
          /** Groups the original cell actions under native undo. @returns Whether applied. */ () => {
            const undo = doc.GetUndoManager();
            undo.StartUndo("Number Format");
            try {
              const cursor = this.CaptureCursorState();
              for (const box of boxes) SetTableBoxFormulaAttrs(box, items, cursor, afterDeletion);
              // EndAllAction requests SCROLLWIN even when the text stays unchanged.
              ++this.cursorRevealRevision;
              return true;
            } finally {
              undo.EndUndo();
            }
          },
        ),
    );
  }

  /** Checks the original text-only range and protected cursor before offering conversion. @returns Whether conversion is available. */
  public IsTextToTableAvailable(): boolean {
    return (
      !this.GetViewOptions().IsReadonly() &&
      !this.HasReadonlySel() &&
      IsTextToTableRange(this.GetDoc(), this.getShellCursor())
    );
  }

  /** Converts selected text through the native section and history owners. @param options - Original insertion options. @param delimiter - One UTF-16 column marker or paragraph sentinel. @param columnPositions - Optional measured positions of the original tabs. @returns Whether converted. */
  public TextToTable(
    options: SwInsertTableOptions,
    delimiter: string,
    columnPositions?: readonly number[],
  ): boolean {
    if (!delimiter || !this.IsTextToTableAvailable()) return false;
    const before = this.CaptureCursorState();
    try {
      return this.ApplyAction(
        new SwUndoTextToTable(before, delimiter.charAt(0), options, columnPositions),
      );
    } finally {
      before.pendingCharacterItems.Dispose();
    }
  }

  /** Reports the editable table context admitted by the Writer conversion slot. @returns Whether the active table may be flattened. */
  public IsTableToTextAvailable(): boolean {
    const table = this.IsCursorInTable();
    return (
      table !== undefined &&
      !this.GetViewOptions().IsReadonly() &&
      !this.HasReadonlySel() &&
      !IsInFootnoteSection(table) &&
      (this.IsTableMode() || !this.GetCursor().IsMultiSelection())
    );
  }

  /** Converts the actual enclosing table through native node and undo ownership. @param delimiter - Original UTF-16 separator. @returns Whether converted. */
  public TableToText(delimiter: string): boolean {
    const table = this.IsCursorInTable();
    if (!table || !delimiter || !this.IsTableToTextAvailable()) return false;
    const before = this.CaptureCursorState();
    try {
      return this.RunNotificationTransaction(
        /** Ends table-selection mode and publishes the converted document atomically. @returns Whether converted. */ () => {
          if (this.IsTableMode()) this.ClearMark();
          return this.ApplyAction(new SwUndoTableToText(table, delimiter.charAt(0), before));
        },
      );
    } finally {
      before.pendingCharacterItems.Dispose();
    }
  }

  /** Uses the existing native paragraph split history. @returns Whether split. */
  public abstract SplitNode(): boolean;
  /** Inserts before the current body node, splitting nonzero content positions and grouping history. @param options - Native insertion flags. @param rows - Unsigned row count. @param columns - Unsigned column count. @param name - Requested table name. @param boxFormat - Represented browser autoformat attributes. @returns Created table or absent for unsupported context. */
  public InsertTable(
    options: SwInsertTableOptions,
    rows: number,
    columns: number,
    name = "",
    boxFormat?: SwTableBoxFormat,
  ): SwTable | undefined {
    const cursor = this.GetCursor(),
      point = cursor.GetPoint(),
      node = point.GetNode();
    if (
      !(node instanceof SwTextNode) ||
      !this.GetDoc().paragraphs.includes(node) ||
      (cursor.HasMark() &&
        (cursor.GetMark().GetNode() !== node ||
          cursor.GetMark().GetContentIndex() !== point.GetContentIndex())) ||
      !Number.isInteger(rows) ||
      rows < 1 ||
      rows > 65535 ||
      !Number.isInteger(columns) ||
      columns < 1 ||
      columns > 65535
    )
      return undefined;
    return this.RunNotificationTransaction(
      /** Publishes one command boundary for split and insertion. @returns Actual table. */ () =>
        this.GetDoc().RunModelTransaction(
          /** Groups the existing split action and numeric table action. @returns Actual table. */ () => {
            const undo = this.GetDoc().GetUndoManager();
            undo.StartUndo("Insert Table");
            try {
              if (point.GetContentIndex() !== 0) this.SplitNode();
              const action = new SwUndoInsTable(
                options,
                rows,
                columns,
                name,
                this.CaptureCursorState(),
                boxFormat,
              );
              this.ApplyAction(
                action,
                false,
                /** Runs the actual first insertion with shell flags before redo owns reconstruction. @param context - Shell-owned undo context. @returns Nothing. */
                (context) => action.InsertFromShell(context),
              );
              return action.GetTable(this.GetDoc());
            } finally {
              undo.EndUndo();
            }
          },
        ),
    );
  }
}
