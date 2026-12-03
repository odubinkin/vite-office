/** @fileoverview SwFieldEditDlg's attached field, page exchange and same-type travel. */
import { ReferencesSubtype } from "../../../inc/reffldsubtype";
import { GetTextFieldAtPos, type SwTextField, type SwTextFieldValue } from "../../../inc/txtfld";
import { SwPosition } from "../../core/crsr/pam";
import { IsProtectedContent } from "../../core/crsr/trvltbl";
import { SwDocInfoField } from "../../core/fields/docufld";
import { SwDropDownField } from "../../core/fields/flddropdown";
import { SwGetRefField } from "../../core/fields/reffld";
import type {
  WriterDialogController,
  WriterFieldEditPage,
} from "../dialog/writer-dialog-controller";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import {
  GetDocumentFieldEditData,
  IsDocumentField,
  MakeDocumentFieldEdit,
  type SwDocumentField,
} from "./flddok";
import { GetDocInfoFieldEditData, MakeDocInfoFieldEdit } from "./flddinf";
import { DB_DELIM, splitFieldList } from "./fldmgr";

/** Native attached field attribute visited by the editor. */
type FieldHint = SwTextField<SwTextFieldValue>;

/** Represented field types with a modal page. */
type EditableField = SwDropDownField | SwGetRefField | SwDocumentField | SwDocInfoField;

/** Resolves the attached field supported by the modal editor. @param hint - Cursor field. @returns Represented field value. */
function GetEditableField(hint: FieldHint | undefined): EditableField | undefined {
  const field = hint?.GetAttr().GetField();
  return field instanceof SwDropDownField ||
    field instanceof SwGetRefField ||
    field instanceof SwDocInfoField ||
    IsDocumentField(field)
    ? field
    : undefined;
}

/** Determines whether the current ordinary field has an Edit Fields page. @param shell - Active editing shell. @returns Whether supported. */
export function HasFieldEditPage(shell: SwWrtShell): boolean {
  return GetEditableField(shell.GetTextFieldAtCursor()) !== undefined;
}

/** Selects the single native field marker for editing, or leaves a collapsed cursor after it. @param shell - Active editing shell. @param hint - Target marker. @param select - Whether to select the marker. @returns Nothing. */
function PositionFieldCursor(shell: SwWrtShell, hint: FieldHint, select: boolean): void {
  const node = hint.GetTextNode();
  if (!node || hint.GetStart() >= node.Len()) return;
  const start = new SwPosition(node, hint.GetStart());
  const end = new SwPosition(node, hint.GetStart() + 1);
  try {
    shell.SetPaM(end, select ? start : undefined);
  } finally {
    end.Dispose();
    start.Dispose();
  }
}

/** Finds neighboring attached instances of the same field type. @param shell - Active editing shell. @param current - Current marker. @returns Available neighboring markers in document order. */
function GetFieldNeighbors(
  shell: SwWrtShell,
  current: FieldHint,
): {
  previous?: FieldHint;
  next?: FieldHint;
} {
  const type = current.GetAttr().GetField().GetTyp();
  const candidates: FieldHint[] = [];
  for (const entry of shell.GetDoc().GetNodes().entries()) {
    const node = entry.GetTextNode();
    if (!node || node.IsInHiddenSection() || IsProtectedContent(node)) continue;
    for (const hint of node.GetpSwpHints()?.GetOrdinaryFields() ?? []) {
      if (hint.GetAttr().GetField().GetTyp() === type) candidates.push(hint);
    }
  }
  const index = candidates.indexOf(current);
  if (index < 0) return {};
  const previous = candidates[index - 1];
  const next = candidates[index + 1];
  return { ...(previous && { previous }), ...(next && { next }) };
}

/** Converts edited page values to a copy of the original field when native acceptance applies. @param field - Attached value. @param page - Edited controls. @returns Replacement or absence for an unchanged edit. */
function MakeFieldEdit(field: EditableField, page: WriterFieldEditPage): EditableField | undefined {
  if (page.page === "docinfo")
    return field instanceof SwDocInfoField ? MakeDocInfoFieldEdit(field, page.value) : undefined;
  if (page.page === "document")
    return IsDocumentField(field) ? MakeDocumentFieldEdit(field, page.value) : undefined;
  if (field instanceof SwDropDownField && page.page === "dropdown") {
    const original = field.GetData();
    const { name, items } = page.value;
    if (
      name === original.name &&
      items.length === original.items.length &&
      items.every(
        /** Checks the original item order. @param item - Edited item. @param index - Item position. @returns Whether equal. */ (
          item,
          index,
        ) => item === original.items[index],
      )
    )
      return undefined;
    return new SwDropDownField(field.GetTyp(), {
      ...original,
      name,
      items: splitFieldList(items.join(DB_DELIM)),
      selectedItem: "",
    });
  }
  if (!(field instanceof SwGetRefField) || page.page !== "reference") return undefined;
  const original = field.GetData();
  const { name, source, format, sequenceNumber = 0, selectedSequence } = page.value;
  if (
    name === original.name &&
    source === original.source &&
    format === original.format &&
    sequenceNumber === (original.sequenceNumber ?? 0) &&
    !(source === ReferencesSubtype.SequenceField && selectedSequence)
  )
    return undefined;
  return new SwGetRefField(field.GetTyp(), { ...original, name, source, format, sequenceNumber });
}

/** Runs the modal editor, committing the current page before native field travel. @param shell - Editing shell. @param dialogs - Modal request owner. @param isAttached - Whether the view still owns its editing shell. @returns Whether any field was changed. */
export async function EditAttachedField(
  shell: SwWrtShell,
  dialogs: WriterDialogController,
  isAttached: () => boolean,
): Promise<boolean> {
  const document = shell.GetDoc();
  let hint = shell.GetTextFieldAtCursor();
  let changed = false;
  try {
    while (hint) {
      const field = GetEditableField(hint);
      const node = hint.GetTextNode();
      if (!field || !node || IsProtectedContent(node) || shell.GetViewOptions().IsReadonly()) break;
      PositionFieldCursor(shell, hint, true);
      const neighbors = GetFieldNeighbors(shell, hint);
      const travel = {
        previous: neighbors.previous !== undefined,
        next: neighbors.next !== undefined,
      };
      const accepted = await dialogs.RequestFieldEdit(
        field instanceof SwGetRefField
          ? { ...travel, page: "reference", value: field.GetData() }
          : field instanceof SwDropDownField
            ? { ...travel, page: "dropdown", value: field.GetData() }
            : field instanceof SwDocInfoField
              ? { ...travel, page: "docinfo", value: GetDocInfoFieldEditData(field) }
              : { ...travel, page: "document", value: GetDocumentFieldEditData(field) },
      );
      if (
        !accepted ||
        !isAttached() ||
        shell.GetDoc() !== document ||
        shell.GetViewOptions().IsReadonly() ||
        IsProtectedContent(node) ||
        GetTextFieldAtPos(node, hint.GetStart()) !== hint ||
        hint.GetAttr().GetField() !== field
      )
        break;
      if (accepted.field) {
        const marker = hint;
        const page = accepted.field;
        changed =
          document.RunModelTransaction(
            /** Recalculates the attached field and records undo with the original marker. @returns Whether changed. */ () => {
              const replacement = MakeFieldEdit(field, page);
              if (!replacement) return false;
              const updated = document
                .getIDocumentFieldsAccess()
                .UpdateField(marker, replacement, shell.GetLayout());
              if (updated) document.GetDocumentStateManager().SetModified();
              return updated;
            },
          ) || changed;
      }
      if (accepted.action === "accept") break;
      const neighbor = GetFieldNeighbors(shell, hint)[accepted.action];
      if (!neighbor) break;
      hint = neighbor;
    }
    return changed;
  } finally {
    if (
      hint &&
      isAttached() &&
      shell.GetDoc() === document &&
      shell.GetTextFieldAtCursor() === hint
    )
      PositionFieldCursor(shell, hint, false);
  }
}
