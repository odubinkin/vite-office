/** @fileoverview Exercises native tracked change comments through the Calc browser command and ODS. */
import { readFileSync } from "node:fs";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import { SfxRequest } from "../../../sfx2/source/control/request";
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { DateTime } from "../../../tools/source/datetime/datetime";
import { ScAddress, ScRange } from "../../inc/address";
import { ScBigRange } from "../../inc/bigrange";
import { FID_CHG_COMMENT } from "../../sdi/tabvwsh";
import { ScChangeActionMove, ScChangeActionState } from "../../source/core/tool/chgtrack";
import { ScChangeViewSettings } from "../../source/core/tool/chgviset";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { CalcWorkbench } from "./calc-workbench";

const command = ".uno:CommentChange";
let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the fixture workbook and modal subscriptions. @returns Nothing. */
  () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Loads and mounts the pinned upstream workbook. @returns Session and document. */
async function mount() {
  const bytes = readFileSync(
    "../../vendor/libreoffice-reference/sc/qa/unit/data/ods/change-tracking.ods",
  );
  const doc = await readOdsDocument(new Uint8Array(bytes));
  const session = createCalcSession();
  active = session;
  session.controller.shell.ReplaceDocument(
    doc,
    createDocument({ id: "change-comment-fixture", suiteId: "calc", title: "Changes" }),
    { kind: "input", name: "Changes.ods", source: { kind: "external", reference: {} } },
  );
  render(<CalcWorkbench {...session} />);
  return { ...session, doc };
}

/** Opens the tracked comment from the original Edit submenu. @returns Dialog controls. */
async function open() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Edit" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Track Changes" }));
  fireEvent.click(screen.getByRole("menuitem", { name: "Comment…" }));
  return within(await screen.findByRole("dialog"));
}

/** Changes the text in the native dialog. @param dialog - Current comment page. @param value - New text. @returns Nothing. */
function typeComment(dialog: ReturnType<typeof within>, value: string): void {
  fireEvent.change(dialog.getByRole("textbox", { name: "Text" }), { target: { value } });
}

/** Activates a dialog button and settles the original response. @param dialog - Current comment page. @param name - Button name. @returns Completion. */
async function click(dialog: ReturnType<typeof within>, name: string) {
  await act(
    /** Dispatches the button action. @returns Nothing. */ async () => {
      fireEvent.click(dialog.getByRole("button", { name }));
    },
  );
}

it("opens the upstream change fixture and preserves comments applied during travel", /** Exercises command admission, travel, Cancel and ODS. @returns Completion. */ async () => {
  const { controller, frame, doc } = await mount();
  const dispatcher = frame.GetDispatcher();
  const track = doc.GetChangeTrack();
  assert(track);
  const first = track.GetAction(1);
  const second = track.GetAction(2);
  assert(first && second);
  const oldSecond = second.GetComment();
  const note = "  First  reviewed change\nwith\ta line break ";
  const generation = controller.shell.GetContentGeneration();

  act(
    /** Moves to an untracked cell. @returns Nothing. */ () => {
      controller.Select(2, 0);
    },
  );
  expect(dispatcher.QueryState(command).enabled).toBe(false);
  act(
    /** Moves to the first action. @returns Nothing. */ () => {
      controller.Select(1, 0);
    },
  );
  expect(dispatcher.QueryState(command).enabled).toBe(true);
  expect(dispatcher.QueryDispatch(command)?.slot.slotId).toBe(FID_CHG_COMMENT);
  const dialog = await open();
  expect(dialog.getByText(new RegExp(first.GetUser()))).toBeVisible();
  expect(dialog.getByRole("button", { name: "Previous Change" })).toBeDisabled();
  typeComment(dialog, note);
  await click(dialog, "Next Change");

  const next = within(await screen.findByRole("dialog"));
  expect(next.getByRole("textbox", { name: "Text" })).toHaveValue(oldSecond);
  expect(next.getByRole("button", { name: "Next Change" })).toBeDisabled();
  expect(next.getByRole("button", { name: "Previous Change" })).toBeEnabled();
  expect(controller.viewData.GetCurX()).toBe(0);
  expect(first.GetComment()).toBe(note);
  await click(next, "Previous Change");
  const previous = within(await screen.findByRole("dialog"));
  expect(previous.getByRole("textbox", { name: "Text" })).toHaveValue(note);
  expect(controller.viewData.GetCurX()).toBe(1);
  await click(previous, "Next Change");
  const finalPage = within(await screen.findByRole("dialog"));
  typeComment(finalPage, "Discard this draft");
  await click(finalPage, "Cancel");
  expect(screen.queryByRole("dialog")).toBeNull();
  expect(second.GetComment()).toBe(oldSecond);
  expect(controller.shell.GetContentGeneration()).toBe(generation + 1);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(0);

  const transferred = decodeCalcDocument(encodeCalcDocument(doc));
  try {
    const reopened = await readOdsDocument(await writeOdsDocument(transferred));
    try {
      expect(reopened.GetChangeTrack()?.GetAction(1)?.GetComment()).toBe(
        "  First  reviewed changewitha line break ",
      );
      expect(reopened.GetChangeTrack()?.GetAction(2)?.GetComment()).toBe(oldSecond);
    } finally {
      reopened.Dispose();
    }
  } finally {
    transferred.Dispose();
  }
});

it("uses the last visible action and keeps cursor admission separate from the review filters", /** Exercises move origin lookup, navigation filtering and typed dispatch. @returns Completion. */ async () => {
  const { controller, frame, doc } = await mount();
  const track = doc.GetChangeTrack();
  assert(track);
  const move = new ScChangeActionMove(
    {
      actionNumber: 3,
      rejectingNumber: 0,
      state: ScChangeActionState.SC_CAS_VIRGIN,
      range: new ScBigRange(new ScRange(new ScAddress(3, 0, 0))),
      user: "Reviewer",
      dateTimeUTC: new DateTime(DateTime.EMPTY),
      comment: "Move comment",
    },
    new ScBigRange(new ScRange(new ScAddress(1, 0, 0))),
  );
  track.AppendLoaded(move);
  const settings = new ScChangeViewSettings();
  settings.showChanges = false;
  settings.hasAuthor = true;
  settings.author = "Reviewer";
  doc.SetChangeViewSettings(settings);
  act(
    /** Selects the moved-from cell that also overlaps the earlier content action. @returns Nothing. */ () => {
      controller.Select(1, 0);
    },
  );
  const dispatcher = frame.GetDispatcher();
  expect(dispatcher.QueryState(command).enabled).toBe(true);
  const request = new SfxRequest(FID_CHG_COMMENT, [
    new SfxStringItem(FID_CHG_COMMENT, "Typed string item"),
  ]);
  await act(
    /** Applies the actual Which item without opening text controls. @returns Completion. */ async () => {
      const result = dispatcher.ExecuteRequest(request);
      if (result.status !== "executed") throw new Error("Comment request was not executed");
      expect(await result.value).toBe(true);
    },
  );
  expect(request.IsDone()).toBe(true);
  expect(move.GetComment()).toBe("Typed string item");
  expect(screen.queryByRole("dialog")).toBeNull();

  const dialog = await open();
  expect(dialog.getByRole("textbox", { name: "Text" })).toHaveValue("Typed string item");
  expect(dialog.getByRole("button", { name: "Previous Change" })).toBeDisabled();
  typeComment(dialog, "Updated move");
  await click(dialog, "OK");
  expect(move.GetComment()).toBe("Updated move");
  expect(move.GetUser()).toBe("Reviewer");
});
