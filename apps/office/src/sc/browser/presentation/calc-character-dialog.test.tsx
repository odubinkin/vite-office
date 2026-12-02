/** @fileoverview Source Calc Character dialog request, selected run formatting and native transport. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import {
  EE_CHAR_FONTHEIGHT,
  EE_CHAR_FONTWIDTH,
  EE_CHAR_KERNING,
} from "../../../editeng/inc/eeitem";
import { SvxFontHeightItem } from "../../../editeng/inc/fhgtitem";
import { SvxKerningItem } from "../../../editeng/inc/kernitem";
import { SID_CHAR_DLG, SID_CHAR_DLG_EFFECT } from "../../../svx/inc/svxids";
import { ScAddress } from "../../inc/address";
import { ScInputMode } from "../../inc/global";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { cellPresentation } from "../editor/cell-input";
import { readSelection, setCellInputSelection } from "./cell-input-selection";
import { CalcWorkbench } from "./calc-workbench";

/** Finds the active Character dialog. @returns Scoped browser queries. */
function dialog() {
  return within(screen.getByRole("dialog", { name: "Character" }));
}

/** Admits the staged edit response through the actual modal. @returns Completion. */
async function accept(): Promise<void> {
  await act(
    /** Selects OK and waits for native request completion. @returns Completion. */ async () => {
      fireEvent.click(dialog().getByRole("button", { name: "OK" }));
    },
  );
}

it("opens Character from the cell-edit popup and applies font, effects and Position to the selected glyphs", /** Exercises pinned context placement and native item-set exchange. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const doc = controller.shell.GetDocument();
  const address = new ScAddress();
  const mounted = render(<CalcWorkbench {...session} />);
  try {
    controller.EnterString("abcdef");
    act(
      /** Enters the actual grid editor. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE);
      },
    );
    const editor = screen.getByRole("textbox", { name: "Edit cell A1" });
    setCellInputSelection(editor, [1, 4]);
    fireEvent.contextMenu(editor);
    const menu = screen.getByRole("menu", { name: "Calc cell edit context menu" });
    expect(within(menu).getByRole("menuitem", { name: "Cut" })).toBeDisabled();
    fireEvent.click(within(menu).getByRole("menuitem", { name: /^Character/ }));
    expect(frame.GetDispatcher().QueryDispatch(".uno:FontDialog")?.slot.slotId).toBe(SID_CHAR_DLG);
    expect(
      dialog()
        .getAllByRole("tab")
        .map(
          /** Reads the actual native page order. @param entry - Tab. @returns Label. */ (entry) =>
            entry.textContent,
        ),
    ).toEqual(["Font", "Font Effects", "Position", "Asian", "Complex"]);
    fireEvent.change(dialog().getAllByRole("spinbutton", { name: "Size" })[0] as HTMLElement, {
      target: { value: "18" },
    });
    fireEvent.click(dialog().getByRole("tab", { name: "Font Effects" }));
    fireEvent.click(dialog().getByRole("checkbox", { name: "Shadow" }));
    fireEvent.click(dialog().getByRole("tab", { name: "Position" }));
    fireEvent.change(dialog().getByRole("spinbutton", { name: "Spacing (pt)" }), {
      target: { value: "2" },
    });
    fireEvent.change(dialog().getByRole("spinbutton", { name: "Scale width (%)" }), {
      target: { value: "140" },
    });
    fireEvent.click(dialog().getByRole("radio", { name: "Superscript" }));
    await accept();
    const active = screen.getByRole("textbox", { name: "Edit cell A1" });
    expect(active).toHaveFocus();
    expect(readSelection(active)).toEqual([1, 4]);
    const run = within(active).getByText("bcd");
    expect(run.style.letterSpacing).toBe("2pt");
    expect(run.style.transform).toBe("scaleX(1.4)");
    expect(run.style.textShadow).not.toBe("");
    expect(run.style.verticalAlign).not.toBe("");
    expect(controller.GetFontSize()).toBe(18);
    act(
      /** Commits the formatted draft normally. @returns Nothing. */ () => {
        expect(controller.Commit()).toBe(true);
      },
    );
    const text = doc.GetRefCellValue(address).getEditText();
    assert(text);
    const spans: Parameters<typeof text.GetCharAttribs>[1] = [];
    text.GetCharAttribs(0, spans);
    const native = new Map(
      spans.map(
        /** Reads the original typed payload and selected range. @param span - Character item. @returns Which ID and range. */ (
          span,
        ) => [span.pAttr?.Which(), span],
      ),
    );
    expect((native.get(EE_CHAR_FONTHEIGHT)?.pAttr as SvxFontHeightItem).GetHeight()).toBe(635);
    expect((native.get(EE_CHAR_KERNING)?.pAttr as SvxKerningItem).GetValue()).toBe(71);
    expect(native.get(EE_CHAR_FONTWIDTH)).toMatchObject({ nStart: 1, nEnd: 4 });
    expect(cellPresentation(doc, address).textRuns).toMatchObject([
      { start: 1, end: 4, shadow: true, spacing: 2, width: 140 },
    ]);
    const reopened = await readOdsDocument(await writeOdsDocument(doc));
    try {
      expect(cellPresentation(reopened, address).textRuns).toEqual(
        cellPresentation(doc, address).textRuns,
      );
    } finally {
      reopened.Dispose();
    }
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("preserves native spacing narrowing and the Calc ODS optical-sizing omission", /** Records CALC-957 and CALC-958 over native item values and a real ODS package. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const doc = controller.shell.GetDocument();
  const address = new ScAddress();
  const mounted = render(<CalcWorkbench {...session} />);
  try {
    act(
      /** Opens Character for a proper cell substring. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE, "abcd");
        controller.SetInputSelection(1, 3);
        frame.GetDispatcher().Execute(".uno:FontDialog");
      },
    );
    fireEvent.click(dialog().getByRole("tab", { name: "Position" }));
    const spacing = dialog().getByRole("spinbutton", { name: "Spacing (pt)" });
    fireEvent.change(spacing, { target: { value: "1000" } });
    expect(spacing).toHaveValue(1000);
    fireEvent.click(dialog().getByRole("checkbox", { name: "Auto" }));
    await accept();
    expect(
      within(screen.getByRole("textbox", { name: "Edit cell A1" })).getByText("bc").style
        .fontOpticalSizing,
    ).toBe("auto");
    act(
      /** Accepts the native cell input. @returns Nothing. */ () => {
        expect(controller.Commit()).toBe(true);
      },
    );
    const rich = doc.GetRefCellValue(address).getEditText();
    assert(rich);
    const spans: Parameters<typeof rich.GetCharAttribs>[1] = [];
    rich.GetCharAttribs(0, spans);
    const kern = spans.find(
      /** Locates the original signed spacing item. @param span - Native character attribute. @returns Match. */ (
        span,
      ) => span.pAttr instanceof SvxKerningItem,
    )?.pAttr as SvxKerningItem | undefined;
    expect(kern?.GetValue()).toBe(-30258);
    expect(cellPresentation(doc, address).textRuns).toMatchObject([{ opticalSizing: true }]);
    const reopened = await readOdsDocument(await writeOdsDocument(doc));
    try {
      expect(cellPresentation(reopened, address).textRuns?.[0]?.opticalSizing).toBeUndefined();
    } finally {
      reopened.Dispose();
    }
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("routes Font Effects to the active edit or worksheet page and discards reset, cancelled and stale edit results", /** Verifies native slot ownership and sparse edits over mixed attributes. @returns Completion. */ async () => {
  const session = createCalcSession();
  const { controller, frame } = session;
  const dispatcher = frame.GetDispatcher();
  const mounted = render(<CalcWorkbench {...session} />);
  try {
    expect(dispatcher.QueryState(".uno:FontDialog").enabled).toBe(false);
    act(
      /** Opens the original worksheet Font Effects entry. @returns Nothing. */ () => {
        dispatcher.Execute(".uno:FontEffectsDialog");
      },
    );
    const worksheet = within(screen.getByRole("dialog", { name: "Format Cells" }));
    expect(worksheet.getByRole("tab", { name: "Font Effects" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    fireEvent.click(worksheet.getByRole("button", { name: "Cancel" }));
    await act(/** Advances the cancelled request. @returns Completion. */ async () => {});
    act(
      /** Makes Shadow mixed before opening the edit effects route. @returns Nothing. */ () => {
        controller.StartInput(ScInputMode.SC_INPUT_TABLE, "abcd");
        controller.SetInputSelection(1, 2);
        controller.SetShadowed();
        controller.SetInputSelection(0, 3);
        dispatcher.Execute(".uno:FontEffectsDialog");
      },
    );
    expect(dispatcher.QueryDispatch(".uno:FontEffectsDialog")?.slot.slotId).toBe(
      SID_CHAR_DLG_EFFECT,
    );
    expect(dialog().getByRole("tab", { name: "Font Effects" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    const shadow = dialog().getByRole("checkbox", { name: "Shadow" });
    expect(shadow).toBePartiallyChecked();
    fireEvent.click(shadow);
    fireEvent.click(dialog().getByRole("button", { name: "Reset" }));
    expect(shadow).toBePartiallyChecked();
    await accept();
    expect(controller.GetShadowState()).toBeUndefined();

    fireEvent.click(screen.getByRole("menuitem", { name: "Format" }));
    fireEvent.click(screen.getByRole("menuitem", { name: /^Character/ }));
    fireEvent.click(dialog().getByRole("tab", { name: "Font Effects" }));
    fireEvent.click(dialog().getByRole("checkbox", { name: "Outline" }));
    await act(
      /** Cancels character changes without ending the cell draft. @returns Completion. */ async () => {
        fireEvent.click(dialog().getByRole("button", { name: "Cancel" }));
      },
    );
    expect(controller.GetOutlineState()).toBe(false);
    act(
      /** Opens a new native modal for a later stale completion. @returns Nothing. */ () => {
        dispatcher.Execute(".uno:FontEffectsDialog");
      },
    );
    fireEvent.click(dialog().getByRole("checkbox", { name: "Outline" }));
    act(
      /** Replaces the input generation at the same position. @returns Nothing. */ () => {
        controller.Cancel();
        controller.StartInput(ScInputMode.SC_INPUT_TABLE, "new");
      },
    );
    await accept();
    expect(controller.Input()).toBe("new");
    expect(controller.GetOutlineState()).toBe(false);
  } finally {
    mounted.unmount();
    session.Close();
  }
});
