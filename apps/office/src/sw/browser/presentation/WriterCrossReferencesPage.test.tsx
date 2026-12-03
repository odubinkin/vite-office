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

/** Selects an option by its native displayed label. @param label - List box name. @param choice - Option name. @returns Nothing. */
function choose(label: string, choice: string): void {
  const list = references().getByRole("listbox", { name: label });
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

it("uses the native sequence identity selected by caption", /** Verifies that a caption list entry points to the exact sequence field. @returns Nothing. */ () => {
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
  } finally {
    mounted.unmount();
    session.Close();
  }
});
