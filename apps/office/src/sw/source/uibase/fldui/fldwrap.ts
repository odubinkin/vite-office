/** @fileoverview Writer's modeless Fields child and attached field editing. */
import { IsProtectedRange } from "../../core/crsr/trvltbl";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { EditAttachedField, HasFieldEditPage } from "./fldedt";
import { InsertFieldFromData, type SwInsertFieldData } from "./fldmgr";

/** Represented pages in the original Fields notebook. */
export type SwFieldDialogPage = "document" | "ref" | "functions" | "docinfo";

/** Per-view owner of the native Fields child window. */
export class SwFieldDlgWrapper {
  private open = false;
  private disposed = false;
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

  /** Ends the field-dialog owner lifetime before detaching the editing shell. @returns Nothing. */
  Dispose(): void {
    this.disposed = true;
    this.Close();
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
    return (
      !this.disposed &&
      !this.shell.GetViewOptions().IsReadonly() &&
      !IsProtectedRange(this.shell.GetCursor())
    );
  }

  /** Applies the current page at the live document position and leaves the child open. @param data - Native page parameters. @returns Whether inserted. */
  Insert(data: SwInsertFieldData): boolean {
    return this.open && this.CanInsert() && InsertFieldFromData(this.shell, data);
  }

  /** Determines whether the current ordinary field can be edited. @returns Whether the editor is available. */
  CanEdit(): boolean {
    return this.CanInsert() && HasFieldEditPage(this.shell);
  }

  /** Opens the modal editor for the selected field. @param dialogs - View's modal dialog owner. @returns Whether a field changed. */
  async Edit(dialogs: WriterDialogController): Promise<boolean> {
    return (
      this.CanEdit() &&
      EditAttachedField(
        this.shell,
        dialogs,
        /** Checks that the view still owns the editing shell after modal suspension. @returns Whether attached. */ () =>
          !this.disposed,
      )
    );
  }
}
