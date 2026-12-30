/** @fileoverview Native input completion with validation decisions in the actual Calc grid. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { afterEach, expect, it } from "vitest";
import errorImage from "../../../icon-themes/colibre_svg/vcl/res/errorbox.svg";
import infoImage from "../../../icon-themes/colibre_svg/vcl/res/infobox.svg";
import warningImage from "../../../icon-themes/colibre_svg/vcl/res/warningbox.svg";
import { FormulaGrammar } from "../../../formula/inc/grammar";
import { SfxUInt32Item } from "../../../svl/inc/intitem";
import { ScAddress } from "../../inc/address";
import { ScInputMode } from "../../inc/global";
import { ATTR_VALIDDATA } from "../../inc/scitems";
import { ScConditionMode } from "../../source/core/data/conditio.entry";
import {
  ScValidationData,
  ScValidationMode,
  ScValidErrorStyle,
} from "../../source/core/data/validat";
import { createCalcSession } from "../composition/calc-module";
import { CalcWorkbench } from "./calc-workbench";

let session: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the actual browser and input owners. @returns Nothing. */ () => {
    cleanup();
    session?.Close();
    session = undefined;
  },
);

/** Opens the actual Calc session with a native rule requiring integers greater than ten. @param style - Alert mode. @param enabled - Whether error alerts are enabled. @returns Active view controller. */
function mount(style: ScValidErrorStyle, enabled = true) {
  session = createCalcSession();
  const controller = session.controller;
  const doc = controller.shell.GetDocument();
  const pos = new ScAddress(0, 0, 0);
  doc.SetValue(pos, 12);
  const rule = new ScValidationData(
    ScValidationMode.Whole,
    ScConditionMode.Greater,
    ["10"],
    doc,
    pos,
    FormulaGrammar.Grammar.GRAM_NATIVE,
  );
  rule.SetError("Whole number", "Enter an integer greater than ten.", style);
  if (!enabled) rule.ResetError();
  const item = new SfxUInt32Item(ATTR_VALIDDATA, doc.AddValidationEntry(rule));
  try {
    doc.ApplyAttr(...pos.GetVars(), item);
  } finally {
    item.Dispose();
    rule.Dispose();
  }
  render(<CalcWorkbench {...session} />);
  return controller;
}

/** Commits a real grid input by pressing Enter. @param value - Candidate cell content. @returns Nothing. */
function enter(value: string): void {
  fireEvent.doubleClick(screen.getByRole("gridcell", { name: /^A1\b/ }));
  const field = screen.getByRole("textbox", { name: "Edit cell A1" });
  fireEvent.change(field, { target: { value } });
  fireEvent.keyDown(field, { key: "Enter" });
}

it("discards a Stop edit without history and resumes the original Enter movement", /** Checks the original Stop button set and nonmutating rejection. @returns Completion. */ async () => {
  const controller = mount(ScValidErrorStyle.Stop);
  const pos = new ScAddress(0, 0, 0);
  enter("9");
  const alert = within(screen.getByRole("alertdialog", { name: "Whole number" }));
  expect(alert.getByText("Enter an integer greater than ten.")).toBeVisible();
  expect(alert.queryByRole("button", { name: "OK" })).toBeNull();
  expect(alert.getByRole("button", { name: "Cancel" })).toHaveClass("office-dialog-primary");
  expect(alert.getByRole("presentation")).toHaveAttribute("src", errorImage);
  expect(controller.shell.GetDocument().GetValue(pos)).toBe(12);
  expect(controller.CanUndo()).toBe(false);
  fireEvent.click(alert.getByRole("button", { name: "Cancel" }));
  await waitFor(
    /** Verifies the rejected edit is closed. @returns Nothing. */ () => {
      expect(controller.mode).toBe(ScInputMode.SC_INPUT_NONE);
    },
  );
  expect(controller.Position().Row()).toBe(1);
  expect(controller.shell.GetDocument().GetValue(pos)).toBe(12);
  expect(controller.CanUndo()).toBe(false);
});

it.each([ScValidErrorStyle.Warning, ScValidErrorStyle.Info])(
  "accepts an alert override exactly once with native Undo for mode %s",
  /** Accepts a formula-derived value on the original cell. @param style - Original error style. @returns Completion. */ async (
    style,
  ) => {
    const controller = mount(style);
    const pos = new ScAddress(0, 0, 0);
    enter("=3+4");
    const alert = within(screen.getByRole("alertdialog", { name: "Whole number" }));
    expect(controller.shell.GetDocument().GetValue(pos)).toBe(12);
    const warning = style === ScValidErrorStyle.Warning;
    expect(alert.getByRole("presentation")).toHaveAttribute(
      "src",
      warning ? warningImage : infoImage,
    );
    const initial = alert.getByRole("button", { name: warning ? "Cancel" : "OK" });
    expect(initial).toHaveFocus();
    expect(initial).toHaveClass("office-dialog-primary");
    if (warning) fireEvent.keyDown(initial, { key: "ArrowLeft" });
    const ok = alert.getByRole("button", { name: "OK" });
    expect(ok).toHaveFocus();
    expect(ok).toHaveClass("office-dialog-primary");
    fireEvent.keyDown(ok, { key: "o", altKey: true });
    await waitFor(
      /** Verifies the accepted formula reaches the native model. @returns Nothing. */ () => {
        expect(controller.shell.GetDocument().GetValue(pos)).toBe(7);
      },
    );
    expect(controller.shell.GetDocument().GetFormulaCell(pos)).toBeTruthy();
    act(
      /** Undoes the one accepted edit. @returns Nothing. */ () => {
        expect(controller.Undo()).toBe(true);
      },
    );
    expect(controller.shell.GetDocument().GetValue(pos)).toBe(12);
    expect(controller.CanUndo()).toBe(false);
  },
);

it("rejects silently only while invalid-value handling is enabled", /** Verifies the source rejection and bypass branches. @returns Nothing. */ () => {
  const controller = mount(ScValidErrorStyle.None);
  const pos = new ScAddress(0, 0, 0);
  enter("8");
  expect(screen.queryByRole("alertdialog")).toBeNull();
  expect(controller.shell.GetDocument().GetValue(pos)).toBe(12);
  expect(controller.CanUndo()).toBe(false);
  const doc = controller.shell.GetDocument();
  const pattern = doc.GetPattern(pos)?.GetItem(ATTR_VALIDDATA) as SfxUInt32Item;
  doc.GetValidationEntry(pattern.GetValue())?.ResetError();
  act(
    /** Moves back to the source cell. @returns Nothing. */ () => {
      controller.Select(0, 0);
    },
  );
  enter("8");
  expect(doc.GetValue(pos)).toBe(8);
  expect(controller.CanUndo()).toBe(true);
});

it("keeps immediate EnterString requests on the source direct-write path", /** Confirms the programmatic slot has separate admission from interactive EnterHandler. @returns Nothing. */ () => {
  const controller = mount(ScValidErrorStyle.Stop);
  act(
    /** Writes with the source slot's commit flag. @returns Nothing. */ () => {
      expect(controller.EnterString("8")).toBe(true);
    },
  );
  expect(screen.queryByRole("alertdialog")).toBeNull();
  expect(controller.shell.GetDocument().GetValue(new ScAddress(0, 0, 0))).toBe(8);
});
