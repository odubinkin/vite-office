/** @fileoverview Calc edit clipboard commands, native text ownership and browser transfer. */
import { readFileSync } from "node:fs";
import { act, fireEvent, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import * as FieldType from "../../../offapi/com/sun/star/text/textfield/Type";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress } from "../../inc/address";
import { ScInputMode } from "../../inc/global";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import { cellPresentation } from "../editor/cell-input";
import { readSelection, setCellInputSelection } from "./cell-input-selection";

const { mount, transfer, browserClipboard } = createCalcClipboardFixture();

/** Reads the active grid text editor. @returns Browser editor. */
function editor(): HTMLElement {
  return screen.getByRole("textbox", { name: "Edit cell A1" });
}

it("copies and pastes the native formatted substring through browser events after the original edit closes", /** Exercises detached EditEngine ownership and the incoming insertion selection. @returns Nothing. */ () => {
  const controller = mount();
  const workbook = controller.shell.GetDocument();
  const clipboard = transfer();
  act(
    /** Formats one native cell-edit selection. @returns Nothing. */ () => {
      controller.SetFontSize(18);
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "abcd");
      controller.SetInputSelection(1, 3);
      controller.SetCharacterFormat("bold", true);
    },
  );
  setCellInputSelection(editor(), [1, 3]);
  expect(fireEvent.copy(editor(), { clipboardData: clipboard })).toBe(false);
  expect(clipboard.getData("text/plain")).toBe("bc");
  act(
    /** Closes the originating draft before starting a new edit. @returns Nothing. */ () => {
      controller.Cancel();
      controller.SetFontSize(10);
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "xy");
      controller.SetInputSelection(1, 1);
    },
  );
  setCellInputSelection(editor(), [1, 1]);
  expect(fireEvent.paste(editor(), { clipboardData: clipboard })).toBe(false);
  expect(controller.Input()).toBe("xbcy");
  expect(readSelection(editor())).toEqual([3, 3]);
  const line = within(editor()).getByText("bc");
  expect(line).toHaveStyle({ fontWeight: "700" });
  expect(Number.parseFloat(line.style.fontSize)).toBeCloseTo(18, 1);
  act(
    /** Commits from the original input view. @returns Nothing. */ () => {
      expect(controller.Commit()).toBe(true);
    },
  );
  expect(cellPresentation(workbook, new ScAddress()).textRuns).toMatchObject([
    { start: 1, end: 3 },
  ]);
});

it("runs Cut from the cell-edit context menu only after clipboard success", /** Uses the native dispatcher and a controllable browser write. @returns Completion. */ async () => {
  const clipboard = browserClipboard();
  const controller = mount();
  act(
    /** Opens a plain cell draft. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "abcdef");
    },
  );
  setCellInputSelection(editor(), [1, 4]);
  fireEvent.contextMenu(editor());
  const menu = within(screen.getByRole("menu", { name: "Calc cell edit context menu" }));
  await act(
    /** Runs the pending clipboard command. @returns Completion. */ async () => {
      fireEvent.click(menu.getByRole("menuitem", { name: "Cut" }));
    },
  );
  expect(clipboard.writeText).toHaveBeenCalledWith("bcd");
  expect(controller.Input()).toBe("aef");
  expect(controller.inputSelection).toEqual([1, 1]);
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_TABLE);
  expect(controller.shell.GetDocument().GetRefCellValue(new ScAddress()).isEmpty()).toBe(true);
  fireEvent.contextMenu(editor());
  const popup = within(screen.getByRole("menu", { name: "Calc cell edit context menu" }));
  await act(
    /** Restores the last browser clipboard text through the same edit popup. @returns Completion. */ async () => {
      fireEvent.click(popup.getByRole("menuitem", { name: "Paste" }));
    },
  );
  expect(controller.Input()).toBe("abcdef");
});

it("retains selected text when the browser cannot write the cut clipboard", /** Exercises write failure without removing source text. @returns Completion. */ async () => {
  const clipboard = browserClipboard();
  clipboard.writeText.mockRejectedValueOnce(new Error("Clipboard write denied."));
  const controller = mount();
  act(
    /** Prepares the actual source text selection. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "abcdef");
    },
  );
  setCellInputSelection(editor(), [1, 4]);
  fireEvent.contextMenu(editor());
  const cut = within(screen.getByRole("menu", { name: "Calc cell edit context menu" })).getByRole(
    "menuitem",
    { name: "Cut" },
  );
  await act(
    /** Attempts the native Cut command and waits for the failed transfer. @returns Completion. */ async () => {
      fireEvent.click(cut);
    },
  );
  expect(controller.Input()).toBe("abcdef");
  expect(controller.inputSelection).toEqual([1, 4]);
});

it("offers only edit formats in Paste Special and projects formula-line paste onto one line", /** Exercises rich and plain format admission and original formula-line newline handling. @returns Completion. */ async () => {
  const clipboard = transfer();
  browserClipboard(clipboard);
  const controller = mount();
  act(
    /** Creates source formatting inside the cell. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "one\ntwo");
      controller.SetInputSelection(0, 7);
      controller.SetCharacterFormat("bold", true);
    },
  );
  fireEvent.copy(editor(), { clipboardData: clipboard });
  act(
    /** Starts a new target edit without rich-text formatting. @returns Nothing. */ () => {
      controller.Cancel();
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "target");
      controller.SetInputSelection(0, 6);
    },
  );
  await act(
    /** Requests the original edit format chooser by accelerator. @returns Completion. */ async () => {
      fireEvent.keyDown(editor(), { key: "V", ctrlKey: true, shiftKey: true });
    },
  );
  const chooser = within(screen.getByRole("dialog", { name: "Paste Special" }));
  expect(chooser.getByRole("option", { name: "Formatted Text" })).toBeVisible();
  expect(chooser.queryByRole("option", { name: "Use text import dialog" })).toBeNull();
  await act(
    /** Cancels the format chooser while retaining the original selection. @returns Completion. */ async () => {
      fireEvent.click(chooser.getByRole("button", { name: "Cancel" }));
    },
  );
  expect(controller.Input()).toBe("target");
  expect(controller.inputSelection).toEqual([0, 6]);
  await act(
    /** Reopens Paste Special while the same edit is still active. @returns Completion. */ async () => {
      fireEvent.keyDown(editor(), { key: "V", ctrlKey: true, shiftKey: true });
    },
  );
  await act(
    /** Accepts the default plain format. @returns Completion. */ async () => {
      fireEvent.click(
        within(screen.getByRole("dialog", { name: "Paste Special" })).getByRole("button", {
          name: "OK",
        }),
      );
    },
  );
  expect(controller.Input()).toBe("one\ntwo");
  expect(controller.GetCharacterState("bold")).toBe(false);

  act(
    /** Starts a formula-line replacement. @returns Nothing. */ () => {
      controller.Cancel();
      controller.StartInput(ScInputMode.SC_INPUT_TOP, "ab");
      controller.SetInputSelection(1, 1);
    },
  );
  const formula = screen.getByRole("textbox", { name: "Input line" });
  fireEvent.paste(formula, { clipboardData: transfer("X\r\nY\rZ\nQ") });
  expect(controller.Input()).toBe("aX Y Z Qb");
  expect(controller.inputSelection).toEqual([8, 8]);
});

it("preserves fields from native selection and discards a paste after the edit generation changes", /** Exercises native inline field identity and pending clipboard rejection. @returns Completion. */ async () => {
  const fixture = await readOdsDocument(
    new Uint8Array(
      readFileSync("../../vendor/libreoffice-reference/sc/qa/unit/data/ods/rich-text-cells.ods"),
    ),
  );
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const clipboard = transfer();
  try {
    const rich = fixture.GetRefCellValue(new ScAddress(0, 5, 0)).getEditText();
    assert(rich);
    act(
      /** Starts the original URL field draft. @returns Nothing. */ () => {
        doc.SetEditText(new ScAddress(), rich.Clone());
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
        controller.SetInputSelection(0, controller.Input().length);
      },
    );
    fireEvent.copy(editor(), { clipboardData: clipboard });
    act(
      /** Captures a new source workbook draft at the same position. @returns Nothing. */ () => {
        controller.Cancel();
        controller.StartInput(ScInputMode.SC_INPUT_TABLE, "start ");
      },
    );
    fireEvent.paste(editor(), { clipboardData: clipboard });
    act(
      /** Stores the native inline field in the accepted text object. @returns Nothing. */ () => {
        expect(controller.Commit()).toBe(true);
      },
    );
    expect(doc.GetRefCellValue(new ScAddress()).getEditText()?.HasField(FieldType.URL)).toBe(true);

    const remote = browserClipboard();
    let resolveRead: ((text: string) => void) | undefined;
    remote.readText.mockImplementationOnce(
      /** Suspends the ordinary browser read until the test changes the edit. @returns Clipboard promise. */ () =>
        new Promise(
          /** Records the active read completion. @param resolve - Clipboard response. @returns Nothing. */ (
            resolve,
          ) => {
            resolveRead = resolve;
          },
        ),
    );
    act(
      /** Starts a new target for a delayed browser read. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
      },
    );
    fireEvent.contextMenu(editor());
    fireEvent.click(
      within(screen.getByRole("menu", { name: "Calc cell edit context menu" })).getByRole(
        "menuitem",
        { name: "Paste" },
      ),
    );
    await waitFor(
      /** Waits for the actual asynchronous clipboard read to be requested. @returns Nothing. */ () =>
        expect(resolveRead).toBeDefined(),
    );
    await act(
      /** Replaces the generation before satisfying the clipboard read. @returns Completion. */ async () => {
        controller.Cancel();
        controller.StartInput(ScInputMode.SC_INPUT_TABLE, "unrelated");
        assert(resolveRead);
        resolveRead("stale");
      },
    );
    expect(controller.Input()).toBe("unrelated");
  } finally {
    fixture.Dispose();
  }
});

it("ports tdf67346 copy from the focused input line, paste into the grid and undo", /** Moves focus through the native accelerator and transfers the displayed source text. @returns Nothing. */ () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const grid = screen.getByRole("grid");
  act(
    /** Enters the original test word. @returns Nothing. */ () => {
      controller.EnterString("Apple");
    },
  );
  fireEvent.keyDown(grid, { key: "F2", ctrlKey: true, shiftKey: true });
  const line = screen.getByRole<HTMLTextAreaElement>("textbox", { name: "Input line" });
  expect(line).toHaveFocus();
  expect(line.selectionStart).toBe(5);
  line.select();
  const clipboard = transfer();
  expect(fireEvent.copy(line, { clipboardData: clipboard })).toBe(false);
  expect(clipboard.getData("text/plain")).toBe("Apple");
  fireEvent.keyDown(line, { key: "Escape" });
  act(
    /** Selects the destination cell. @returns Nothing. */ () => {
      controller.Select(0, 1);
    },
  );
  expect(fireEvent.paste(grid, { clipboardData: clipboard })).toBe(false);
  expect(screen.getByRole("textbox", { name: "Input line" })).toHaveValue("Apple");
  fireEvent.keyDown(grid, { key: "z", ctrlKey: true });
  expect(screen.getByRole("textbox", { name: "Input line" })).toHaveValue("");
  expect(cellPresentation(doc, new ScAddress()).text).toBe("Apple");
});
