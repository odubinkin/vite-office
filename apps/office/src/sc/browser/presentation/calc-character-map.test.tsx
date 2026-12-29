/** @fileoverview Calc's pinned character picker, toolbar history and EditShell insertion commands. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import {
  readCharacterList,
  writeCharacterList,
} from "../../../sfx2/browser/control/charmapcontainer";
import { ScAddress } from "../../inc/address";
import { ScInputMode } from "../../inc/global";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { setCellInputSelection } from "./cell-input-selection";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;

afterEach(
  /** Resets the tested frame and shared character history. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
    localStorage.removeItem("org.openoffice.Office.Common/RecentCharacters");
    localStorage.removeItem("org.openoffice.Office.Common/FavoriteCharacters");
  },
);

/** Mounts the real Calc dispatcher and workbench. @returns The session. */
function mount() {
  session = createCalcSession();
  render(<CalcWorkbench {...session} />);
  return session;
}

it("opens the full picker from the toolbar and inserts on the worksheet in the chosen font", /** Verifies real picker input, recent history, native edit startup and commit. @returns Completion. */ async () => {
  const { controller } = mount();
  fireEvent.click(screen.getByRole("button", { name: "Symbol" }));
  const popup = within(screen.getByRole("dialog", { name: "Symbol" }));
  expect(popup.getByRole("group", { name: "No Recent Characters" })).toBeInTheDocument();
  fireEvent.click(popup.getByRole("button", { name: "More Characters…" }));
  const picker = within(screen.getByRole("dialog", { name: "Special Characters" }));
  fireEvent.change(picker.getByRole("textbox", { name: "Hexadecimal" }), {
    target: { value: "A9" },
  });
  const font = picker.getByRole("combobox", { name: "Font" });
  const family = (font as HTMLSelectElement).value;
  await act(
    /** Accepts the insert action and starts Calc native input. @returns Completion. */ async () => {
      fireEvent.click(picker.getByRole("button", { name: "Insert" }));
    },
  );
  expect(controller.Input()).toBe("©");
  expect(controller.mode).toBe(ScInputMode.SC_INPUT_TYPE);
  expect(readCharacterList("recent")).toEqual([{ character: "©", font: family }]);
  act(
    /** Commits the typed cell. @returns Nothing. */ () => {
      expect(controller.Commit()).toBe(true);
    },
  );
  expect(cellPresentation(controller.shell.GetDocument(), new ScAddress()).text).toBe("©");
});

it("inserts a toolbar favorite into the active rich selection with its saved font", /** Verifies the original Symbols and FontName payload over the live EditEngine selection. @returns Completion. */ async () => {
  writeCharacterList("favorite", [{ character: "😀", font: "Liberation Mono" }]);
  const { controller } = mount();
  act(
    /** Opens a browser input selection inside longer text. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "left middle right");
      controller.SetInputSelection(5, 11);
    },
  );
  fireEvent.click(screen.getByRole("button", { name: "Symbol" }));
  const popup = within(screen.getByRole("dialog", { name: "Symbol" }));
  await act(
    /** Dispatches the stored character and font directly. @returns Completion. */ async () => {
      fireEvent.click(popup.getByRole("button", { name: "😀 — Liberation Mono" }));
    },
  );
  expect(controller.Input()).toBe("left 😀 right");
  expect(controller.inputSelection).toEqual([7, 7]);
  act(
    /** Commits the original edit view. @returns Nothing. */ () => {
      expect(controller.Commit()).toBe(true);
    },
  );
  const saved = await writeOdsDocument(controller.shell.GetDocument());
  const reopened = await readOdsDocument(saved);
  try {
    expect(cellPresentation(reopened, new ScAddress()).textRuns).toEqual([
      {
        start: 5,
        end: 7,
        family: { 1: "Liberation Mono", 2: "Liberation Mono", 3: "Liberation Mono" },
      },
    ]);
  } finally {
    reopened.Dispose();
  }
});

it("replaces a selection once and rejects a restarted edit in the character picker", /** Checks live dispatch and stale input generation guards. @returns Completion. */ async () => {
  const { controller } = mount();
  act(
    /** Starts native edit mode. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "abcd");
    },
  );
  const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
  setCellInputSelection(editor, [1, 3]);
  fireEvent.contextMenu(editor);
  const popup = within(screen.getByRole("menu", { name: "Calc cell edit context menu" }));
  fireEvent.click(popup.getByRole("menuitem", { name: "Symbol" }));
  const dialog = within(screen.getByRole("dialog", { name: "Special Characters" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Hexadecimal" }), {
    target: { value: "41" },
  });
  fireEvent.keyDown(dialog.getByRole("button", { name: "U+0041" }), { key: " " });
  expect(controller.Input()).toBe("aAd");
  fireEvent.doubleClick(dialog.getByRole("button", { name: "U+0042" }));
  expect(controller.Input()).toBe("aABd");
  act(
    /** Restarts an identical edit behind the picker. @returns Nothing. */ () => {
      controller.Cancel();
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "aABd");
    },
  );
  fireEvent.doubleClick(dialog.getByRole("button", { name: "U+0043" }));
  expect(controller.Input()).toBe("aABd");
  expect(
    readCharacterList("recent").map(
      /** Reads the stored symbol. @param entry - Recent character. @returns Symbol. */ (entry) =>
        entry.character,
    ),
  ).toEqual(["B", "A"]);
  await act(
    /** Closes the picker. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    },
  );
});

it("opens Symbol from the cell edit popup and cancels with the selection intact", /** Exercises the source celledit placement and native modal cancellation. @returns Completion. */ async () => {
  const { controller } = mount();
  act(
    /** Starts native edit mode. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "abcd");
    },
  );
  const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
  setCellInputSelection(editor, [1, 3]);
  fireEvent.contextMenu(editor);
  const popup = within(screen.getByRole("menu", { name: "Calc cell edit context menu" }));
  fireEvent.click(popup.getByRole("menuitem", { name: "Symbol" }));
  const dialog = within(screen.getByRole("dialog", { name: "Special Characters" }));
  await act(
    /** Dismisses the original native character request. @returns Completion. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    },
  );
  expect(controller.Input()).toBe("abcd");
  expect(controller.inputSelection).toEqual([1, 3]);
});

it("enables all eight formatting marks only in the original EditShell and inserts their exact values", /** Verifies native dispatch state and original insertion order over the live input line. @returns Nothing. */ () => {
  const { controller, frame } = mount();
  const dispatcher = frame.GetDispatcher();
  const commands = [
    ".uno:InsertNonBreakingSpace",
    ".uno:InsertHardHyphen",
    ".uno:InsertSoftHyphen",
    ".uno:InsertNarrowNobreakSpace",
    ".uno:InsertZWSP",
    ".uno:InsertWJ",
    ".uno:InsertLRM",
    ".uno:InsertRLM",
  ];
  for (const command of commands) expect(dispatcher.QueryState(command).enabled).toBe(false);
  act(
    /** Starts formula-line input and selects its middle word. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TOP, "a selected b");
      controller.SetInputSelection(2, 10);
      for (const command of commands) {
        expect(dispatcher.QueryState(command).enabled).toBe(true);
        expect(dispatcher.Execute(command).status).toBe("executed");
      }
    },
  );
  expect(controller.Input()).toBe("a \u00a0\u2011\u00ad\u202f\u200b\u2060\u200e\u200f b");
});

it("edits the shared favorite list from the toolbar popup", /** Covers native contextual remove, persistent history, and focus handoff. @returns Nothing. */ () => {
  writeCharacterList("favorite", [
    { character: "Ω", font: "Liberation Serif" },
    { character: "Σ", font: "Liberation Serif" },
  ]);
  mount();
  fireEvent.click(screen.getByRole("button", { name: "Symbol" }));
  const popup = within(screen.getByRole("dialog", { name: "Symbol" }));
  fireEvent.contextMenu(popup.getByRole("button", { name: "Ω — Liberation Serif" }));
  fireEvent.click(popup.getByRole("menuitem", { name: "Remove" }));
  expect(popup.queryByRole("button", { name: "Ω — Liberation Serif" })).toBeNull();
  expect(readCharacterList("favorite")).toEqual([{ character: "Σ", font: "Liberation Serif" }]);
  expect(popup.getByRole("button", { name: "More Characters…" })).toHaveFocus();
});
