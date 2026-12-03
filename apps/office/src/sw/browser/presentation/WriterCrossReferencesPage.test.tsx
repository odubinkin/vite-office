/** @fileoverview Ports the native reference dialog regression and exercises Writer field history. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { ODF_NAMESPACES } from "../../../xmloff/source/core/xmltoken";
import { importWriterXml } from "../../source/filter/xml/xmlimp";
import { RefFieldFormat } from "../../inc/reffld";
import { ReferencesSubtype } from "../../inc/reffldsubtype";
import { SwPosition } from "../../source/core/crsr/pam";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Returns the active native notebook page. @returns Scoped UI queries. */
function references() {
  return within(screen.getByRole("tabpanel", { name: "Cross-references" }));
}

/** Selects an option by its native displayed label. @param label - List box name. @param choice - Option name. @param page - Current fields page. @returns Nothing. */
function choose(label: string, choice: string, page = references()): void {
  const list = page.getByRole("listbox", { name: label });
  const option = within(list).getByRole<HTMLOptionElement>("option", { name: choice });
  fireEvent.change(list, { target: { value: option.value } });
}

it("ports tdf135938: refreshes named targets and synchronizes Name after filtering", /** Exercises both native reference types through the modeless child. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const mounted = render(<WriterWorkbench isActive view={view} />);
  try {
    act(
      /** Opens the same child from the native command slot. @returns Nothing. */ () => {
        view.Execute(Commands.insertReferenceField);
      },
    );
    const name = references().getByRole("textbox", { name: "Name" });
    const insert = references().getByRole("button", { name: "Insert" });
    for (const target of ["ABC", "DEF"]) {
      fireEvent.change(name, { target: { value: target } });
      fireEvent.click(insert);
      expect(insert).toBeDisabled();
      expect(references().getByRole("option", { name: target })).toBeVisible();
    }
    choose("Type", "Insert Reference");
    expect(name).toHaveValue("DEF");
    fireEvent.change(references().getByRole("textbox", { name: "Filter" }), {
      target: { value: " a " },
    });
    expect(name).toHaveValue("ABC");
    expect(
      within(references().getByRole("listbox", { name: "Selection" })).getAllByRole("option"),
    ).toHaveLength(1);
    fireEvent.click(insert);
    const hint = view.GetWrtShell().GetActiveParagraph().GetpSwpHints()?.GetReferenceFields()[0];
    expect(hint?.GetAttr().GetField().GetData()).toMatchObject({
      name: "ABC",
      source: ReferencesSubtype.SetRefAttr,
      format: RefFieldFormat.Page,
    });
    expect(hint?.GetAttr().GetField().Expand()).toBe("1");

    fireEvent.click(screen.getByRole("tab", { name: "Document" }));
    act(
      /** Reuses the current child and activates the original reference page. @returns Nothing. */ () => {
        view.Execute(Commands.insertReferenceField);
      },
    );
    expect(screen.getByRole("tab", { name: "Cross-references" })).toHaveAttribute(
      "aria-selected",
      "true",
    );
    expect(screen.getAllByRole("dialog", { name: "Fields" })).toHaveLength(1);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("creates a ranged reference mark with native undo and inserts referenced text", /** Checks the selected text, attached attribute and field result. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const node = shell.GetActiveParagraph();
  node.SetText("Target body.");
  const mounted = render(<WriterWorkbench isActive view={view} />);
  try {
    const left = new SwPosition(node, 0);
    const right = new SwPosition(node, 6);
    try {
      act(
        /** Selects the reference range in the document and opens its page. @returns Nothing. */ () => {
          shell.SetPaM(right, left);
          view.Execute(Commands.insertReferenceField);
        },
      );
    } finally {
      left.Dispose();
      right.Dispose();
    }
    expect(references().getByRole("textbox", { name: "Value" })).toHaveValue("Target");
    fireEvent.change(references().getByRole("textbox", { name: "Name" }), {
      target: { value: "Target name" },
    });
    fireEvent.click(references().getByRole("button", { name: "Insert" }));
    const document = shell.GetDoc();
    expect(document.GetRefMark("Target name")?.GetTextRefMark()?.GetEnd()).toBe(6);
    expect(node.GetText()).toBe("Target body.");
    act(
      /** Reverts reference mark creation through the history slot. @returns Nothing. */ () => {
        view.Execute(Commands.undo);
      },
    );
    expect(document.GetRefMark("Target name")).toBeUndefined();
    act(
      /** Restores the reference mark and moves the cursor beyond the target range. @returns Nothing. */ () => {
        view.Execute(Commands.redo);
        const point = new SwPosition(node, node.Len());
        try {
          shell.SetPaM(point);
        } finally {
          point.Dispose();
        }
      },
    );
    expect(document.GetRefMark("Target name")?.GetTextRefMark()?.GetEnd()).toBe(6);
    choose("Type", "Insert Reference");
    choose("Refer using:", "Referenced text");
    fireEvent.click(references().getByRole("button", { name: "Insert" }));
    const field = node.GetpSwpHints()?.GetReferenceFields()[0]?.GetAttr().GetField();
    assert(field);
    expect(field.Expand()).toBe("Target");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("uses the native sequence identity selected by caption", /** Verifies the exact sequence identity and native edit acceptance. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const ns = `xmlns:office="${ODF_NAMESPACES.office}" xmlns:text="${ODF_NAMESPACES.text}" xmlns:ooow="${ODF_NAMESPACES.ooow}"`;
  const { document } = importWriterXml(
    `<office:document-styles ${ns}/>`,
    `<office:document-content ${ns}><office:body><office:text>
      <text:sequence-decls><text:sequence-decl text:name="Example" text:display-outline-level="0"/></text:sequence-decls>
      <text:p>References: </text:p>
      <text:p>Example <text:sequence text:name="Example" text:formula="ooow:Example+1">1</text:sequence>: first</text:p>
      <text:p>Example <text:sequence text:name="Example" text:formula="ooow:Example+1">2</text:sequence>: second</text:p>
    </office:text></office:body></office:document-content>`,
    { title: "Caption targets" },
  );
  document.getIDocumentFieldsAccess().UpdateRefFields();
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: "Caption targets",
  });
  const mounted = render(<WriterWorkbench isActive view={view} />);
  try {
    act(
      /** Opens the reference tab over the imported document. @returns Nothing. */ () => {
        view.Execute(Commands.insertReferenceField);
      },
    );
    choose("Type", "Example");
    choose("Selection", "Example 2: second");
    choose("Refer using:", "Number");
    fireEvent.click(references().getByRole("button", { name: "Insert" }));
    const field = document.paragraphs[0]
      ?.GetpSwpHints()
      ?.GetReferenceFields()[0]
      ?.GetAttr()
      .GetField();
    const target = document.paragraphs[2]
      ?.GetpSwpHints()
      ?.GetSequenceFields()[0]
      ?.GetAttr()
      .GetField();
    assert(field && target);
    expect(field.GetData()).toMatchObject({
      name: "Example",
      source: ReferencesSubtype.SequenceField,
      sequenceNumber: target.GetSeqNumber(),
      format: RefFieldFormat.Numbering,
    });
    expect(field.Expand()).toBe("2");
    fireEvent.click(references().getByRole("button", { name: "Close" }));
    const hint = document.paragraphs[0]?.GetpSwpHints()?.GetReferenceFields()[0];
    assert(hint);
    openField(session.view, hint.GetStart());
    const modal = editFields();
    expect(modal.getByRole("textbox", { name: "Name" })).toHaveValue("Example 2: second");
    const undo = document.GetUndoManager();
    const count = undo.GetUndoActionCount();
    await act(
      /** Accepts the already selected sequence. @returns Completion. */ async () => {
        fireEvent.click(modal.getByRole("button", { name: "OK" }));
      },
    );
    expect(undo.GetUndoActionCount()).toBe(count + 1);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

/** Returns the current attached field page. @returns Modal UI queries. */
function editFields() {
  return within(screen.getByRole("dialog", { name: "Edit Fields" }));
}

/** Opens the native field command at a current paragraph marker. @param view - Active Writer view. @param offset - Marker offset. @returns Nothing. */
function openField(
  view: ReturnType<typeof createWriterDocumentSession>["view"],
  offset: number,
): void {
  const shell = view.GetWrtShell();
  const point = new SwPosition(shell.GetActiveParagraph(), offset);
  try {
    act(
      /** Moves through the native cursor and dispatches the modal editor. @returns Nothing. */ () => {
        shell.SetPaM(point);
        expect(view.Execute(Commands.editField).status).toBe("executed");
      },
    );
  } finally {
    point.Dispose();
  }
}

it("edits a reference in place and applies its draft when traveling to the next reference", /** Checks same-type travel, cancellation of the next draft, and native undo/redo. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const ns = `xmlns:office="${ODF_NAMESPACES.office}" xmlns:text="${ODF_NAMESPACES.text}"`;
  const { document } = importWriterXml(
    `<office:document-styles ${ns}/>`,
    `<office:document-content ${ns}><office:body><office:text>
      <text:p><text:reference-ref text:ref-name="Old" text:reference-format="text">Alpha</text:reference-ref>
      <text:drop-down><text:label text:value="Other type"/></text:drop-down>
      <text:reference-ref text:ref-name="Missing" text:reference-format="text">Unresolved</text:reference-ref></text:p>
      <text:p><text:reference-mark-start text:name="Old"/>Alpha<text:reference-mark-end text:name="Old"/></text:p>
      <text:p><text:bookmark-start text:name="Destination"/>Beta<text:bookmark-end text:name="Destination"/></text:p>
    </office:text></office:body></office:document-content>`,
    { title: "Editable references" },
  );
  session.docShell.ReplaceDocument(document, session.docShell.GetDocumentState(), {
    kind: "untitled",
    name: "Editable references",
  });
  const mounted = render(<WriterWorkbench isActive view={view} />);
  try {
    const [first, second] = document.paragraphs[0]?.GetpSwpHints()?.GetReferenceFields() ?? [];
    assert(first && second);
    openField(view, first.GetStart());
    let modal = editFields();
    expect(modal.getByRole("textbox", { name: "Name" })).toHaveValue("Old");
    expect(modal.queryByRole("option", { name: "Set Reference" })).toBeNull();
    expect(modal.getByRole("button", { name: "Previous field of same type" })).toBeDisabled();
    choose("Type", "Bookmarks", modal);
    choose("Selection", "Destination", modal);
    choose("Refer using:", "Page number (styled)", modal);
    await act(
      /** Applies the draft and travels to the next reference past the intervening Input list. @returns Completion. */ async () => {
        fireEvent.click(modal.getByRole("button", { name: "Next field of same type" }));
      },
    );
    expect(first.GetAttr().GetField().GetData()).toMatchObject({
      name: "Destination",
      source: ReferencesSubtype.Bookmark,
      format: RefFieldFormat.AsPageStyle,
    });
    modal = editFields();
    expect(modal.getByRole("textbox", { name: "Name" })).toHaveValue("Missing");
    expect(modal.getByRole("button", { name: "Next field of same type" })).toBeDisabled();
    fireEvent.change(modal.getByRole("textbox", { name: "Name" }), { target: { value: "Old" } });
    await act(
      /** Cancels the draft on the second field only. @returns Completion. */ async () => {
        fireEvent.click(modal.getByRole("button", { name: "Cancel" }));
      },
    );
    expect(second.GetAttr().GetField().GetData().name).toBe("Missing");
    act(
      /** Restores the original field at its retained marker. @returns Nothing. */ () => {
        view.Execute(Commands.undo);
      },
    );
    expect(first.GetAttr().GetField().GetData()).toMatchObject({
      name: "Old",
      format: RefFieldFormat.Content,
    });
    expect(first.GetAttr().GetField().Expand()).toBe("Alpha");
    act(
      /** Reapplies the accepted change with native history. @returns Nothing. */ () => {
        view.Execute(Commands.redo);
      },
    );
    expect(first.GetAttr().GetField().GetData().name).toBe("Destination");
    expect(first.GetAttr().GetField().Expand()).toBe("1");
  } finally {
    mounted.unmount();
    session.Close();
  }
});
