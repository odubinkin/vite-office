/** @fileoverview Writer's modeless Fields child and attached Input list editing. */
import { GetTextFieldAtPos } from "../../../inc/txtfld";
import { IsProtectedRange } from "../../core/crsr/trvltbl";
import { SwDropDownField } from "../../core/fields/flddropdown";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { DB_DELIM, InsertFieldFromData, splitFieldList, type SwInsertFieldData } from "./fldmgr";

/** Represented pages in the original Fields notebook. */
export type SwFieldDialogPage = "document" | "ref" | "functions" | "docinfo";

/** Per-view owner of the native Fields child window. */
export class SwFieldDlgWrapper {
  private open = false;
  private page: SwFieldDialogPage = "document";

  /** Binds the original editing shell and child-window state notification. @param shell - Active Writer editing shell. @param changed - View invalidation. @returns Fields child owner. */
  constructor(
    readonly shell: SwWrtShell,
    private readonly changed: () => void,
  ) {}

  /** Reads the live child-window state. @returns Whether open. */
  IsOpen(): boolean {
    return this.open;
  }

  /** Shows or hides the modeless child. @returns Whether the command was handled. */
  Toggle(): boolean {
    this.open = !this.open;
    this.changed();
    return true;
  }

  /** Closes the original child window. @returns Nothing. */
  Close(): void {
    if (this.open) this.Toggle();
  }

  /** Returns the last selected tab retained by this view. @returns Native page identity. */
  GetPage(): SwFieldDialogPage {
    return this.page;
  }

  /** Retains the active notebook page across openings. @param page - Selected notebook page. @returns Nothing. */
  SetPage(page: SwFieldDialogPage): void {
    if (this.page === page) return;
    this.page = page;
    this.changed();
  }

  /** Shows the reference page in the existing child or opens it there. @returns Whether activated. */
  ShowReferencePage(): boolean {
    if (!this.HasFunctionsPage()) return false;
    this.page = "ref";
    this.open = true;
    this.changed();
    return true;
  }

  /** Resolves the source HTML-mode restriction on the Functions page. @returns Whether the page is available. */
  HasFunctionsPage(): boolean {
    return !this.shell.GetDoc().GetDocumentSettingManager().get("HTML_MODE");
  }

  /** Reads the current cursor admission before UI presentation or insertion. @returns Whether the cursor is writable. */
  CanInsert(): boolean {
    return !this.shell.GetViewOptions().IsReadonly() && !IsProtectedRange(this.shell.GetCursor());
  }

  /** Applies the current page at the live document position and leaves the child open. @param data - Native page parameters. @returns Whether inserted. */
  Insert(data: SwInsertFieldData): boolean {
    return this.open && this.CanInsert() && InsertFieldFromData(this.shell, data);
  }

  /** Determines whether the current ordinary field can be edited through the represented dialog. @returns Whether an Input list field can be edited. */
  CanEdit(): boolean {
    return (
      this.CanInsert() &&
      this.shell.GetTextFieldAtCursor()?.GetAttr().GetField() instanceof SwDropDownField
    );
  }

  /** Opens the modal field editor and applies a changed Input list to the original field marker. @param dialogs - View's modal dialog owner. @returns Whether the attached field changed. */
  async Edit(dialogs: WriterDialogController): Promise<boolean> {
    if (!this.CanInsert()) return false;
    const hint = this.shell.GetTextFieldAtCursor();
    const field = hint?.GetAttr().GetField();
    const node = hint?.GetTextNode();
    if (!hint || !node || !(field instanceof SwDropDownField)) return false;
    const document = this.shell.GetDoc();
    const before = field.GetData();
    const accepted = await dialogs.RequestFieldEdit(before);
    if (
      !accepted ||
      !this.CanInsert() ||
      this.shell.GetDoc() !== document ||
      GetTextFieldAtPos(node, hint.GetStart()) !== hint
    )
      return false;
    const items = splitFieldList(accepted.items.join(DB_DELIM));
    const changedItems = !sameItems(before.items, accepted.items);
    if (!changedItems && accepted.name === before.name) return false;
    const replacement = new SwDropDownField(field.GetTyp(), {
      ...before,
      name: accepted.name,
      items,
      selectedItem: "",
    });
    return document.RunModelTransaction(
      /** Stores a native field-update history item and refreshes the active layout. @returns Whether changed. */ () => {
        const changed = document
          .getIDocumentFieldsAccess()
          .UpdateField(hint, replacement, this.shell.GetLayout());
        if (changed) document.GetDocumentStateManager().SetModified();
        return changed;
      },
    );
  }
}

/** Compares the list item order that controls native edit acceptance. @param first - Original field. @param second - Edited field data. @returns Whether their item order matches. */
function sameItems(first: readonly string[], second: readonly string[]): boolean {
  return (
    first.length === second.length &&
    first.every(
      /** Compares one item at its original index. @param value - Original entry. @param index - List index. @returns Whether it matches. */ (
        value,
        index,
      ) => value === second[index],
    )
  );
}
