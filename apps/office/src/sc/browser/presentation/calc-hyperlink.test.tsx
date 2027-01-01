/** @fileoverview Native Calc hyperlink dialog and URL field lifecycles through the active worksheet frame. */
import { act, fireEvent, screen, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { SvxURLField } from "../../../editeng/source/items/flditem";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { createCalcClipboardFixture } from "../../../test/calc-clipboard-fixture";
import { ScAddress } from "../../inc/address";
import { ScInputMode } from "../../inc/global";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { cellPresentation } from "../editor/cell-input";
import { CalcHyperlinkWorkflow } from "../workflows/calc-hyperlink-workflow";
import { setCellInputSelection } from "./cell-input-selection";

const { mount, grid, browserClipboard, select } = createCalcClipboardFixture();
const position = new ScAddress();

/** Gets the original hyperlink dialog client. @returns Scoped dialog queries. */
function dialog() {
  return within(screen.getByRole("dialog", { name: "Hyperlink" }));
}

/** Opens the native slot through the focused grid or cell editor. @param focus - Keyboard target. @returns Nothing. */
function openDialog(focus = grid()): void {
  fireEvent.keyDown(focus, { key: "k", ctrlKey: true });
}

/** Enters the link and optionally changes the visible text. @param url - Destination. @param label - Optional displayed name. @returns Completion. */
async function accept(url: string, label?: string): Promise<void> {
  fireEvent.change(dialog().getByRole("textbox", { name: "Link" }), { target: { value: url } });
  if (label !== undefined)
    fireEvent.change(dialog().getByRole("textbox", { name: "Text" }), { target: { value: label } });
  await act(
    /** Accepts the native hyperlink command request. @returns Completion. */ async () => {
      fireEvent.click(dialog().getByRole("button", { name: "OK" }));
    },
  );
}

/** Gets the active in-cell text editor. @returns Browser editor. */
function editor() {
  return screen.getByRole("textbox", { name: "Edit cell A1" });
}

it.each([
  ["", ""],
  ["LibreOffice", "LibreOffice"],
  ['="LibreOffice"', "LibreOffice"],
])(
  "replaces the selected cell content and recalls a single field for %s",
  /** Ports the tdf80043 empty and text cells and the tdf148437 formula replacement behavior. @param original - Original cell content. @param expectedName - Expected dialog text. @returns Completion. */ async (
    original,
    expectedName,
  ) => {
    const controller = mount();
    const doc = controller.shell.GetDocument();
    if (original)
      act(
        /** Writes the initiating content through native input. @returns Nothing. */ () => {
          controller.StartInput(ScInputMode.SC_INPUT_TABLE, original);
          expect(controller.Commit()).toBe(true);
        },
      );

    openDialog();
    expect(dialog().getByRole("textbox", { name: "Link" })).toHaveValue("");
    expect(dialog().getByRole("textbox", { name: "Text" })).toHaveValue(expectedName);
    await accept("https://www.libreoffice.org/", original ? undefined : "LibreOffice");
    expect(controller.inputSelection).toEqual([0, 11]);
    expect(controller.mode).toBe(ScInputMode.SC_INPUT_TABLE);
    select("A2");
    select("A1");
    const rich = doc.GetRefCellValue(position).getEditText();
    const field = rich?.GetField()?.GetField();
    assert(field instanceof SvxURLField);
    expect(text(field.GetURL())).toBe("https://www.libreoffice.org/");
    expect(cellPresentation(doc, position).text).toBe("LibreOffice");
    openDialog();
    expect(dialog().getByRole("textbox", { name: "Link" })).toHaveValue(
      "https://www.libreoffice.org/",
    );
    expect(dialog().getByRole("textbox", { name: "Text" })).toHaveValue("LibreOffice");
    fireEvent.click(dialog().getByRole("button", { name: "Cancel" }));
  },
);

it("inserts two independent fields inside one cell and replaces both from worksheet mode", /** Ports the source tdf80043 two-field case. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  act(
    /** Starts the original text editing context. @returns Nothing. */ () => {
      controller.StartInput(ScInputMode.SC_INPUT_TABLE, "LibreOffice Document Foundation");
    },
  );
  setCellInputSelection(editor(), [0, 5]);
  openDialog(editor());
  expect(dialog().getByRole("textbox", { name: "Text" })).toHaveValue("Libre");
  await accept("https://www.libreoffice.org/");
  setCellInputSelection(editor(), [21, 31]);
  openDialog(editor());
  expect(dialog().getByRole("textbox", { name: "Text" })).toHaveValue("Foundation");
  await accept("https://www.documentfoundation.org/");
  select("A2");
  select("A1");
  expect(
    cellPresentation(doc, position)
      .textRuns?.map(
        /** Reads rendered URL field ownership. @param run - Native run. @returns Link if any. */ (
          run,
        ) => run.hyperlink?.url,
      )
      .filter(Boolean),
  ).toEqual(["https://www.libreoffice.org/", "https://www.documentfoundation.org/"]);

  const open = vi.spyOn(window, "open").mockReturnValue(null);
  try {
    const commands = new CalcHyperlinkWorkflow(
      controller,
      /** Admits the isolated worksheet command. @returns Whether open is allowed. */ () => true,
    );
    expect(await commands.Execute("open")).toBe(true);
    expect(
      open.mock.calls.map(
        /** Reads each dispatched browser URL in order. @param args - Window open arguments. @returns URL. */ ([
          url,
        ]) => url,
      ),
    ).toEqual(["https://www.libreoffice.org/", "https://www.documentfoundation.org/"]);
  } finally {
    open.mockRestore();
  }

  openDialog();
  expect(dialog().getByRole("textbox", { name: "Link" })).toHaveValue("");
  expect(dialog().getByRole("textbox", { name: "Text" })).toHaveValue(
    "LibreOffice Document Foundation",
  );
  await accept("https://wiki.documentfoundation.org/Main_Page");
  select("A2");
  const rich = doc.GetRefCellValue(position).getEditText();
  assert(rich?.IsFieldObject());
});

it("inserts from the edit popup, copies and opens from the caret, edits the field and removes its link", /** Verifies native command state and roundtrip persistence from the cell edit popup. @returns Completion. */ async () => {
  const controller = mount();
  const doc = controller.shell.GetDocument();
  const clipboard = browserClipboard();
  const open = vi.spyOn(window, "open").mockReturnValue(null);
  try {
    act(
      /** Starts a short native draft. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE, "a word z");
      },
    );
    setCellInputSelection(editor(), [2, 6]);
    await clickPopup("Insert Hyperlink");
    expect(dialog().getByRole("textbox", { name: "Text" })).toHaveValue("word");
    fireEvent.change(dialog().getByRole("combobox", { name: "Frame" }), {
      target: { value: "_self" },
    });
    await accept("https://example.test/");
    expect(controller.inputSelection).toEqual([2, 6]);

    setCellInputSelection(editor(), [6, 6]);
    await clickPopup("Copy Hyperlink Location");
    expect(clipboard.writeText).toHaveBeenLastCalledWith("https://example.test/");
    setCellInputSelection(editor(), [6, 6]);
    await clickPopup("Open Hyperlink");
    expect(open).toHaveBeenCalledWith("https://example.test/", "_self", "noopener,noreferrer");
    setCellInputSelection(editor(), [6, 6]);
    openDialog(editor());
    expect(dialog().getByRole("textbox", { name: "Link" })).toHaveValue("");
    fireEvent.click(dialog().getByRole("button", { name: "Cancel" }));
    setCellInputSelection(editor(), [6, 6]);
    await clickPopup("Edit Hyperlink");
    expect(dialog().getByRole("textbox", { name: "Link" })).toHaveValue("https://example.test/");
    await accept("example.org", "new text");
    expect(controller.Input()).toBe("a new text z");
    select("A2");

    const reopened = await readOdsDocument(await writeOdsDocument(doc));
    try {
      const stored = cellPresentation(reopened, position);
      expect(stored.text).toBe("a new text z");
      expect(stored.textRuns).toContainEqual({
        start: 2,
        end: 10,
        hyperlink: { url: "http://example.org", name: "new text", target: "_self" },
      });
    } finally {
      reopened.Dispose();
    }

    select("A1");
    act(
      /** Reopens the persisted field in the inline editor. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
      },
    );
    setCellInputSelection(editor(), [3, 3]);
    await clickPopup("Remove Hyperlink");
    expect(controller.Input()).toBe("a new text z");
    select("A2");
    expect(
      cellPresentation(doc, position).textRuns?.some(
        /** Checks remaining hyperlinks after converting the URL field to plain text. @param run - Native run. @returns Whether linked. */ (
          run,
        ) => !!run.hyperlink,
      ),
    ).toBeFalsy();
  } finally {
    open.mockRestore();
  }
});

/** Executes a native item from the actual edit popup. @param name - Popup label. @returns Completion. */
async function clickPopup(name: string): Promise<void> {
  fireEvent.contextMenu(editor());
  const menu = within(screen.getByRole("menu", { name: "Calc cell edit context menu" }));
  await act(
    /** Dispatches the popup command. @returns Completion. */ async () => {
      const item = menu.getByRole("menuitem", { name });
      expect(item).toBeEnabled();
      fireEvent.click(item);
    },
  );
}

it("uses Shift at hyperlink press time to override the target frame", /** Tests frame selection without opening a browser window. @returns Completion. */ async () => {
  mount();
  openDialog();
  fireEvent.change(dialog().getByRole("combobox", { name: "Frame" }), {
    target: { value: "_self" },
  });
  await accept("https://example.test/", "Jump");
  select("A2");
  const link = screen.getByText("Jump", { selector: "[data-calc-hyperlink] span" });
  const open = vi.spyOn(window, "open").mockReturnValue(null);
  try {
    for (const shiftKey of [true, false]) {
      fireEvent.pointerDown(link, { button: 0, buttons: 1, pointerId: 3, metaKey: true, shiftKey });
      fireEvent.pointerUp(link, { pointerId: 3, button: 0, shiftKey: !shiftKey });
      expect(open).toHaveBeenLastCalledWith(
        "https://example.test/",
        shiftKey ? "_blank" : "_self",
        "noopener,noreferrer",
      );
    }
    expect(open).toHaveBeenCalledTimes(2);
  } finally {
    open.mockRestore();
  }
});

it("follows the clicked worksheet field only with the hyperlink modifier", /** Exercises current-document target resolution and native grid mouse behavior. @returns Completion. */ async () => {
  const controller = mount();
  openDialog();
  fireEvent.click(dialog().getByRole("tab", { name: "Document" }));
  fireEvent.change(dialog().getByRole("textbox", { name: "Target" }), { target: { value: "C3" } });
  fireEvent.change(dialog().getByRole("textbox", { name: "Text" }), { target: { value: "Jump" } });
  await act(
    /** Stores the current-document target in a native field. @returns Completion. */ async () => {
      fireEvent.click(dialog().getByRole("button", { name: "OK" }));
    },
  );
  select("A2");
  const link = screen.getByText("Jump", { selector: "[data-calc-hyperlink] span" });
  fireEvent.click(link);
  expect(controller.Address()).toBe("A2");
  const down = { button: 0, buttons: 1, pointerId: 3, ctrlKey: true };
  fireEvent.pointerDown(link, down);
  fireEvent.pointerCancel(link, { pointerId: 3 });
  fireEvent.pointerUp(link, { pointerId: 3, button: 0, ctrlKey: true });
  expect(controller.Address()).toBe("A2");
  fireEvent.pointerDown(link, down);
  fireEvent.pointerUp(link, { pointerId: 3, button: 0, altKey: true });
  expect(controller.Address()).toBe("A2");
  fireEvent.pointerDown(link, down);
  fireEvent.pointerUp(link, { pointerId: 3, button: 0 });
  expect(controller.Address()).toBe("C3");
});

it("keeps the displayed draft in sync when a browser caret falls inside a native field", /** Exercises native atomic replacement through the controller input event. @returns Completion. */ async () => {
  const controller = mount();
  openDialog();
  await accept("https://example.test/", "word");
  act(
    /** Provides the browser input event after typing inside the expanded label. @returns Nothing. */ () => {
      controller.ChangeInput("woXrd", [3, 3]);
    },
  );
  expect(controller.Input()).toBe("Xword");
  expect(controller.inputSelection).toEqual([1, 1]);
  expect(editor()).toHaveTextContent("Xword");
  select("A2");
  expect(cellPresentation(controller.shell.GetDocument(), position).textRuns).toMatchObject([
    { start: 1, end: 5, hyperlink: { url: "https://example.test/" } },
  ]);
});

it("creates a Mail destination and restores its recipient and subject", /** Exercises the native mail-page URL and reopen behavior. @returns Completion. */ async () => {
  mount();
  openDialog();
  fireEvent.click(dialog().getByRole("tab", { name: "Mail" }));
  fireEvent.change(dialog().getByRole("textbox", { name: "Recipient" }), {
    target: { value: "calc@example.test" },
  });
  fireEvent.change(dialog().getByRole("textbox", { name: "Subject" }), {
    target: { value: "Cell link" },
  });
  await act(
    /** Applies the Mail page values to native input. @returns Completion. */ async () => {
      fireEvent.click(dialog().getByRole("button", { name: "OK" }));
    },
  );
  select("A2");
  select("A1");
  openDialog();
  expect(dialog().getByRole("tab", { name: "Mail" })).toHaveAttribute("aria-selected", "true");
  expect(dialog().getByRole("textbox", { name: "Recipient" })).toHaveFocus();
  expect(dialog().getByRole("textbox", { name: "Recipient" })).toHaveValue("calc@example.test");
  expect(dialog().getByRole("textbox", { name: "Subject" })).toHaveValue("Cell link");
  fireEvent.click(dialog().getByRole("button", { name: "Cancel" }));
});
