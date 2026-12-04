/** @fileoverview Verifies section Options staging, native items, layout, ODT and history. */
import { act, cleanup, fireEvent, render, screen, waitFor, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SvxIndentValue, SvxLRSpaceItem } from "../../../editeng/inc/lrspitem";
import { createCentimetreWriterDocumentSession } from "../../../test/writer-measurement-fixtures";
import { RES_BACKGROUND, RES_LR_SPACE } from "../../inc/hintids";
import { GetSectionLayoutOptions } from "../../source/core/docnode/ndsect-update";
import { SectionType, SwSectionData } from "../../source/core/docnode/section";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { WriterWorkbench } from "./writer-view";

it("stages section Options and roundtrips the signed indent and color in ODT", /** Verifies nested dialog editing, inherited item restoration and the saved format. @returns Completion. */ async () => {
  const session = createCentimetreWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const text = doc.nodes.MakeTextNode();
  text.SetText("Nested section paragraph");
  const child = doc.nodes.InsertTextSection(
    text,
    new SwSectionData(SectionType.Content, "Inner"),
    undefined,
    text,
  );
  const parent = doc.nodes.InsertTextSection(
    child,
    new SwSectionData(SectionType.Content, "Outer"),
    undefined,
    child,
  );
  const format = child.GetSection().GetFormat();
  const outerFormat = parent.GetSection().GetFormat();
  format.SetDerivedFrom(outerFormat);
  outerFormat.SetFormatAttr(
    new SvxLRSpaceItem(
      SvxIndentValue.twips(144),
      SvxIndentValue.zero(),
      SvxIndentValue.zero(),
      RES_LR_SPACE,
    ),
  );
  doc.GetUndoManager().Clear();
  const original = { before: 144, after: 0, background: "transparent" };

  /** Opens the single selected section's Options notebook. @returns Nested dialog queries. */
  async function openOptions(): Promise<ReturnType<typeof within>> {
    const edit = within(await screen.findByRole("dialog", { name: "Edit Sections" }));
    fireEvent.click(edit.getByRole("treeitem", { name: "Inner" }));
    fireEvent.click(edit.getByRole("button", { name: "Options…" }));
    expect(screen.queryByRole("dialog", { name: "Edit Sections" })).toBeNull();
    return within(screen.getByRole("dialog", { name: "Options" }));
  }

  /** Opens Edit Sections through its native slot. @returns Nothing. */
  function openEdit(): void {
    act(
      /** Dispatches the Writer Edit Region command. @returns Nothing. */ () => {
        expect(view.Execute(WRITER_COMMAND_IDS.editRegion).status).toBe("executed");
      },
    );
  }

  try {
    render(<WriterWorkbench view={view} isActive />);
    openEdit();
    let options = await openOptions();
    const before = options.getByRole("spinbutton", { name: "Before section" });
    expect(before).toHaveFocus();
    expect(before).toHaveAttribute("aria-valuenow", "0.25");
    fireEvent.change(before, { target: { value: "1.27" } });
    fireEvent.keyDown(before, { key: "Escape" });
    expect(screen.queryByRole("dialog", { name: "Options" })).toBeNull();
    await waitFor(
      /** Verifies that closing the nested dialog returns focus to its opener. @returns Nothing. */
      () => expect(screen.getByRole("button", { name: "Options…" })).toHaveFocus(),
    );
    expect(GetSectionLayoutOptions(child)).toEqual(original);

    options = await openOptions();
    fireEvent.change(options.getByRole("spinbutton", { name: "Before section" }), {
      target: { value: "-1.27" },
    });
    fireEvent.click(options.getByRole("button", { name: "OK" }));
    expect(GetSectionLayoutOptions(child)).toEqual(original);
    fireEvent.click(
      within(screen.getByRole("dialog", { name: "Edit Sections" })).getByRole("button", {
        name: "Cancel",
      }),
    );
    expect(GetSectionLayoutOptions(child)).toEqual(original);
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);

    openEdit();
    options = await openOptions();
    fireEvent.change(options.getByRole("spinbutton", { name: "Before section" }), {
      target: { value: "-1.27" },
    });
    fireEvent.keyDown(options.getByRole("tab", { name: "Indents" }), { key: "ArrowDown" });
    expect(options.getByRole("tab", { name: "Background" })).toHaveFocus();
    fireEvent.click(options.getByRole("button", { name: "Color" }));
    fireEvent.click(options.getByRole("button", { name: "Reset" }));
    expect(options.getByRole("button", { name: "None" })).toHaveAttribute("aria-pressed", "true");
    fireEvent.click(options.getByRole("button", { name: "Color" }));
    fireEvent.change(options.getByLabelText("Background color"), { target: { value: "#ffcc00" } });
    fireEvent.click(options.getByRole("button", { name: "OK" }));
    expect(GetSectionLayoutOptions(child)).toEqual(original);

    fireEvent.click(
      within(screen.getByRole("dialog", { name: "Edit Sections" })).getByRole("button", {
        name: "OK",
      }),
    );
    const updated = { before: -720, after: 0, background: "#ffcc00" };
    await waitFor(
      /** Waits for the native asynchronous dialog command. @returns Nothing. */
      () => expect(GetSectionLayoutOptions(child)).toEqual(updated),
    );
    const paragraph = screen.getByText("Nested section paragraph").closest("[data-active]");
    expect(paragraph).toHaveStyle({ marginLeft: "-28.8pt", backgroundColor: "#ffcc00" });
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(1);
    act(
      /** Restores the original inherited format. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(format.GetAttrSet().GetItemIfSet(RES_LR_SPACE, false)).toBeUndefined();
    expect(format.GetAttrSet().GetItemIfSet(RES_BACKGROUND, false)).toBeUndefined();
    expect(GetSectionLayoutOptions(child)).toEqual(original);
    act(
      /** Replays the accepted format without replacing the text node. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(GetSectionLayoutOptions(child)).toEqual(updated);

    const title = "Section options";
    const reopened = await readOdtDocument(await writeOdtDocument(doc, { title }), { title });
    const reopenedChild = reopened.document.paragraphs
      .find(
        /** Locates the imported content. @param node - Imported paragraph. @returns Whether it is the original nested paragraph. */
        (node) => node.GetText() === text.GetText(),
      )
      ?.FindSectionNode();
    assert(reopenedChild);
    expect(GetSectionLayoutOptions(reopenedChild)).toEqual(updated);
  } finally {
    cleanup();
    session.Close();
  }
});
