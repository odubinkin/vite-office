/** @fileoverview Ports the Writer page-style numbering dialog regression tdf125104. */
import { act, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { expect, it } from "vitest";
import { SvxNumType } from "../../../editeng/inc/svxenum";
import { initializeLibXml2 } from "../../../external/libxml2/libxml2";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("updates inserted page numbers through the native Page Style numbering item", /** Ports the original ordinal and Devanagari dialog sequence, including reopen and cancel. @returns Completion. */ async () => {
  await initializeLibXml2();
  const session = createWriterDocumentSession();
  const { view } = session;
  const document = view.GetWrtShell().GetDoc();
  const mounted = render(<WriterWorkbench isActive view={view} />);

  /** Opens the normal command and returns the original page-number selector. @returns Dialog and active selector. */
  function openNumbering() {
    act(
      /** Opens the active page style using the original request. @returns Nothing. */ () => {
        view.Execute(WRITER_COMMAND_IDS.pageDialog);
      },
    );
    const dialog = screen.getByRole("dialog", { name: "Page Style" });
    fireEvent.click(within(dialog).getByRole("tab", { name: "Page" }));
    return { dialog, select: within(dialog).getByRole("combobox", { name: "Page numbers:" }) };
  }

  /** Reads the rendered field portions in page order. @returns Visible numbers. */
  function displayedNumbers(): readonly (string | null)[] {
    return Array.from(
      mounted.container.querySelectorAll("[data-writer-field-expansion]"),
      /** Reads one real page number field's presentation. @param element - Rendered field. @returns Visible number. */ (
        element,
      ) => element.textContent,
    );
  }

  /** Accepts a page number type and waits for the attached field presentations to change. @param label - Native format example. @param type - UNO type stored by the Page tab. @param expected - Rendered page fields. @returns Dialog completion. */
  async function selectNumbering(
    label: string,
    type: SvxNumType,
    expected: readonly string[],
  ): Promise<void> {
    const { dialog, select } = openNumbering();
    const option = within(select).getByRole("option", { name: label });
    expect(option).toHaveValue(String(type));
    fireEvent.change(select, { target: { value: String(type) } });
    fireEvent.click(within(dialog).getByRole("button", { name: "OK" }));
    expect(within(dialog).queryByRole("alert")?.textContent).toBeUndefined();
    expect(dialog).not.toBeInTheDocument();
    await waitFor(
      /** Verifies the actual style, layout and painting after acceptance. @returns Assertion. */ () => {
        expect(document.GetPageDesc().GetNumType().GetNumberingType()).toBe(type);
        expect(displayedNumbers()).toEqual(expected);
      },
    );
  }

  try {
    act(
      /** Inserts the two fields and the same page break as the original test. @returns Nothing. */ () => {
        view.Execute(WRITER_COMMAND_IDS.insertPageNumberField);
        view.Execute(WRITER_COMMAND_IDS.insertPageBreak);
        view.Execute(WRITER_COMMAND_IDS.insertPageNumberField);
      },
    );
    expect(displayedNumbers()).toEqual(["1", "2"]);

    await selectNumbering("1st, 2nd, 3rd, ...", SvxNumType.SVX_NUM_TEXT_NUMBER, ["1st", "2nd"]);
    const { dialog, select } = openNumbering();
    expect(select).toHaveValue(String(SvxNumType.SVX_NUM_TEXT_NUMBER));
    fireEvent.change(select, { target: { value: String(SvxNumType.SVX_NUM_ARABIC) } });
    fireEvent.click(within(dialog).getByRole("button", { name: "Cancel" }));
    expect(displayedNumbers()).toEqual(["1st", "2nd"]);

    await selectNumbering("क, ख, ग, ...", SvxNumType.SVX_NUM_CHARS_NEPALI, ["क", "ख"]);
    await selectNumbering("१, २, ३, ...", SvxNumType.SVX_NUM_NUMBER_INDIC_DEVANAGARI, ["१", "२"]);

    act(
      /** Reverts the whole native Page Style edit. @returns Dispatch result. */ () =>
        view.Execute(WRITER_COMMAND_IDS.undo),
    );
    expect(displayedNumbers()).toEqual(["क", "ख"]);
    act(
      /** Restores the accepted numbering item. @returns Dispatch result. */ () =>
        view.Execute(WRITER_COMMAND_IDS.redo),
    );
    expect(displayedNumbers()).toEqual(["१", "२"]);

    const metadata = { title: "Page numbering" };
    const reopened = await readOdtDocument(await writeOdtDocument(document, metadata), metadata);
    try {
      expect(reopened.document.GetPageDesc().GetNumType().GetNumberingType()).toBe(
        SvxNumType.SVX_NUM_NUMBER_INDIC_DEVANAGARI,
      );
    } finally {
      reopened.document.Dispose();
    }
  } finally {
    mounted.unmount();
    session.Close();
  }
});
