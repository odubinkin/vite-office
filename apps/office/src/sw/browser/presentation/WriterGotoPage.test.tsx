/** @fileoverview Exercises Writer's original physical-page command and the status control in the mounted workbench. */
import { readFileSync } from "node:fs";
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it, vi } from "vitest";
import { SfxStringListItem } from "../../../svl/source/items/slstitm";
import { SvxNumType } from "../../../editeng/inc/svxenum";
import { SwPosition } from "../../source/core/crsr/pam";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

const metadata = { title: "Physical page navigation" };

/** Loads an exact LibreOffice test document through the real Writer page formatter. @param name - Pinned test document. @returns Mounted workbench and session. */
async function openFixture(name = "3pages.odt") {
  const path = `../../vendor/libreoffice-reference/sw/qa/uitest/data/${name}`;
  const { document } = await readOdtDocument(new Uint8Array(readFileSync(path)), metadata);
  const session = createWriterDocumentSession();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: metadata.title,
  });
  const mounted = render(<WriterWorkbench isActive view={session.view} />);
  return { document, session, mounted };
}

/** Completes the actual Go to Page dialog. @param number - Physical number to enter. @returns Dialog acceptance. */
async function acceptPage(number: number): Promise<void> {
  const dialog = within(await screen.findByRole("dialog", { name: "Go to Page" }));
  const input = dialog.getByRole("spinbutton", { name: "Page:" });
  fireEvent.change(input, { target: { value: String(number) } });
  await act(
    /** Accepts with the native default button. @returns Nothing. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
}

it("ports goToPage.py from the pinned three-page ODT through the Edit menu and status control", /** Checks native selection, page bounds, movement and rejection on Cancel. @returns Completion. */ async () => {
  const { session, mounted } = await openFixture();
  const view = session.view;
  try {
    await waitFor(
      /** Waits for the physical layout. @returns Nothing. */ () =>
        expect(view.GetNavigator().GetPageState().count).toBe(3),
    );
    fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
    fireEvent.click(screen.getByRole("menuitem", { name: "Go to Page…" }));
    const dialog = within(await screen.findByRole("dialog", { name: "Go to Page" }));
    const input = dialog.getByRole("spinbutton", { name: "Page:" });
    expect(input).toHaveFocus();
    expect(input).toHaveValue(1);
    expect(input).toHaveAttribute("min", "1");
    expect(input).toHaveAttribute("max", "3");
    expect(dialog.getByText("of 3")).toBeVisible();
    await acceptPage(2);
    expect(view.GetNavigator().GetPageState().current).toBe(2);

    const status = within(screen.getByRole("status", { name: "Writer status bar" }));
    fireEvent.click(status.getByRole("button", { name: "Page 2 of 3" }));
    expect(screen.getByRole("spinbutton", { name: "Page:" })).toHaveValue(2);
    await acceptPage(3);
    expect(view.GetNavigator().GetPageState().current).toBe(3);

    fireEvent.click(status.getByRole("button", { name: "Page 3 of 3" }));
    fireEvent.change(screen.getByRole("spinbutton", { name: "Page:" }), { target: { value: "1" } });
    await act(
      /** Cancels without moving the real cursor. @returns Nothing. */ async () => {
        fireEvent.click(screen.getByRole("button", { name: "Cancel" }));
      },
    );
    expect(view.GetNavigator().GetPageState().current).toBe(3);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("moves to the requested physical frame from a shortcut or bookmark regardless of Navigator visibility", /** Covers real DOM accelerator routing and the status popup. @returns Completion. */ async () => {
  const { document, session, mounted } = await openFixture();
  const view = session.view;
  try {
    await waitFor(
      /** Waits for the fixture's layout. @returns Nothing. */ () =>
        expect(view.GetNavigator().GetPageState().count).toBe(3),
    );
    const thirdPage = mounted.container.querySelector<HTMLElement>('[data-writer-page="3"]');
    assert(thirdPage);
    const reveal = vi.fn();
    Object.defineProperty(thirdPage, "scrollIntoView", { value: reveal });
    fireEvent.keyDown(window, { key: "g", ctrlKey: true });
    await acceptPage(2);
    fireEvent.keyDown(window, { key: "PageDown", altKey: true });
    expect(view.GetNavigator().GetPageState().current).toBe(3);
    await waitFor(
      /** Waits for the real page reveal on the shared viewport. @returns Nothing. */ () =>
        expect(reveal).toHaveBeenCalledWith({ block: "start", inline: "nearest" }),
    );
    fireEvent.keyDown(window, { key: "PageDown", altKey: true });
    expect(view.GetNavigator().GetPageState().current).toBe(3);
    fireEvent.keyDown(window, { key: "PageUp", altKey: true });
    expect(view.GetNavigator().GetPageState().current).toBe(2);

    const first = document.paragraphs[0];
    assert(first);
    act(
      /** Installs a real document mark for the native status context menu. @returns Nothing. */ () => {
        document.GetIDocumentMarkAccess().MakeMark(first, 0, "Opening bookmark");
      },
    );
    fireEvent.contextMenu(screen.getByRole("button", { name: "Page 2 of 3" }));
    fireEvent.click(
      within(screen.getByRole("menu", { name: "Bookmarks" })).getByRole("menuitem", {
        name: "Opening bookmark",
      }),
    );
    expect(view.GetNavigator().GetPageState().current).toBe(1);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("reports visible physical and printed ranges independently of the cursor", /** Checks the status slot and adjacent page fallback from a scrolled viewport. @returns Completion. */ async () => {
  const { document, session, mounted } = await openFixture();
  const view = session.view;
  try {
    await waitFor(
      /** Waits for the fixture's layout. @returns Nothing. */ () =>
        expect(view.GetNavigator().GetPageState().count).toBe(3),
    );
    const shell = view.GetWrtShell();
    const first = document.paragraphs[0];
    assert(first);
    const cursor = new SwPosition(first);
    try {
      shell.SetCursor(cursor);
    } finally {
      cursor.Dispose();
    }
    const reveal = vi.fn();
    view.SetNavigationViewport({
      /** Simulates a viewport that currently excludes the cursor. @returns Visible range. */ GetVisiblePageNumbers:
        () => ({ first: 2, last: 3 }),
      GoToPage: reveal,
    });
    const status = view.QueryState(WRITER_COMMAND_IDS.statePageNumber).value;
    assert(status instanceof SfxStringListItem);
    expect(status.GetList()[0]).toBe("Pages 2 and 3 of 3");
    expect(status.equals(status.Clone())).toBe(true);
    expect(status.equals(new SfxStringListItem(status.Which(), status.GetList()))).toBe(false);
    const page = document.GetPageDesc();
    page.SetNumType(SvxNumType.SVX_NUM_ROMAN_LOWER);
    expect(view.GetPageStatus()[0]).toBe("Pages 2 and 3 (ii and iii) of 3");
    act(
      /** Uses the first visible page as the source of adjacent movement. @returns Nothing. */ () => {
        expect(view.Execute(WRITER_COMMAND_IDS.goToNextPage)).toMatchObject({ value: true });
      },
    );
    expect(view.GetNavigator().GetPageState().current).toBe(3);
    expect(reveal).toHaveBeenCalledWith(3);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it.each([
  ["tdf113284.odt", "last"],
  ["tdf122449.odt", 2],
] as const)(
  "navigates in the pinned %s index document without changing the layout page count",
  /** Ports the page-jump assertions from the native index regression fixtures. @param fixture - Original ODT. @param target - Native page destination. @returns Completion. */ async (
    fixture,
    target,
  ) => {
    const { session, mounted } = await openFixture(fixture);
    const view = session.view;
    try {
      const state = view.GetNavigator().GetPageState();
      expect(state.count).toBeGreaterThan(1);
      const destination = target === "last" ? state.count : target;
      act(
        /** Opens the dialog through its actual native slot. @returns Nothing. */ () => {
          expect(view.Execute(WRITER_COMMAND_IDS.gotoPage).status).toBe("executed");
        },
      );
      await acceptPage(destination);
      expect(view.GetNavigator().GetPageState()).toEqual({
        count: state.count,
        current: destination,
      });
    } finally {
      mounted.unmount();
      session.Close();
    }
  },
  90_000,
);
