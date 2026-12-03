/** @fileoverview Exercises the original Writer field dialog workflow through the mounted workbench. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { initializeLibXml2 } from "../../../external/libxml2/libxml2";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { GetTextFieldAtPos } from "../../inc/txtfld";
import { SwDropDownField } from "../../source/core/fields/flddropdown";
import { SwDateTimeField } from "../../source/core/fields/flddat";
import { SwDocInfoField } from "../../source/core/fields/docufld";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("ports the native Input list field UI test and applies modal list edits through undo", /** Ports the original Input list scenario and verifies undo. @returns Completion. */ async () => {
  const { view } = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench isActive view={view} />);
  try {
    act(
      /** Opens the native Fields child. @returns Nothing. */ () => {
        expect(view.Execute(Commands.insertField).status).toBe("executed");
      },
    );
    const dialog = screen.getByRole("dialog", { name: "Fields" });
    expect(dialog).not.toHaveAttribute("aria-modal");
    const fields = within(dialog);
    fireEvent.click(fields.getByRole("tab", { name: "Functions" }));
    const types = fields.getByRole("listbox", { name: "Type" });
    fireEvent.change(types, {
      target: {
        value: within(types).getByRole<HTMLOptionElement>("option", { name: "Input list" }).value,
      },
    });
    for (const item of ["Item1", "Item2", "Item3"]) {
      fireEvent.change(fields.getByRole("textbox", { name: "Item" }), { target: { value: item } });
      fireEvent.click(fields.getByRole("button", { name: "Add" }));
    }
    expect(
      within(fields.getByRole("listbox", { name: "Items on list" })).getAllByRole("option"),
    ).toHaveLength(3);
    fireEvent.click(fields.getByRole("button", { name: "Insert" }));
    expect(dialog).toBeVisible();
    const close = fields.getAllByRole("button", { name: "Close" }).at(-1);
    assert(close);
    fireEvent.click(close);

    const shell = view.GetWrtShell();
    /** Reads the field at its original dummy character. @returns Attached Input list field. */
    function field(): SwDropDownField {
      const value = GetTextFieldAtPos(shell.GetActiveParagraph(), 0)?.GetAttr().GetField();
      if (!(value instanceof SwDropDownField)) throw new Error("Expected the Input list field.");
      return value;
    }
    expect(field().GetData().items).toEqual(["Item1", "Item2", "Item3"]);
    act(
      /** Selects the field and dispatches its modal editor. @returns Nothing. */ () => {
        view.Execute(Commands.selectAll);
        view.Execute(Commands.editField);
      },
    );
    const modal = screen.getByRole("dialog", { name: "Edit Fields" });
    expect(modal).toHaveAttribute("aria-modal", "true");
    const editor = within(modal);
    expect(editor.getByRole<HTMLOptionElement>("option", { name: "Input list" }).selected).toBe(
      true,
    );
    const items = editor.getByRole("listbox", { name: "Items on list" });
    expect(within(items).getAllByRole("option")).toHaveLength(3);
    fireEvent.change(items, { target: { value: "2" } });
    fireEvent.click(editor.getByRole("button", { name: "Move Up" }));
    await act(
      /** Accepts the reordered list. @returns Nothing. */ async () => {
        fireEvent.click(editor.getByRole("button", { name: "OK" }));
      },
    );
    expect(field().GetData().items).toEqual(["Item1", "Item3", "Item2"]);
    act(
      /** Restores the list through the native history slot. @returns Nothing. */ () => {
        view.Execute(Commands.undo);
      },
    );
    expect(field().GetData().items).toEqual(["Item1", "Item2", "Item3"]);

    act(
      /** Reopens Fields through the toolbox slot. @returns Nothing. */ () => {
        view.Execute(Commands.insertFieldCtrl);
      },
    );
    expect(screen.getByRole("tab", { name: "Functions" })).toHaveAttribute("aria-selected", "true");
    act(
      /** Closes Fields through the same toolbox slot. @returns Nothing. */ () => {
        view.Execute(Commands.insertFieldCtrl);
      },
    );
    expect(screen.queryByRole("dialog", { name: "Fields" })).toBeNull();
  } finally {
    workbench.unmount();
    view.Close();
  }
});

it("inserts live dates and document information through the original notebook pages", /** Verifies field parameters in the model after insertion from two native notebook pages. @returns Completion. */ async () => {
  await initializeLibXml2();
  const { view } = createWriterDocumentSession();
  const workbench = render(<WriterWorkbench isActive view={view} />);
  try {
    const properties = view.GetWrtShell().GetDoc().documentProperties.GetDocumentProperties();
    const title = unicode("Original title");
    try {
      properties.setTitle(title);
    } finally {
      title.dispose();
    }
    fireEvent.click(screen.getByRole("menuitem", { name: "Insert" }));
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "Field" }), { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("menuitemcheckbox", { name: /More Fields/ }));
    const fields = within(screen.getByRole("dialog", { name: "Fields" }));
    fireEvent.change(fields.getByRole("listbox", { name: "Select" }), { target: { value: "1" } });
    fireEvent.change(fields.getByRole("spinbutton", { name: "Offset in days" }), {
      target: { value: "2" },
    });
    const formats = fields.getByRole("listbox", { name: "Format" });
    const additional = within(formats).getByRole<HTMLOptionElement>("option", {
      name: "Additional formats…",
    });
    fireEvent.change(formats, { target: { value: additional.value } });
    const numbers = within(screen.getByRole("dialog", { name: "Format Number" }));
    const code = numbers.getByRole("textbox", { name: "Format Code" });
    fireEvent.change(code, { target: { value: "0.000000" } });
    fireEvent.click(numbers.getByRole("button", { name: "Add" }));
    expect(code).toHaveFocus();
    expect(numbers.getByRole("listbox", { name: "Format" })).not.toHaveValue("0.000000");
    fireEvent.change(code, { target: { value: 'YYYY-MM-DD" inserted"' } });
    fireEvent.click(numbers.getByRole("button", { name: "OK" }));
    fireEvent.click(fields.getByRole("button", { name: "Insert" }));
    const paragraph = view.GetWrtShell().GetActiveParagraph();
    const date = GetTextFieldAtPos(paragraph, 0)?.GetAttr().GetField();
    assert(date instanceof SwDateTimeField);
    expect(date.GetOffset()).toBe(2880);
    const dateFormat = view.GetWrtShell().GetDoc().GetNumberFormatter().GetEntry(date.GetFormat());
    assert(dateFormat);
    expect(text(dateFormat.GetFormatstring())).toBe('YYYY-MM-DD" inserted"');

    fireEvent.click(fields.getByRole("tab", { name: "DocInformation" }));
    const types = fields.getByRole("listbox", { name: "Type" });
    fireEvent.change(types, {
      target: {
        value: within(types).getByRole<HTMLOptionElement>("option", { name: "Title" }).value,
      },
    });
    fireEvent.click(fields.getByRole("checkbox", { name: "Fixed content" }));
    fireEvent.click(fields.getByRole("button", { name: "Insert" }));
    const info = GetTextFieldAtPos(paragraph, 1)?.GetAttr().GetField();
    assert(info instanceof SwDocInfoField);
    expect(info.IsFixed()).toBe(true);
    expect(info.Expand()).toBe("Original title");
  } finally {
    workbench.unmount();
    view.Close();
  }
});
