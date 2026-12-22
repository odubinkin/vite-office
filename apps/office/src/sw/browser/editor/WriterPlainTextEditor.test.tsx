/** @fileoverview Verifies browser-visible paragraph breaks in the Writer projection. */

import { fireEvent, render, screen, within } from "@testing-library/react";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { Desktop } from "../../../framework/browser/app/desktop";
import { createOfficeModuleDescriptors } from "../../../framework/browser/app/modulemanager";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { aFrameFormatSetRange } from "../../source/core/bastyp/init";
import { SwPosition } from "../../source/core/crsr/pam";
import { MakeFlySection } from "../../source/core/doc/doclay";
import { WriterWorkbench } from "../presentation/writer-view";
import {
  createWriterDocumentSession,
  createWriterModuleFactory,
} from "../composition/writer-module";

/** Renders the desktop through the same Writer module registration used by the composition root. @returns Configured desktop element. */
function App(): React.JSX.Element {
  return <Desktop modules={createOfficeModuleDescriptors([createWriterModuleFactory()])} />;
}

/**
 * Replaces one document-integrated editable Writer paragraph with complete plain text.
 *
 * @param paragraph - Accessible contenteditable paragraph rendered by the Writer document page.
 * @param text - Complete replacement text that the bounded paragraph model should store.
 * @returns Nothing; React receives the browser input event after the DOM text changes.
 */
function enterWriterParagraphText(paragraph: HTMLElement, text: string): void {
  const range = document.createRange();
  range.selectNodeContents(paragraph);
  const selection = window.getSelection() as Selection;
  selection.removeAllRanges();
  selection.addRange(range);
  beforeInputWriterParagraph(paragraph, "insertReplacementText", text);
}

/**
 * Places a collapsed browser selection at a UTF-16 text offset within an editable test paragraph.
 *
 * @param paragraph - Rendered editable paragraph that owns the text node used for the selection.
 * @param offset - Zero-based UTF-16 caret offset within the paragraph's sole text node.
 * @returns Nothing; the browser selection is replaced with the requested collapsed range.
 */
function placeWriterCaret(paragraph: HTMLElement, offset: number): void {
  const walker = document.createTreeWalker(paragraph, NodeFilter.SHOW_TEXT);
  let textNode = walker.nextNode();
  let remaining = offset;
  while (textNode !== null && remaining > (textNode.textContent?.length ?? 0)) {
    remaining -= textNode.textContent?.length ?? 0;
    textNode = walker.nextNode();
  }
  const range = document.createRange();
  if (textNode === null) range.setStart(paragraph, 0);
  else range.setStart(textNode, remaining);
  range.collapse(true);
  const selection = window.getSelection();
  if (selection === null) throw new Error("Browser selection must be available in Writer tests.");
  selection.removeAllRanges();
  selection.addRange(range);
}

/**
 * Applies one browser-native text edit with its post-edit caret and InputEvent kind.
 *
 * @param paragraph - Editable Writer paragraph receiving the native mutation.
 * @param text - Complete post-edit paragraph text.
 * @param inputType - Native InputEvent edit kind.
 * @param caretOffset - Collapsed caret after the browser mutation.
 * @returns Nothing; the DOM mutation is committed through the Writer input boundary.
 */
/** Dispatches one cancelable edit intent before any browser-owned DOM mutation. @param paragraph - Editable Writer paragraph. @param inputType - Native beforeinput operation. @param data - Optional inserted text. @returns Dispatched native event for cancellation assertions. */
function beforeInputWriterParagraph(
  paragraph: HTMLElement,
  inputType: string,
  data: string | null = null,
): InputEvent {
  const event = new InputEvent("beforeinput", {
    bubbles: true,
    cancelable: true,
    data,
    inputType,
  });
  fireEvent(paragraph, event);
  return event;
}

describe("Writer paragraph breaks" /** Groups native Enter interaction and guarded browser-selection behavior. @returns Nothing; Vitest registers the enclosed case. */, function defineWriterParagraphBreakTests(): void {
  beforeEach(
    /** Opens the dedicated Writer page used by application-integrated editor tests. @returns Nothing. */
    function openWriterRoute(): void {
      globalThis.history.replaceState(null, "", "/writer");
    },
  );

  it("projects direct paragraph indentation from the persistent toolbar", /** Verifies the toolbar-driven margin reaches the editable paragraph style. @returns Nothing. */ function projectsParagraphIndent(): void {
    render(<App />);
    const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
    fireEvent.click(
      within(screen.getByRole("toolbar", { name: "Writer formatting toolbar" })).getByRole(
        "button",
        { name: /^Increase$/u },
      ),
    );
    expect(paragraph).toHaveStyle({ marginInlineStart: "56.7pt" });
  });

  it("routes a native same-paragraph Paste event through the immutable Writer document body" /** Verifies React's document-body clipboard listener replaces selected text with safe direct-format runs instead of allowing editable-host HTML mutation. @returns Nothing; browser-visible pasted markup is asserted. */, function routesNativePasteThroughDocumentBody(): void {
    render(<App />);
    const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
    const documentBody = screen.getByRole("article", { name: "Writer document body" });
    window.getSelection()?.removeAllRanges();
    fireEvent.paste(documentBody, {
      clipboardData: {
        /** Supplies visible test text that must be ignored without a Writer selection or caret. @returns Plain clipboard text. */
        getData: (): string => "Ignored",
      },
    });
    expect(paragraph).toHaveTextContent("");
    enterWriterParagraphText(paragraph, "Replace me");
    const range = document.createRange();
    range.selectNodeContents(paragraph);
    const selection = window.getSelection() as Selection;
    selection.removeAllRanges();
    selection.addRange(range);
    fireEvent.paste(documentBody, {
      clipboardData: {
        /** Supplies safe rich HTML plus plain text for the test-owned native Paste event. @param type - Requested clipboard MIME type. @returns Bounded rich HTML or plain fallback text. */
        getData(type: string): string {
          return type === "text/html"
            ? '<span style="color: rgb(18, 52, 86); background-color: rgb(171, 205, 239)"><span style="color: var(--unsupported)"><strong>Inserted</strong></span><span style="background-color: transparent"></span></span>'
            : "Inserted";
        },
      },
    });
    const pastedParagraph = screen.getByRole("textbox", { name: "Writer document text" });
    expect(pastedParagraph).toHaveTextContent("Inserted");
    expect(pastedParagraph.querySelector("strong")).toHaveTextContent("Inserted");
    expect(pastedParagraph.querySelector('[style*="color: rgb(18, 52, 86)"]')).toHaveTextContent(
      "Inserted",
    );
    expect(
      pastedParagraph.querySelector('[style*="background-color: rgb(171, 205, 239)"]'),
    ).toHaveTextContent("Inserted");
    expect(pastedParagraph).toHaveClass("whitespace-pre-wrap");
    const copied = new Map<string, string>();
    const copiedRange = document.createRange();
    copiedRange.selectNodeContents(pastedParagraph);
    selection.removeAllRanges();
    selection.addRange(copiedRange);
    fireEvent.copy(pastedParagraph, {
      clipboardData: {
        /** Captures the browser clipboard flavors. @param type - MIME type. @param value - Serialized selection. @returns Nothing. */
        setData(type: string, value: string): void {
          copied.set(type, value);
        },
      },
    });
    expect(copied.get("text/html")).toContain("color: #123456");
    expect(copied.get("text/html")).toContain("background-color: #abcdef");
  });

  it("pastes semantic nested lists as separate Writer paragraphs" /** Verifies native rich Paste retains item boundaries, kinds, levels, direct formatting, and one-step undo. @returns Nothing; canonical list projections are asserted. */, function pastesStructuredLists(): void {
    render(<App />);
    const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
    placeWriterCaret(paragraph, 0);
    fireEvent.paste(paragraph, {
      clipboardData: {
        /** Supplies Writer-compatible nested list HTML and its plain fallback. @param type - Requested clipboard MIME type. @returns Structured rich clipboard data or plain lines. */
        getData(type: string): string {
          return type === "text/html"
            ? "<ol><li><strong>First</strong><ul><li>Nested</li></ul></li><li>Second</li></ol>"
            : "1. First\n• Nested\n2. Second";
        },
      },
    });
    const paragraphs = screen.getAllByRole("textbox");
    expect(paragraphs).toHaveLength(3);
    expect(paragraphs[0]).toHaveTextContent("First");
    expect(paragraphs[0]).toHaveAttribute("data-list-kind", "numbered");
    expect(paragraphs[0]).toHaveAttribute("data-list-level", "0");
    expect(paragraphs[0]?.querySelector("strong")).toHaveTextContent("First");
    expect(paragraphs[1]).toHaveTextContent("Nested");
    expect(paragraphs[1]).toHaveAttribute("data-list-kind", "bullet");
    expect(paragraphs[1]).toHaveAttribute("data-list-level", "1");
    expect(paragraphs[2]).toHaveTextContent("Second");
    expect(paragraphs[2]).toHaveAttribute("data-list-kind", "numbered");
    expect(paragraphs[2]).toHaveAttribute("data-list-level", "0");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent("");
  });

  it("keeps the typing caret stable and routes Ctrl/Cmd+A to Writer Select All" /** Verifies immutable input commits preserve a mid-paragraph caret while both platform Select All shortcuts select every Writer paragraph. @returns Nothing; the browser selection and visible paragraph contents are asserted. */, function handlesDocumentSelectionShortcuts(): void {
    render(<App />);
    const firstParagraph = screen.getByRole("textbox", { name: "Writer document text" });
    enterWriterParagraphText(firstParagraph, "Before after");
    placeWriterCaret(firstParagraph, 7);
    beforeInputWriterParagraph(firstParagraph, "insertText", "X");
    expect(window.getSelection()?.getRangeAt(0).startOffset).toBe(8);
    expect(window.getSelection()?.isCollapsed).toBe(true);
    fireEvent.keyDown(firstParagraph, { ctrlKey: true, key: "a" });
    expect(window.getSelection()?.toString()).toContain("Before Xafter");
    fireEvent.keyDown(firstParagraph, { metaKey: true, key: "a" });
    expect(window.getSelection()?.toString()).toContain("Before Xafter");
    placeWriterCaret(firstParagraph, "Before Xafter".length);
    expect(beforeInputWriterParagraph(firstParagraph, "insertParagraph").defaultPrevented).toBe(
      true,
    );
    const secondParagraph = screen.getByRole("textbox", { name: "Writer paragraph 2" });
    enterWriterParagraphText(secondParagraph, "Second paragraph");
    expect(secondParagraph).toHaveFocus();
    fireEvent.keyDown(secondParagraph, { ctrlKey: true, key: "a" });
    expect(window.getSelection()?.toString()).toContain("Before Xafter");
    expect(window.getSelection()?.toString()).toContain("Second paragraph");
  });

  it("prevents unsupported DOM mutation and keeps React as the rendering owner" /**
   * Verifies unsupported browser editing intents cannot replace canonical formatted descendants.
   * @returns Nothing; the model projection remains intact.
   */, function rejectsBrowserOwnedFormattedDeletion(): void {
    render(<App />);
    const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
    enterWriterParagraphText(paragraph, "aBoldz");
    const selection = window.getSelection() as Selection;
    const range = document.createRange();
    range.setStart(paragraph.firstChild as Text, 1);
    range.setEnd(paragraph.firstChild as Text, 5);
    selection.removeAllRanges();
    selection.addRange(range);
    document.dispatchEvent(new Event("selectionchange"));
    fireEvent.click(
      within(screen.getByRole("toolbar", { name: "Writer formatting toolbar" })).getByRole(
        "button",
        { name: "Bold" },
      ),
    );
    const formattedParagraph = screen.getByRole("textbox", { name: "Writer document text" });
    expect(formattedParagraph.querySelector("strong")).toHaveTextContent("Bold");
    expect(beforeInputWriterParagraph(formattedParagraph, "insertTranspose").defaultPrevented).toBe(
      true,
    );
    expect(formattedParagraph.querySelector("strong")).toHaveTextContent("Bold");
  });

  it.each(["run", "paragraph"])(
    "projects direct non-bold and non-italic overrides on a heading %s",
    /** Verifies direct character items can disable effective paragraph defaults. @param scope - Selected text extent. @returns Nothing. */ function projectsNegativeCharacterOverrides(
      scope,
    ): void {
      render(<App />);
      const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
      enterWriterParagraphText(
        paragraph,
        scope === "run" ? "Plain override heading" : "Plain override",
      );
      const styleEntry = within(
        screen.getByRole("toolbar", { name: "Writer formatting toolbar" }),
      ).getByRole("combobox", { name: "Paragraph style" });
      styleEntry.focus();
      fireEvent.change(styleEntry, { target: { value: "Heading 4" } });
      fireEvent.keyDown(styleEntry, { key: "Enter" });
      const styledParagraph = screen.getByRole("textbox", { name: "Writer document text" });
      const range = document.createRange();
      expect(styledParagraph).toHaveStyle({ fontStyle: "italic", fontWeight: "700" });
      if (scope === "run") {
        const text = document.createTreeWalker(styledParagraph, NodeFilter.SHOW_TEXT).nextNode();
        if (!text) throw new Error("Missing heading text");
        range.setStart(text, 0);
        range.setEnd(text, "Plain override".length);
      } else range.selectNodeContents(styledParagraph);
      const selection = window.getSelection() as Selection;
      selection.removeAllRanges();
      selection.addRange(range);
      document.dispatchEvent(new Event("selectionchange"));
      fireEvent.click(
        within(screen.getByRole("toolbar", { name: "Writer formatting toolbar" })).getByRole(
          "button",
          { name: "Bold" },
        ),
      );
      fireEvent.click(
        within(screen.getByRole("toolbar", { name: "Writer formatting toolbar" })).getByRole(
          "button",
          { name: "Italic" },
        ),
      );

      const overriddenParagraph = screen.getByRole("textbox", { name: "Writer document text" });
      if (scope === "paragraph") {
        expect(overriddenParagraph).toHaveAttribute("data-style", "heading-4");
        expect(overriddenParagraph).toHaveStyle({ fontStyle: "normal", fontWeight: "400" });
        expect(overriddenParagraph.querySelector("strong, em")).toBeNull();
        return;
      }
      expect(overriddenParagraph).toHaveStyle({ fontStyle: "italic", fontWeight: "700" });
      expect(overriddenParagraph.querySelector('[style*="font-style: normal"]')).toHaveTextContent(
        "Plain override",
      );
      expect(overriddenParagraph.querySelector('[style*="font-weight: 400"]')).toHaveTextContent(
        "Plain override",
      );
    },
  );

  it("executes beforeinput against SwPaM and deletes complete Unicode graphemes" /** Verifies supported typing and deletion are canceled before DOM mutation while emoji and combining sequences follow Writer character boundaries. @returns Nothing; canonical text and undo cursor behavior are asserted. */, function handlesCanonicalBeforeInput(): void {
    render(<App />);
    const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
    window.getSelection()?.removeAllRanges();
    expect(beforeInputWriterParagraph(paragraph, "insertText", "ignored").defaultPrevented).toBe(
      true,
    );
    expect(paragraph).toHaveTextContent("");
    placeWriterCaret(paragraph, 0);
    expect(beforeInputWriterParagraph(paragraph, "formatBold").defaultPrevented).toBe(true);
    const inserted = beforeInputWriterParagraph(paragraph, "insertText", "👩‍💻e\u0301");
    expect(inserted.defaultPrevented).toBe(true);
    expect(paragraph).toHaveTextContent("👩‍💻é");
    placeWriterCaret(paragraph, "👩‍💻é".length);
    expect(beforeInputWriterParagraph(paragraph, "deleteContentBackward").defaultPrevented).toBe(
      true,
    );
    expect(paragraph).toHaveTextContent("👩‍💻");
    placeWriterCaret(paragraph, "👩‍💻".length);
    beforeInputWriterParagraph(paragraph, "deleteContentBackward");
    expect(paragraph).toHaveTextContent("");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(paragraph).toHaveTextContent("👩‍💻");
  });

  it("keeps IME updates temporary and commits composition as one undo unit" /** Mirrors LibreOffice extended text input: transient composition stays outside SwDoc and only EndExtTextInput creates history. @returns Nothing; pre-commit state and single-step undo are asserted. */, function commitsOneCompositionAction(): void {
    render(<App />);
    const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
    placeWriterCaret(paragraph, 0);
    fireEvent.compositionStart(paragraph);
    fireEvent.compositionUpdate(paragraph, { data: "にほ" });
    expect(screen.getByRole("button", { name: "Undo" })).toBeDisabled();
    fireEvent.compositionEnd(paragraph, { data: "日本" });
    expect(
      beforeInputWriterParagraph(paragraph, "insertFromComposition", "日本").defaultPrevented,
    ).toBe(true);
    fireEvent.input(paragraph, { inputType: "insertFromComposition" });
    expect(paragraph).toHaveTextContent("日本");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(paragraph).toHaveTextContent("");
    expect(screen.getByRole("button", { name: "Undo" })).toBeDisabled();
    placeWriterCaret(paragraph, 0);
    expect(beforeInputWriterParagraph(paragraph, "deleteCompositionText").defaultPrevented).toBe(
      false,
    );
    window.getSelection()?.removeAllRanges();
    fireEvent.compositionStart(paragraph);
    fireEvent.compositionUpdate(paragraph, { data: "cancelled" });
    expect(
      beforeInputWriterParagraph(paragraph, "insertCompositionText", "cancelled").defaultPrevented,
    ).toBe(false);
    fireEvent.compositionEnd(paragraph, { data: "" });
    expect(paragraph).toHaveTextContent("");
    fireEvent.click(screen.getByRole("button", { name: "Redo" }));
    expect(paragraph).toHaveTextContent("日本");
    window.getSelection()?.removeAllRanges();
    document.dispatchEvent(new Event("selectionchange"));
  });

  it("groups adjacent typing and deletion at LibreOffice undo boundaries" /**
   * Verifies SwUndoInsert/SwUndoDelete-compatible word, delimiter, and Backspace grouping in the snapshot adapter.
   * @returns Nothing; each Undo restores the preceding semantic input group.
   */, function groupsWriterTypingHistory(): void {
    render(<App />);
    const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
    for (const text of ["a", "b", "c", " ", "d", "e", "f"])
      beforeInputWriterParagraph(paragraph, "insertText", text);
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(paragraph.textContent).toBe("abc ");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(paragraph).toHaveTextContent("abc");
    placeWriterCaret(paragraph, 3);
    beforeInputWriterParagraph(paragraph, "deleteContentBackward");
    beforeInputWriterParagraph(paragraph, "deleteContentBackward");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(paragraph).toHaveTextContent("abc");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(paragraph).toHaveTextContent("");

    for (const text of ["a", "b", "c"]) beforeInputWriterParagraph(paragraph, "insertText", text);
    placeWriterCaret(paragraph, 0);
    beforeInputWriterParagraph(paragraph, "deleteContentForward");
    beforeInputWriterParagraph(paragraph, "deleteContentForward");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(paragraph).toHaveTextContent("abc");
    enterWriterParagraphText(paragraph, "ac");
    placeWriterCaret(paragraph, 1);
    beforeInputWriterParagraph(paragraph, "insertText", "x ");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(paragraph).toHaveTextContent("ac");
  });

  it("creates and focuses an adjacent Writer paragraph through Enter" /** Verifies Enter splits text at a caret, inherits formatting, distinguishes modified Enter actions, and retains undo/redo. @returns Nothing; assertions cover the browser-visible paragraph-break flow. */, function createsParagraphThroughEnter(): void {
    render(<App />);

    const firstParagraph = screen.getByRole("textbox", { name: "Writer document text" });
    enterWriterParagraphText(firstParagraph, "Before after");
    const styleEntry = within(
      screen.getByRole("toolbar", { name: "Writer formatting toolbar" }),
    ).getByRole("combobox", { name: "Paragraph style" });
    styleEntry.focus();
    fireEvent.change(styleEntry, { target: { value: "Heading 1" } });
    fireEvent.keyDown(styleEntry, { key: "Enter" });
    fireEvent.click(
      within(screen.getByRole("toolbar", { name: "Writer formatting toolbar" })).getByRole(
        "button",
        { name: "Center" },
      ),
    );
    firstParagraph.focus();
    placeWriterCaret(firstParagraph, 0);
    beforeInputWriterParagraph(firstParagraph, "deleteContentBackward");
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    window.getSelection()?.removeAllRanges();
    fireEvent.keyDown(firstParagraph, { key: "Enter" });
    const getSelection = vi.spyOn(window, "getSelection").mockReturnValue(null);
    fireEvent.keyDown(firstParagraph, { key: "Enter" });
    getSelection.mockRestore();
    const outsideParagraph = document.createElement("p");
    outsideParagraph.textContent = "Outside Writer";
    document.body.append(outsideParagraph);
    placeWriterCaret(outsideParagraph, 1);
    fireEvent.keyDown(firstParagraph, { key: "Enter" });
    outsideParagraph.remove();
    firstParagraph.focus();
    placeWriterCaret(firstParagraph, 7);
    expect(beforeInputWriterParagraph(firstParagraph, "insertParagraph").defaultPrevented).toBe(
      true,
    );

    const secondParagraph = screen.getByRole("textbox", { name: "Writer paragraph 2" });
    expect(firstParagraph).toHaveTextContent("Before");
    expect(secondParagraph).toHaveTextContent("after");
    expect(secondParagraph).toHaveFocus();
    expect(secondParagraph).toHaveStyle({
      fontSize: "18pt",
      fontStyle: "normal",
      fontWeight: "700",
    });
    expect(
      within(screen.getByRole("toolbar", { name: "Writer formatting toolbar" })).getByLabelText(
        "Paragraph style",
      ),
    ).toHaveValue("Heading 1");
    expect(Number(secondParagraph.style.lineHeight)).toBeCloseTo(1.15);
    expect(secondParagraph).toHaveStyle({ textAlign: "center" });
    expect(
      within(screen.getByRole("complementary", { name: "Writer properties sidebar" })).getByRole(
        "combobox",
        { name: "Paragraph style" },
      ),
    ).toHaveValue("Heading 1");
    firstParagraph.focus();
    placeWriterCaret(firstParagraph, 1);
    fireEvent.keyDown(firstParagraph, { key: "Delete" });
    expect(screen.getAllByRole("textbox")).toHaveLength(2);
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Select All" }));
    expect(window.getSelection()?.toString()).toContain("Before");
    expect(window.getSelection()?.toString()).toContain("after");
    fireEvent.keyDown(secondParagraph, { key: "Escape" });
    fireEvent.keyDown(secondParagraph, { key: "Enter", shiftKey: true });
    expect(secondParagraph.textContent).toBe("after\n");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(secondParagraph.textContent).toBe("after");
    for (const modifiers of [{ altKey: true }, { ctrlKey: true }, { metaKey: true }]) {
      secondParagraph.focus();
      placeWriterCaret(secondParagraph, 5);
      fireEvent.keyDown(secondParagraph, { key: "Enter", ...modifiers });
      const third = screen.getByRole("textbox", { name: "Writer paragraph 3" });
      expect(third).toHaveFocus();
      expect(third.closest("[data-writer-page]")).toHaveAttribute(
        "data-writer-page",
        "altKey" in modifiers ? "1" : "2",
      );
      expect(third.textContent).toBe("");
      fireEvent.click(screen.getByRole("button", { name: "Undo" }));
      expect(third).not.toBeInTheDocument();
      expect(secondParagraph.textContent).toBe("after");
    }
    expect(screen.getAllByRole("textbox")).toHaveLength(2);
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.queryByRole("textbox", { name: "Writer paragraph 2" })).not.toBeInTheDocument();
    fireEvent.click(screen.getByRole("button", { name: "Redo" }));
    const restoredSecondParagraph = screen.getByRole("textbox", { name: "Writer paragraph 2" });
    expect(restoredSecondParagraph).toHaveTextContent("after");
    restoredSecondParagraph.focus();
    placeWriterCaret(restoredSecondParagraph, 0);
    beforeInputWriterParagraph(restoredSecondParagraph, "deleteContentBackward");
    expect(restoredSecondParagraph).toHaveTextContent("after");
    beforeInputWriterParagraph(restoredSecondParagraph, "deleteContentBackward");
    expect(screen.queryByRole("textbox", { name: "Writer paragraph 2" })).not.toBeInTheDocument();
    expect(firstParagraph).toHaveTextContent("Before after");
    expect(firstParagraph).toHaveFocus();
    expect(window.getSelection()?.getRangeAt(0).startOffset).toBe("Before ".length);
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.getByRole("textbox", { name: "Writer paragraph 2" })).toHaveTextContent("after");
    firstParagraph.focus();
    placeWriterCaret(firstParagraph, 7);
    beforeInputWriterParagraph(firstParagraph, "deleteContentForward");
    expect(screen.queryByRole("textbox", { name: "Writer paragraph 2" })).not.toBeInTheDocument();
    expect(firstParagraph).toHaveTextContent("Before after");
    expect(firstParagraph).toHaveFocus();
    placeWriterCaret(firstParagraph, "Before after".length);
    beforeInputWriterParagraph(firstParagraph, "deleteContentForward");
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    expect(firstParagraph).toHaveTextContent("Before after");
  });

  it("intercepts native Cut and Paste without allowing browser contenteditable mutation" /** Verifies one same-paragraph selection transfers rich MIME data, deletes only after Cut, restores semantic direct formatting on Paste, and remains reversible. @returns Nothing; bounded browser clipboard transitions are asserted. */, function handlesNativeClipboardEditing(): void {
    render(<App />);
    const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
    const emptyCutClipboardData = { getData: vi.fn(), setData: vi.fn() };
    window.getSelection()?.removeAllRanges();
    fireEvent.cut(paragraph, { clipboardData: emptyCutClipboardData });
    expect(emptyCutClipboardData.setData).not.toHaveBeenCalled();
    enterWriterParagraphText(paragraph, "Cut me");
    const selection = window.getSelection() as Selection;
    const cutRange = document.createRange();
    cutRange.selectNodeContents(paragraph);
    selection.removeAllRanges();
    selection.addRange(cutRange);
    const cutClipboardData = { getData: vi.fn(), setData: vi.fn() };
    fireEvent.cut(paragraph, { clipboardData: cutClipboardData });
    expect(cutClipboardData.setData).toHaveBeenNthCalledWith(
      1,
      "text/html",
      expect.stringContaining("Cut me"),
    );
    expect(cutClipboardData.setData).toHaveBeenNthCalledWith(2, "text/plain", "Cut me");
    expect(paragraph).toHaveTextContent("");
    const cutParagraph = screen.getByRole("textbox", { name: "Writer document text" });
    fireEvent.paste(cutParagraph, {
      clipboardData: {
        getData: vi.fn(
          /** Supplies test-owned HTML and plain-text MIME values for native Writer Paste. @param type - Requested clipboard MIME type. @returns Rich Writer markup for HTML or visible plain text otherwise. */
          function getClipboardData(type: string): string {
            return type === "text/html" ? "<strong>Pasted</strong>" : "Pasted";
          },
        ),
      },
    });
    const pastedParagraph = screen.getByRole("textbox", { name: "Writer document text" });
    expect(pastedParagraph).toHaveTextContent("Pasted");
    expect(pastedParagraph.querySelector("strong")).toHaveTextContent("Pasted");
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent("");
    fireEvent.click(screen.getByRole("button", { name: "Redo" }));
    const restoredParagraph = screen.getByRole("textbox", { name: "Writer document text" });
    expect(restoredParagraph.querySelector("strong")).toHaveTextContent("Pasted");
    fireEvent.paste(restoredParagraph, {
      clipboardData: {
        /** Supplies no MIME text for the deterministic empty-Paste feedback branch. @returns Empty clipboard value. */
        getData: (): string => "",
      },
    });
    expect(restoredParagraph).toHaveTextContent("Pasted");
    expect(screen.queryByText("Clipboard has no text to paste.")).not.toBeInTheDocument();
  });

  it("routes native drag formats and drop insertion through the Writer transfer boundary", /** Verifies native drag events stay model-owned. @returns Nothing. */ function handlesNativeDragAndDrop(): void {
    render(<App />);
    const paragraph = screen.getByRole("textbox", { name: "Writer document text" });
    const documentBody = screen.getByRole("article", { name: "Writer document body" });
    enterWriterParagraphText(paragraph, "Dragged");
    const range = document.createRange();
    range.selectNodeContents(paragraph);
    const selection = window.getSelection() as Selection;
    selection.removeAllRanges();
    selection.addRange(range);
    const values = new Map<string, string>();
    const dataTransfer = {
      getData:
        /** Reads one fixture MIME value. @param type - MIME type. @returns Stored value or empty text. */ (
          type: string,
        ): string => values.get(type) ?? "",
      /** Stores one fixture MIME value. @param type - MIME type. @param value - Transfer value. @returns Nothing. */
      setData: (type: string, value: string): void => {
        values.set(type, value);
      },
    } as DataTransfer;
    fireEvent.dragStart(paragraph, { dataTransfer });
    expect(values.get("text/plain")).toBe("Dragged");
    expect(values.get("text/html")).toContain("Dragged");
    expect(fireEvent.dragOver(documentBody, { dataTransfer })).toBe(false);
    expect(fireEvent.drop(documentBody, { clientX: 0, clientY: 0, dataTransfer })).toBe(false);
    expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent(
      "Dragged",
    );
  });

  it("uses one editing host and deletes a cross-paragraph SwPaM through beforeinput" /** Verifies paragraph projections inherit one contenteditable root and canonical deletion joins selected nodes in one undo unit. @returns Nothing. */, function deletesCrossParagraphSelection(): void {
    render(<App />);
    const editingHost = screen.getByRole("article", { name: "Writer document body" });
    const first = screen.getByRole("textbox", { name: "Writer document text" });
    expect(editingHost).toHaveAttribute("contenteditable", "true");
    expect(first).not.toHaveAttribute("contenteditable");
    fireEvent.focus(editingHost);
    enterWriterParagraphText(first, "First");
    expect(editingHost).not.toHaveAttribute("data-writer-fallback-count");
    placeWriterCaret(first, first.textContent.length);
    beforeInputWriterParagraph(first, "insertParagraph");
    const second = screen.getByRole("textbox", { name: "Writer paragraph 2" });
    enterWriterParagraphText(second, "Second");
    const range = document.createRange();
    range.setStart(first.firstChild as Text, 2);
    range.setEnd(second.firstChild as Text, 3);
    const selection = window.getSelection() as Selection;
    selection.removeAllRanges();
    selection.addRange(range);
    expect(beforeInputWriterParagraph(second, "deleteContentBackward").defaultPrevented).toBe(true);
    expect(screen.getAllByRole("textbox")).toHaveLength(1);
    expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent(
      "Fiond",
    );
    fireEvent.click(screen.getByRole("button", { name: "Undo" }));
    expect(screen.getAllByRole("textbox")).toHaveLength(2);
    expect(screen.getByRole("textbox", { name: "Writer document text" })).toHaveTextContent(
      "First",
    );
    expect(screen.getByRole("textbox", { name: "Writer paragraph 2" })).toHaveTextContent("Second");
  });
});

it("removes the floating frame on a replaced middle paragraph and restores it on Undo", /** Exercises the native browser edit intent on a real document selection. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const doc = session.docShell.GetDoc();
  const shell = session.view.GetWrtShell();
  shell.Insert("foo");
  shell.SplitNode();
  const anchor = new SwPosition(shell.GetActiveParagraph(), 0, "anchor", "before");
  shell.SplitNode();
  shell.Insert("end");
  const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
  try {
    const frame = MakeFlySection(doc, RndStdIds.FLY_AT_CHAR, anchor, items);
    const section = frame.GetContent().GetContentIdx()?.GetNode();
    if (!section) throw new Error("Expected a floating text section");
    doc.nodes
      .at(section.GetIndex() + 1)
      .GetTextNode()
      ?.SetText("Floating story");
  } finally {
    anchor.Dispose();
    items.Dispose();
  }

  const workbench = render(<WriterWorkbench isActive view={session.view} />);
  try {
    const editor = within(screen.getByRole("article", { name: "Writer document body" }));
    const first = editor.getByText("foo", { exact: true });
    const last = editor.getByText("end", { exact: true });
    const start = first.firstChild;
    const end = last.firstChild;
    if (!start || !end) throw new Error("Expected visible paragraph text");
    const range = document.createRange();
    range.setStart(start, 3);
    range.setEnd(end, 3);
    const selection = window.getSelection();
    selection?.removeAllRanges();
    selection?.addRange(range);
    expect(screen.getByText("Floating story", { exact: true })).toBeInTheDocument();
    expect(beforeInputWriterParagraph(first, "insertText", "bar").defaultPrevented).toBe(true);
    expect(editor.getByText("foobar", { exact: true })).toBeInTheDocument();
    expect(screen.queryByText("Floating story", { exact: true })).toBeNull();
    fireEvent.keyDown(window, { key: "z", ctrlKey: true });
    expect(editor.getByText("foo", { exact: true })).toBeInTheDocument();
    expect(editor.getByText("end", { exact: true })).toBeInTheDocument();
    expect(screen.getByText("Floating story", { exact: true })).toBeInTheDocument();
  } finally {
    workbench.unmount();
    session.view.Close();
  }
});
