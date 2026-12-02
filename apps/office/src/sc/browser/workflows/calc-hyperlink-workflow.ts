/** @fileoverview Bindings for Calc's worksheet and edit-shell URL field slots. */
import type { EECharAttrib } from "../../../editeng/inc/editdata";
import { SvxFieldItem, SvxURLField, SvxURLFormat } from "../../../editeng/source/items/flditem";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { normalizeCommandShortcut } from "../../../framework/browser/accelerators/keymapping";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { copyPlainText } from "../../../vcl/browser/browser-clipboard";
import { ScInputMode } from "../../inc/global";
import { ScEditableTester } from "../../source/ui/docshell/editable";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { GetEditSelection, SetEditedInput } from "../controller/calc-cell-input";
import {
  OpenCalcHyperlink,
  ReadCalcHyperlink,
  type CalcHyperlink,
} from "../controller/calc-hyperlink";
import { cellPresentation } from "../editor/cell-input";
import type { CalcViewController } from "../controller/calc-view-controller";

const commands = [
  [".uno:HyperlinkDialog", 5678, "dialog"],
  [".uno:InsertHyperlink", 10458, "insert"],
  [".uno:EditHyperlink", 10978, "edit"],
  [".uno:OpenHyperlinkOnCursor", 10955, "open"],
  [".uno:CopyHyperlinkLocation", 11193, "copy"],
  [".uno:RemoveHyperlink", 10459, "remove"],
] as const;
/** Native hyperlink slot callback selector. */
type HyperlinkAction = (typeof commands)[number][2];

/** Registers the pinned hyperlink commands on the Calc sheet dispatch surface. @returns Native slots. */
export function createCalcHyperlinkSlots(): SfxSlotDefinition<{
  readonly textCommands: { readonly hyperlinks: CalcHyperlinkWorkflow };
}>[] {
  return commands.map(
    /** Binds one original slot. @param entry - UNO URL, native ID and callback. @returns Dispatch definition. */
    ([commandUrl, slotId, action]) => {
      const resource = getCalcCommandResource(commandUrl);
      return {
        commandUrl,
        slotId,
        label: resource.label,
        shortcuts: resource.shortcuts.map(normalizeCommandShortcut),
        /** Reads the current edit or worksheet shell state. @param target - Active workflow. @returns Command availability. */
        getState: (target) => ({ enabled: target.textCommands.hyperlinks.CanExecute(action) }),
        /** Runs the original hyperlink action. @param target - Active workflow. @returns Command completion. */
        execute: (target) => target.textCommands.hyperlinks.Execute(action),
      };
    },
  );
}

/** Owns the current hyperlink request and applies it to the initiating Calc edit view. */
export class CalcHyperlinkWorkflow {
  readonly dialogs = new SfxDialogController<CalcHyperlink, CalcHyperlink>();

  /** Borrows the active Calc view. @param controller - Calc controller. @param canOpen - Shared modal admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Gets the edit field or the worksheet's native single-field bookmark. @param alsoBefore - Admit the URL just before an edit caret. @returns Read-only data and range. */
  private GetBookmark(alsoBefore: boolean) {
    const edit = GetEditSelection.call(this.controller);
    if (edit)
      return (
        edit.input.GetEditEngine()?.GetURLFieldAtSelection(...edit.selection, alsoBefore) ?? null
      );
    const source = this.controller.shell
      .GetDocument()
      .GetRefCellValue(this.controller.Position())
      .getEditText();
    const field = source?.GetField()?.GetField();
    return field instanceof SvxURLField
      ? { field, range: [0, this.controller.Input().length] as const }
      : null;
  }

  /** Reads worksheet URL fields in the original paragraph and attribute order. @returns Destinations owned by the cursor cell. */
  private GetEditUrls(): CalcHyperlink[] {
    const doc = this.controller.shell.GetDocument();
    const source = doc.GetRefCellValue(this.controller.Position()).getEditText();
    if (!source) return [];
    const links: CalcHyperlink[] = [];
    for (let para = 0; para < source.GetParagraphCount(); para++) {
      const attributes: EECharAttrib[] = [];
      source.GetCharAttribs(para, attributes);
      for (const { pAttr } of attributes) {
        const field = pAttr instanceof SvxFieldItem ? pAttr.GetField() : null;
        if (field instanceof SvxURLField && field.GetURL().getLength())
          links.push(ReadCalcHyperlink(field));
      }
    }
    return links;
  }

  /** Reads selection editability using the sheet view's active tab marks. @returns Whether a worksheet edit is admitted. */
  private IsEditable(): boolean {
    const view = this.controller.viewData;
    const marks = view.GetMarkData(),
      doc = view.GetDocument(),
      col = view.GetCurX(),
      row = view.GetCurY();
    return (
      marks.IsMarked() || marks.IsMultiMarked()
        ? ScEditableTester.CreateAndTestSelection(doc, marks)
        : ScEditableTester.CreateAndTestSelectedBlock(doc, col, row, col, row, marks)
    ).IsEditable();
  }

  /** Reads the active shell command state. @param action - Source operation. @returns Whether the operation can run. */
  CanExecute(action: HyperlinkAction): boolean {
    if (!this.canOpen() || this.controller.inputHandler.validityAlerts.GetSnapshot()) return false;
    const edit = GetEditSelection.call(this.controller);
    if (action === "dialog") return !!edit || this.IsEditable();
    if (action === "open" && !edit) return this.GetEditUrls().length > 0;
    const bookmark = this.GetBookmark(true);
    if (action === "insert") return !!edit && edit.selection[0] !== edit.selection[1] && !bookmark;
    return !!bookmark && (action === "open" || action === "copy" || !!edit || this.IsEditable());
  }

  /** Runs the source hyperlink operations. @param action - Native command. @returns Whether accepted. */
  async Execute(action: HyperlinkAction): Promise<boolean> {
    if (!this.CanExecute(action)) return false;
    const bookmark = this.GetBookmark(action !== "dialog");
    const input = GetEditSelection.call(this.controller);
    if (action === "open") {
      if (input)
        return !!bookmark && OpenCalcHyperlink(this.controller, ReadCalcHyperlink(bookmark.field));
      let opened = false;
      for (const link of this.GetEditUrls())
        opened = OpenCalcHyperlink(this.controller, link) || opened;
      return opened;
    }
    if (action === "copy") {
      if (!bookmark) return false;
      try {
        await copyPlainText(text(bookmark.field.GetURL()));
        return true;
      } catch {
        return false;
      }
    }
    if (action === "remove") {
      if (!bookmark) return false;
      const name = text(bookmark.field.GetRepresentation());
      if (!input && !this.controller.StartInput(ScInputMode.SC_INPUT_TABLE)) return false;
      const engine = this.controller.inputHandler.GetEditEngine();
      if (!engine) return false;
      const [draft, caret] = engine.PasteText(...bookmark.range, name);
      SetEditedInput.call(this.controller, draft, [caret, caret]);
      return !!input || this.controller.Commit();
    }

    if (input && bookmark && action === "edit")
      this.controller.SetInputSelection(...bookmark.range);
    const position = this.controller.Position();
    const doc = this.controller.shell.GetDocument();
    const generation = this.controller.inputHandler.GetEditGeneration();
    const selected = input
      ? input.draft.slice(...input.selection)
      : cellPresentation(doc, position).text;
    const initial = bookmark
      ? ReadCalcHyperlink(bookmark.field)
      : {
          url: "",
          target: "",
          name: selected
            .slice(0, input ? 255 : undefined)
            .replace(/[\r\n\t]/gu, " ")
            .trimEnd(),
        };
    const answer = await this.dialogs.Request(initial);
    const current = GetEditSelection.call(this.controller);
    if (
      answer.kind !== "accepted" ||
      this.controller.shell.GetDocument() !== doc ||
      !this.controller.Position().equals(position) ||
      this.controller.inputHandler.GetEditGeneration() !== generation ||
      current?.draft !== input?.draft ||
      (!current && !this.IsEditable())
    )
      return false;
    if (!current && !this.controller.StartInput(ScInputMode.SC_INPUT_TABLE)) return false;

    const active = GetEditSelection.call(this.controller);
    if (!active) return false;
    const { url, name, target } = answer.result;
    const address = unicode(url),
      label = unicode(name || url),
      frame = unicode(target);
    const field = new SvxURLField(address, label, SvxURLFormat.Repr);
    try {
      field.SetTargetFrame(frame);
      const firstLine = active.draft.split("\n", 1)[0]?.length ?? 0;
      const range =
        bookmark?.range ??
        (input
          ? input.selection
          : selected.trimEnd()
            ? ([0, firstLine] as const)
            : active.selection);
      const [draft, selection] = active.input
        .EnsureEditEngine(doc, position, active.draft)
        .InsertURLField(...range, field);
      SetEditedInput.call(this.controller, draft, selection);
      return true;
    } finally {
      address.dispose();
      label.dispose();
      frame.dispose();
    }
  }

  /** Activates a field hit by the native worksheet pointer. @param link - URL and frame painted in the grid. @returns Whether dispatched. */
  OpenFromGrid = (link: Pick<CalcHyperlink, "url" | "target">): boolean =>
    this.canOpen() && OpenCalcHyperlink(this.controller, link);

  /** Cancels any outstanding hyperlink request when its frame closes. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}
