/** @fileoverview Writer's formula input window and original InsertFormula item exchange. */
import { LANGUAGE_SYSTEM } from "../../../../i18nlangtag/inc/lang";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { NfIndexTableOffset } from "../../../../svl/inc/zforlist";
import { RES_BOXATR_FORMULA } from "../../../inc/hintids";
import { getWriterSlotId } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwTableBoxFormula } from "../../core/attr/cellatr";
import { SwPosition } from "../../core/crsr/pam";
import { IsProtectedRange } from "../../core/crsr/trvltbl";
import { SwGetExpField, SwGetSetExpType } from "../../core/fields/expfld";
import type { SwTableBox } from "../../core/table/swtable";
import { InsertFieldFromData, SwFieldTypesEnum } from "../fldui/fldmgr";
import type { SwWrtShell } from "../wrtsh/wrtsh1";

/** Represents the native bar's initial contents and latest cell-reference pick. */
export interface SwInputWindowSnapshot {
  readonly initial: string;
  readonly position: string;
  readonly range?: { readonly name: string };
  readonly targetPage?: number;
  readonly draft?: string;
  readonly fromRange?: boolean;
  readonly box?: SwTableBox;
  readonly clearedBoxes?: ReadonlySet<SwTableBox>;
}

/** Updates the reference at the entry selection using InputEdit::UpdateRange. @param value - Formula entry. @param start - Selection start. @param end - Selection end. @param range - External box name or range. @returns New entry and caret, or undefined to keep the existing selection. */
export function UpdateFormulaRange(
  value: string,
  start: number,
  end: number,
  range: string,
): { value: string; caret: number } | undefined {
  if (!range) return undefined;
  const preserve = end === start + 1 && value[start] === ">";
  const rest = value.slice(0, start) + value.slice(preserve ? start : end);
  const prefix = rest.slice(0, start);
  const open = prefix.lastIndexOf("<");
  const close = open < 0 ? -1 : rest.indexOf(">", open + 1);
  if (open > prefix.lastIndexOf("(") && close >= 0 && (preserve ? start : end) <= close + 1) {
    const updated = rest.slice(0, open + 1) + range + rest.slice(close);
    if (updated === rest && rest === value) return undefined;
    return {
      value: updated,
      caret: open + range.length + 2,
    };
  }
  const reference = "<" + range + ">";
  return {
    value: rest.slice(0, start) + reference + rest.slice(start),
    caret: start + reference.length,
  };
}

/** View-owned formula bar; retains the original cursor while the document supplies table references. */
export class SwInputWindow {
  private snapshot: SwInputWindowSnapshot | undefined;
  private readonly listeners = new Set<() => void>();
  private point: SwPosition | undefined;
  private mark: SwPosition | undefined;
  private tableName: string | undefined;
  private repeatedHeadline = false;
  private lastRange: string | undefined;
  private selectionSubscription: (() => void) | undefined;

  /** Uses the existing Writer shell and formula calculation. @param shell - Original editing shell. @returns Formula input owner. */
  public constructor(private readonly shell: SwWrtShell) {}

  public readonly GetSnapshot =
    /** Returns the active formula bar state. @returns Current child state. */ () => this.snapshot;

  public readonly IsOpen =
    /** Reads the formula toolbar lifetime without subscribing to draft changes. @returns Whether open. */ () =>
      this.snapshot !== undefined;

  public readonly Subscribe =
    /** Publishes native child state to the presenter. @param listener - Browser subscriber. @returns Cleanup callback. */ (
      listener: () => void,
    ): (() => void) => {
      this.listeners.add(listener);
      return /** Detaches this client. @returns Nothing. */ () => {
        this.listeners.delete(listener);
      };
    };

  /** Validates the original writable text or table context. @returns Whether formula input is available. */
  public CanInsert(): boolean {
    const shell = this.shell;
    return (
      !shell.GetViewOptions().IsReadonly() &&
      !IsProtectedRange(shell.GetCursor()) &&
      shell.GetSelectedFlyFrame() === undefined &&
      (shell.IsCursorInTable() === undefined || shell.CanSetTableBoxFormulaAttrs())
    );
  }

  /** Handles the original slot in toggle or typed mode. @param items - Command items. @returns Whether handled. */
  public Execute(items: readonly SfxPoolItem[]): boolean {
    const slot = getWriterSlotId(WRITER_COMMAND_IDS.insertFormula);
    const formula = items.find(
      /** Reads the slot-owned string argument. @param item - Request item. @returns Whether matching. */ (
        item,
      ) => item.Which() === slot && item instanceof SfxStringItem,
    );
    if (formula instanceof SfxStringItem) {
      this.Close(true);
      return this.InsertFormula(formula.GetValue());
    }
    if (this.snapshot) {
      this.Close(true);
      return true;
    }
    if (!this.CanInsert()) return false;
    this.shell.EndAllTableBoxEdit();
    // SwCursorShell::Push saves the table endpoints, not an individual cell's text ring.
    const cursor = this.shell.getShellCursor();
    this.repeatedHeadline = this.shell.IsInRepeatedHeadline();
    this.point = new SwPosition(cursor.GetPoint());
    if (cursor.HasMark()) this.mark = new SwPosition(cursor.GetMark());
    const box = cursor.GetPoint().GetNode().GetTableBox();
    const field = this.shell.IsTableMode()
      ? undefined
      : this.GetFormulaField()?.GetAttr().GetField();
    this.tableName = this.shell.IsCursorInTable()?.GetTable().GetName();
    const current =
      field instanceof SwGetExpField ? field.formula : box ? this.GetTableFormula() : "";
    const initial = "=" + current;
    this.snapshot = {
      initial,
      position:
        (this.shell.GetTableCrs()?.End().GetNode().GetTableBox() ?? box)?.GetName() ??
        "Text formula",
      ...(box && !(field instanceof SwGetExpField)
        ? {
            box,
            targetPage: this.shell.GetPhyPageNum(),
            ...(this.shell.IsTableMode()
              ? { clearedBoxes: new Set(this.shell.GetTableBoxSelection()) }
              : {}),
          }
        : {}),
    };
    const view = this.shell.GetView();
    view.GetHRuler().SetActive(false);
    view.GetVRuler().SetActive(false);
    view.GetViewFrame().GetDispatcher().Lock(true);
    this.lastRange = this.GetBoxRange();
    this.selectionSubscription = this.shell.Subscribe(
      /** Collects new range picks and discards a detached document's child. @param hint - Native change. @returns Nothing. */ (
        hint,
      ) => {
        if (this.point?.GetNode().GetDoc() !== this.shell.GetDoc()) this.Close(false);
        else if (
          hint.kind === "cursor-selection-changed" ||
          (hint.kind === "model-transaction" &&
            hint.hints.some(
              /** Locates the selection notification. @param item - Buffered hint. @returns Whether selection changed. */ (
                item,
              ) => item.kind === "cursor-selection-changed",
            ))
        )
          this.SelectRange();
      },
    );
    this.Notify();
    return true;
  }

  /** Seeds the active formula entry as native SetFormula without writing document content. @param formula - Draft text with an optional equals prefix. @returns Nothing. */
  public SetFormula(formula: string): void {
    if (!this.snapshot) return;
    const initial = formula.startsWith("=") ? formula : "=" + formula;
    this.snapshot = {
      initial,
      position: this.snapshot.position,
      ...(this.snapshot.box && { box: this.snapshot.box }),
      ...(this.snapshot.targetPage && { targetPage: this.snapshot.targetPage }),
    };
    this.Notify();
  }

  /** Updates the formula text supplied to the target cell preview. @param draft - Original formula text including its display prefix. @param fromRange - Keep the picked table reference visible during selection. @returns Nothing. */
  public SetDraft(draft: string, fromRange = false): void {
    if (!this.snapshot || this.snapshot.draft === draft) return;
    this.snapshot = { ...this.snapshot, draft, fromRange };
    this.Notify();
  }

  /** Restores the cursor and unlocks the frame before issuing the typed formula request. @returns Whether the slot applied the formula. */
  public ApplyFormula(): boolean {
    if (!this.snapshot) return false;
    const slot = WRITER_COMMAND_IDS.insertFormula;
    const formula = (this.snapshot.draft ?? this.snapshot.initial)
      .replace(/^ +| +$/gu, "")
      .replace(/^=/u, "");
    const view = this.shell.GetView();
    this.Close(true);
    const result = view.Execute(slot, [new SfxStringItem(getWriterSlotId(slot), formula)]);
    return result.status === "executed" && result.value === true;
  }

  /** Closes the bar and, for ordinary close or apply, restores the saved native target. @param restore - Whether to restore the original selection. @returns Nothing. */
  public Close(restore: boolean): void {
    if (!this.snapshot) return;
    this.selectionSubscription?.();
    this.selectionSubscription = undefined;
    this.snapshot = undefined;
    try {
      if (restore && this.point?.GetNode().GetDoc() === this.shell.GetDoc())
        this.shell.UpdateCursor(this.point, this.mark, this.repeatedHeadline);
    } finally {
      this.point?.Dispose();
      this.mark?.Dispose();
      this.point = this.mark = undefined;
      const view = this.shell.GetView();
      view.GetHRuler().SetActive();
      view.GetVRuler().SetActive();
      view.GetViewFrame().GetDispatcher().Lock(false);
      this.Notify();
    }
  }

  /** Publishes a formula operand on selection change or explicit completion.
   * @param picked - A mouse pick can reuse the same address after an operator.
   * @returns Nothing.
   */
  public SelectRange(picked = false): void {
    if (!this.snapshot) return;
    // SelTableCellsNotify restores input focus even when there is no table operand.
    const range = this.tableName === undefined ? undefined : this.GetBoxRange();
    if (!picked && (!range || range === this.lastRange)) return;
    this.lastRange = range;
    this.snapshot = { ...this.snapshot, range: { name: range ?? "" } };
    this.Notify();
  }

  /** Reads the cursor endpoints used by SwCursorShell::GetBoxNms. @returns Unqualified or table-qualified reference. */
  private GetBoxRange(): string | undefined {
    const table = this.shell.IsCursorInTable()?.GetTable();
    // The sorted box list loses the diagonal when selecting from B1 to A2.
    const cursor = this.shell.GetTableCrs();
    const first = (cursor ? cursor.Start() : this.shell.GetCursor().GetPoint())
      .GetNode()
      .GetTableBox();
    const last = cursor ? cursor.End().GetNode().GetTableBox() : first;
    if (!table || !first || !last) return undefined;
    const name = first.GetName();
    return (
      (table.GetName() === this.tableName ? "" : table.GetName() + ".") +
      (first === last ? name : name + ":" + last.GetName())
    );
  }

  /** Reads the common formula of the selected cells. @returns Empty for absent or mixed formulas. */
  private GetTableFormula(): string {
    const items = new SfxItemSet(this.shell.GetDoc().GetAttrPool(), [
      [RES_BOXATR_FORMULA, RES_BOXATR_FORMULA],
    ]);
    try {
      this.shell.GetTableBoxFormulaAttrs(items);
      const stored = items.GetItemIfSet(RES_BOXATR_FORMULA, false);
      return stored instanceof SwTableBoxFormula ? stored.GetFormula() : "";
    } finally {
      items.Dispose();
    }
  }

  /** Locates the original text formula field at the caret. @returns Attached formula field. */
  private GetFormulaField() {
    const hint = this.shell.GetTextFieldAtCursor();
    const field = hint?.GetAttr().GetField();
    return field instanceof SwGetExpField && field.subtype === SwGetSetExpType.Formula
      ? hint
      : undefined;
  }

  /** Applies a formula via the native field manager or the existing table item exchange. @param formula - Native command text without the leading equals sign. @returns Whether content changed. */
  private InsertFormula(formula: string): boolean {
    if (!this.CanInsert()) return false;
    const shell = this.shell,
      doc = shell.GetDoc(),
      fields = doc.getIDocumentFieldsAccess();
    const cursor = shell.GetCursor();
    const selected =
      shell.IsTableMode() ||
      (cursor.HasMark() && cursor.GetPoint().compare(cursor.GetMark()) !== 0);
    return shell.RunNotificationTransaction(
      /** Publishes the original delete and formula changes as one edit. @returns Whether content changed. */ () => {
        const undo = doc.GetUndoManager();
        undo.StartUndo("Insert Formula");
        try {
          const hint = selected ? undefined : this.GetFormulaField();
          const current = hint?.GetAttr().GetField();
          if (hint && current instanceof SwGetExpField) {
            const value = new SwGetExpField(
              current.GetTyp(),
              formula,
              current.subtype,
              current.format,
              current.showFormula,
              current.GetExpStr(),
            );
            const updated = fields.UpdateField(hint, value, shell.GetLayout());
            if (updated) doc.GetDocumentStateManager().SetModified();
            return updated;
          }
          // DelRight also succeeds when it only collapses a table selection.
          // Only text deleted from the formula target will be reinserted there by undo.
          const selection = shell.GetTableCrs();
          const pointBox = selection?.GetPoint().GetNode().GetTableBox();
          const target = pointBox && selection?.SelectedBoxMaster(pointBox);
          const replacesText =
            !selection ||
            target?.GetParagraphs().some(
              /** Checks text owned by the target, excluding nested tables. @param paragraph - Candidate node. @returns Whether undo will restore content. */
              (paragraph) => paragraph.GetTableBox() === target && paragraph.Len() > 0,
            );
          const deleted = selected && shell.DelRight();
          if (!formula) return deleted;
          const table = shell.IsCursorInTable()?.GetTable();
          if (table) {
            const items = new SfxItemSet(doc.GetAttrPool(), [
              [RES_BOXATR_FORMULA, RES_BOXATR_FORMULA],
            ]);
            try {
              items.Put(new SwTableBoxFormula(formula));
              const changed = shell.SetTableBoxFormulaAttrs(items, deleted && replacesText);
              if (changed) fields.UpdateTableFields(table);
              return changed || deleted;
            } finally {
              items.Dispose();
            }
          }
          const inserted = InsertFieldFromData(shell, {
            type: SwFieldTypesEnum.Formel,
            content: formula,
            format: doc
              .GetNumberFormatter()
              .GetFormatIndex(NfIndexTableOffset.NF_NUMBER_STANDARD, LANGUAGE_SYSTEM),
          });
          if (inserted) fields.UpdateExpFields(shell.GetLayout());
          return inserted || deleted;
        } finally {
          undo.EndUndo();
        }
      },
    );
  }

  /** Notifies all views of a formula bar change. @returns Nothing. */
  private Notify(): void {
    for (const listener of this.listeners) listener();
  }
}
