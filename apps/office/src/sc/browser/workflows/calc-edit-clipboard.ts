/** @fileoverview Native Calc cell-edit clipboard actions over concrete EditEngine selections. */
import type { EditTextObject } from "../../../editeng/inc/editobj";
import { ScInputMode } from "../../inc/global";
import type { ScEditSelection } from "../../source/ui/view/editsh";
import { GetEditSelection, SetEditedInput } from "../controller/calc-cell-input";
import type { CalcViewController } from "../controller/calc-view-controller";
import {
  calcType,
  plainType,
  ReadSystemTransfer,
  WriteSystemTransfer,
  type Transfer,
} from "./calc-system-transfer";

/** The browser-supported native EditEngine transfer lane. */
export const editRichFormat = "rich-edit";

/** In-cell clipboard format choices, independent of worksheet text import. */
export type EditClipboardFormat = typeof plainType | typeof editRichFormat;

/** Keeps a real native edit object independent of the originating workbook. */
interface EditTransfer extends Transfer {
  readonly rich: EditTextObject | null;
}

/** Owns formatted cell-edit transfer and protects the initiating live selection. */
export class CalcEditClipboard {
  private owned: EditTransfer | undefined;
  private busy = false;
  private closed = false;

  /** Borrows the active Calc view, modal admission, and format chooser. @param controller - Active document view. @param canOpen - Source modal admission. @param choose - Original format-dialog projection. @returns Clipboard workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
    private readonly choose: (
      formats: readonly EditClipboardFormat[],
    ) => Promise<EditClipboardFormat | undefined>,
  ) {}

  /** Checks whether the active edit owns clipboard input. @param range - Require a selected text range. @returns Native edit availability. */
  CanExecute(range = false): boolean {
    if (this.closed || this.busy || !this.canOpen()) return false;
    const edit = GetEditSelection.call(this.controller);
    return (
      !!edit &&
      !edit.input.validityAlerts.GetSnapshot() &&
      (!range || edit.selection[0] < edit.selection[1])
    );
  }

  /** Checks the user-initiated clipboard read capability needed by menu commands. @returns Paste availability. */
  CanRead(): boolean {
    const clipboard = globalThis.navigator?.clipboard;
    return this.CanExecute() && !!(clipboard?.read || clipboard?.readText);
  }

  /** Captures the original selection and clipboard identity. @param edit - Live edit context. @returns Native transfer ownership. */
  private Capture(edit: ScEditSelection): EditTransfer {
    const result = edit.input
      .EnsureEditEngine(edit.doc, edit.position, edit.draft)
      .CreateTransferable(...edit.selection);
    return { ...result, token: globalThis.crypto.getRandomValues(new Uint32Array(4)).join("-") };
  }

  /** Replaces the independently owned local edit fragment. @param transfer - Successfully copied data. @returns Nothing. */
  private Install(transfer: EditTransfer): void {
    this.owned?.rich?.dispose();
    this.owned = transfer;
  }

  /** Checks for changes during a pending clipboard permission or format request. @param edit - Initiating edit. @param generation - Original edit lifecycle generation. @param revision - Original edit-selection revision. @returns Whether the source remains active. */
  private Current(edit: ScEditSelection, generation: number, revision: number): boolean {
    return (
      !this.closed &&
      edit.input.GetEditGeneration() === generation &&
      this.controller.GetCommandStateRevision() === revision &&
      !edit.input.validityAlerts.GetSnapshot()
    );
  }

  /** Imports clipboard text or a retained source text object into the live edit selection. @param edit - Live selection. @param value - Actual clipboard source. @returns Whether the operation inserted or removed text. */
  private Apply(edit: ScEditSelection, value: string | EditTextObject): boolean {
    if (value === "" && edit.selection[0] === edit.selection[1]) return false;
    const [draft, caret] = edit.input
      .EnsureEditEngine(edit.doc, edit.position, edit.draft)
      .PasteText(...edit.selection, value);
    SetEditedInput.call(this.controller, draft, [caret, caret]);
    return true;
  }

  /** Writes a clipboard command and deletes the original range only after successful Cut. @param cut - Whether to remove the selected contents. @returns Completion. */
  async Copy(cut: boolean): Promise<boolean> {
    if (!this.CanExecute(true)) return false;
    const edit = GetEditSelection.call(this.controller);
    if (!edit) return false;
    const generation = edit.input.GetEditGeneration();
    const revision = this.controller.GetCommandStateRevision();
    this.busy = true;
    let transfer: EditTransfer | undefined;
    try {
      transfer = this.Capture(edit);
      await WriteSystemTransfer(transfer);
      if (this.closed) return false;
      this.Install(transfer);
      transfer = undefined;
      return !cut || (this.Current(edit, generation, revision) && this.Apply(edit, ""));
    } catch {
      if (!this.closed)
        this.controller.shell.ErrorMessage(
          cut ? "The selection could not be cut." : "The selection could not be copied.",
        );
      return false;
    } finally {
      transfer?.rich?.dispose();
      this.busy = false;
    }
  }

  /** Writes native copy or cut event data before the platform default can run. @param clipboard - User event transfer. @param cut - Whether to remove the source selection. @returns Whether the event was consumed. */
  CopyEvent(clipboard: DataTransfer, cut: boolean): boolean {
    if (!this.CanExecute(true)) return false;
    const edit = GetEditSelection.call(this.controller);
    if (!edit) return false;
    let transfer: EditTransfer | undefined;
    try {
      transfer = this.Capture(edit);
      clipboard.setData(plainType, transfer.plainText);
      try {
        clipboard.setData(calcType, transfer.token);
      } catch {
        // A browser allowing only plain text still completed the user's copy.
      }
      this.Install(transfer);
      transfer = undefined;
      return !cut || this.Apply(edit, "");
    } catch {
      if (!this.closed)
        this.controller.shell.ErrorMessage(
          cut ? "The selection could not be cut." : "The selection could not be copied.",
        );
      return false;
    } finally {
      transfer?.rich?.dispose();
    }
  }

  /** Resolves the local rich clipboard only while its browser identity and text match. @param transfer - Current browser clipboard. @returns Borrowed original native data or null. */
  private ResolveRich(transfer: Transfer): EditTextObject | null {
    return this.owned &&
      transfer.token === this.owned.token &&
      transfer.plainText === this.owned.plainText
      ? this.owned.rich
      : null;
  }

  /** Applies native single-line formula input rules or keeps paragraph breaks in the table editor. @param text - Portable clipboard contents. @returns Actual text for the edit view. */
  private PastePlainText(text: string): string {
    return this.controller.mode === ScInputMode.SC_INPUT_TOP
      ? text.replace(/\r\n|\r|\n/gu, " ")
      : text;
  }

  /** Executes plain, ordinary, or explicit-format Paste in the original live edit shell. @param kind - Requested paste command. @param input - Browser event transfer when supplied. @returns Completion. */
  async Paste(kind: "normal" | "unformatted" | "special", input?: Transfer): Promise<boolean> {
    if (!(input ? this.CanExecute() : this.CanRead())) return false;
    const edit = GetEditSelection.call(this.controller);
    if (!edit) return false;
    const generation = edit.input.GetEditGeneration();
    const revision = this.controller.GetCommandStateRevision();
    const singleLine = this.controller.mode === ScInputMode.SC_INPUT_TOP;
    this.busy = true;
    try {
      const transfer = input ?? (await ReadSystemTransfer());
      if (
        (!input && !transfer.plainText && !transfer.token) ||
        !this.Current(edit, generation, revision)
      )
        return false;
      const rich = kind !== "unformatted" && !singleLine ? this.ResolveRich(transfer) : null;
      let format: EditClipboardFormat | undefined = rich ? editRichFormat : plainType;
      if (kind === "special")
        format = await this.choose(rich ? [plainType, editRichFormat] : [plainType]);
      if (!format || !this.Current(edit, generation, revision)) return false;
      return this.Apply(
        edit,
        (format === editRichFormat ? rich : null) ?? this.PastePlainText(transfer.plainText),
      );
    } catch {
      if (!this.closed) this.controller.shell.ErrorMessage("The clipboard could not be pasted.");
      return false;
    } finally {
      this.busy = false;
    }
  }

  /** Routes a real browser Paste event to the active selection. @param clipboard - Browser data. @returns Whether consumed. */
  PasteEvent(clipboard: DataTransfer): boolean {
    if (!this.CanExecute() || !clipboard.types.includes(plainType)) return false;
    void this.Paste("normal", {
      plainText: clipboard.getData(plainType),
      token: clipboard.getData(calcType),
    });
    return true;
  }

  /** Releases a detached fragment when the browser frame closes. @returns Nothing. */
  Close(): void {
    this.closed = true;
    this.owned?.rich?.dispose();
    this.owned = undefined;
  }
}
