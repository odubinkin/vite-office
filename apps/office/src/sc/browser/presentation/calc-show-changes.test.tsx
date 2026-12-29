/** @fileoverview Native imported change highlighting through the Calc reference dialog and grid. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { ScAddress, ScRange } from "../../inc/address";
import { ScBigRange } from "../../inc/bigrange";
import type { ScDocument } from "../../inc/document";
import {
  ScChangeActionDel,
  ScChangeActionMove,
  ScChangeActionState,
  ScChangeActionType,
} from "../../source/core/tool/chgtrack";
import {
  LocalChangeTime,
  ScChangeDateMode,
  ScChangeViewSettings,
} from "../../source/core/tool/chgviset";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { GetChangeMarks } from "../../source/ui/view/viewutil.changes";
import { createCalcSession } from "../composition/calc-module";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases mounted workbook and original dialogs. @returns Nothing. */ () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Loads the original tracked cell fixture including its native view settings. @returns Workbook. */
function loadFixture(): Promise<ScDocument> {
  const fixture = readFileSync(
    "../../vendor/libreoffice-reference/sc/qa/unit/data/ods/change-tracking.ods",
  );
  return readOdsDocument(new Uint8Array(fixture));
}

/** Mounts the actual session owner for the source worksheet. @param doc - Optional loaded workbook. @returns Session. */
function mount(doc?: ScDocument) {
  const session = createCalcSession();
  active = session;
  if (doc)
    session.controller.shell.ReplaceDocument(
      doc,
      createDocument({ id: "show-change-fixture", suiteId: "calc", title: "Changes" }),
      { kind: "input", name: "Changes.ods", source: { kind: "external", reference: {} } },
    );
  render(<CalcWorkbench {...session} />);
  return session;
}

/** Opens the original modeless window. @param session - Active frame owner. @returns Dialog. */
function show(session: ReturnType<typeof createCalcSession>): HTMLElement {
  act(
    /** Opens through the consumed Sfx slot. @returns Nothing. */ () => {
      session.frame.GetDispatcher().Execute(".uno:ShowChanges");
    },
  );
  return screen.getByRole("dialog", { name: "Show Changes" });
}

/** Accepts view criteria from their original dialog control. @param dialog - Active Show Changes window. @returns Completion. */
async function accept(dialog: HTMLElement): Promise<void> {
  await act(
    /** Accepts the native modeless dialog. @returns Completion. */ async () => {
      fireEvent.click(within(dialog).getByRole("button", { name: "OK" }));
    },
  );
}

it("opens imported change display and reflects the native enabled default and latest content marker", /** Tests Calc fixture import, command admission, and real grid state. @returns Completion. */ async () => {
  const doc = await loadFixture();
  const { frame, controller } = mount(doc);
  const dispatcher = frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:ShowChanges")?.slot.slotId).toBe(26239);
  expect(doc.GetChangeViewSettings()?.showChanges).toBe(true);
  expect(
    GetChangeMarks(doc, 0).map(
      /** Reads visible native ids. @param mark - Mark. @returns Action number. */ (mark) =>
        mark.id,
    ),
  ).toEqual([1, 2]);
  expect(document.querySelector('[data-calc-change-mark="2"]')).toBeVisible();
  const generation = controller.shell.GetContentGeneration();
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Track Changes" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Show…" }));
  const dialog = screen.getByRole("dialog", { name: "Show Changes" });
  expect(dialog).not.toHaveAttribute("aria-modal");
  fireEvent.click(within(dialog).getByRole("checkbox", { name: "Show changes in spreadsheet" }));
  expect(within(dialog).getByRole("checkbox", { name: "Show accepted changes" })).toBeDisabled();
  await accept(dialog);
  expect(doc.GetChangeViewSettings()?.showChanges).toBe(false);
  expect(document.querySelector("[data-calc-change-mark]")).toBeNull();
  expect(controller.shell.GetContentGeneration()).toBe(generation);
});

it("keeps the original author, date, comment and selected range filters through ODS and worker transfer", /** Exercises modeless filter controls and the original persisted settings. @returns Completion. */ async () => {
  const doc = await loadFixture();
  const track = doc.GetChangeTrack();
  assert(track);
  const author = track.GetAction(2)?.GetUser();
  const session = mount(doc);
  const dialog = within(show(session));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Filter by author" }));
  fireEvent.change(dialog.getByRole("combobox", { name: "Author" }), { target: { value: author } });
  fireEvent.click(dialog.getByRole("checkbox", { name: "Filter by comment" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Comment" }), {
    target: { value: "changed from" },
  });
  fireEvent.click(dialog.getByRole("checkbox", { name: "Date" }));
  fireEvent.change(dialog.getByRole("combobox", { name: "Date Condition" }), {
    target: { value: String(ScChangeDateMode.Since) },
  });
  fireEvent.change(dialog.getByLabelText("Start Date"), { target: { value: "2000-01-01" } });
  fireEvent.click(dialog.getByRole("checkbox", { name: "Filter by range" }));
  fireEvent.click(dialog.getByRole("button", { name: "Select range" }));
  fireEvent.pointerDown(screen.getByRole("button", { name: "Column B" }), {
    button: 0,
    pointerId: 1,
  });
  fireEvent.pointerUp(window, { pointerId: 1 });
  expect(dialog.getByRole("textbox", { name: "Range" })).toHaveValue("$Tabelle1.$B$1:$B$1048576");
  expect(dialog.getByRole("button", { name: "Expand Show Changes" })).toBeVisible();
  expect(dialog.queryByRole("button", { name: "OK" })).toBeNull();
  const cell = screen.getByRole("gridcell", { name: /^A1(?:\s|$)/u });
  fireEvent(cell, new MouseEvent("pointerdown", { bubbles: true, button: 0 }));
  fireEvent(window, new MouseEvent("pointerup", { bubbles: true, button: 0 }));
  const range = dialog.getByRole("textbox", { name: "Range" });
  expect((range as HTMLInputElement).value).toContain("$A$1");
  fireEvent.click(dialog.getByRole("button", { name: "Expand Show Changes" }));
  expect(range).toHaveFocus();
  fireEvent.pointerDown(screen.getByRole("button", { name: "Column B" }), {
    button: 0,
    pointerId: 2,
  });
  fireEvent.pointerUp(window, { pointerId: 2 });
  expect(range).toHaveValue("$Tabelle1.$A$1");
  await accept(screen.getByRole("dialog", { name: "Show Changes" }));
  expect(GetChangeMarks(doc, 0)).toHaveLength(1);
  const transferred = decodeCalcDocument(encodeCalcDocument(doc));
  const reopened = await readOdsDocument(await writeOdsDocument(transferred));
  try {
    const settings = reopened.GetChangeViewSettings();
    expect(settings).toMatchObject({
      showChanges: true,
      hasAuthor: true,
      author,
      hasRange: true,
      hasDate: true,
      dateMode: ScChangeDateMode.Since,
      hasComment: true,
      comment: "changed from",
    });
    expect(settings?.ranges.front().Contains(new ScAddress(0, 0, 0))).toBe(true);
    expect(GetChangeMarks(reopened, 0)).toHaveLength(1);
  } finally {
    reopened.Dispose();
    transferred.Dispose();
  }
});

it("paints mirrored structural edges and exposes move origins only under the original reviewed status", /** Covers accepted/rejecting marks, moves and RTL placement. @returns Completion. */ async () => {
  const doc = await loadFixture();
  const track = doc.GetChangeTrack();
  assert(track);
  const destination = new ScBigRange(new ScRange(new ScAddress(3, 0, 0)));
  const origin = new ScBigRange(new ScRange(new ScAddress(2, 0, 0)));
  const settings = doc.GetChangeViewSettings();
  assert(settings);
  track.AppendLoaded(
    new ScChangeActionMove(
      {
        actionNumber: 3,
        rejectingNumber: 0,
        state: ScChangeActionState.SC_CAS_ACCEPTED,
        range: destination,
        user: "Review",
        dateTimeUTC: new DateTime(DateTime.EMPTY),
        comment: "Move",
      },
      origin,
    ),
  );
  track.AppendLoaded(
    new ScChangeActionDel(
      ScChangeActionType.SC_CAT_DELETE_COLS,
      {
        actionNumber: 4,
        rejectingNumber: 3,
        state: ScChangeActionState.SC_CAS_ACCEPTED,
        range: destination,
        user: "Review",
        dateTimeUTC: new DateTime(DateTime.EMPTY),
        comment: "Review",
      },
      0,
    ),
  );
  doc.SetLayoutRTL(0, true);
  const session = mount(doc);
  expect(document.querySelector('[data-calc-change-mark="3"]')).toBeNull();
  const dialog = within(show(session));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Show accepted changes" }));
  fireEvent.click(dialog.getByRole("checkbox", { name: "Show rejected changes" }));
  await accept(screen.getByRole("dialog", { name: "Show Changes" }));
  expect(
    document.querySelector('[data-calc-change-mark="3"][data-calc-change-origin]'),
  ).toBeVisible();
  const deletion = document.querySelector<HTMLElement>('[data-calc-change-mark="4"]');
  assert(deletion);
  expect(deletion.style.right).not.toBe("");
  expect(deletion.style.borderInlineStartWidth).toBe("2px");
});

it("retains the native encoded single-day bound and saved-action filter", /** Checks the pinned date boundary and saved action identity against the real imported history. @returns Completion. */ async () => {
  const doc = await loadFixture();
  try {
    const track = doc.GetChangeTrack();
    const action = track?.GetAction(2);
    assert(track && action);
    const settings = new ScChangeViewSettings(doc.GetChangeViewSettings());
    settings.hasDate = true;
    settings.dateMode = ScChangeDateMode.Equal;
    settings.firstDate = LocalChangeTime(action.GetDateTimeUTC());
    settings.AdjustDateMode();
    expect(settings.lastDate).toMatch(/T00:00:00\.023595999$/u);
    doc.SetChangeViewSettings(settings);
    expect(GetChangeMarks(doc, 0)).toHaveLength(0);
    settings.dateMode = ScChangeDateMode.NotEqual;
    doc.SetChangeViewSettings(settings);
    expect(GetChangeMarks(doc, 0)).toHaveLength(2);
    track.SetLastSavedActionNumber(1);
    settings.dateMode = ScChangeDateMode.Save;
    doc.SetChangeViewSettings(settings);
    expect(
      GetChangeMarks(doc, 0).map(
        /** Reads the original action IDs. @param mark - Change. @returns ID. */ (mark) => mark.id,
      ),
    ).toEqual([2]);
  } finally {
    doc.Dispose();
  }
});
