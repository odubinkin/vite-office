/** @fileoverview Exercises Writer captions over actual tables and text frames. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SvxNumType } from "../../../editeng/inc/svxenum";
import { RES_KEEP } from "../../inc/hintids";
import { SwInsertTableFlags } from "../../inc/itabenum";
import { SwPosition } from "../../source/core/crsr/pam";
import { MakeFlySection } from "../../source/core/doc/doclay";
import { SwStartNode } from "../../source/core/docnode/node";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Opens the native dialog, enters a caption and accepts its editable properties. @param view - Mounted view. @param title - Caption content. @param decorate - Optional additional changes. @returns Completion of the accepted slot. */
async function caption(
  view: ReturnType<typeof createWriterDocumentSession>["view"],
  title: string,
  decorate?: (dialog: ReturnType<typeof within>) => void,
) {
  let result: ReturnType<typeof view.Execute> | undefined;
  act(
    /** Dispatches the source command through the real view. @returns Nothing. */
    () => {
      result = view.Execute(WRITER_COMMAND_IDS.insertCaptionDialog);
    },
  );
  const dialog = within(screen.getByRole("dialog", { name: "Insert Caption" }));
  fireEvent.change(dialog.getByRole("textbox", { name: "Caption" }), { target: { value: title } });
  decorate?.(dialog);
  await act(
    /** Waits for modal completion and field recalculation. @returns Completion. */
    async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
      if (result?.status === "executed") await result.value;
    },
  );
}

/** Reads the rendered paragraph with its visible field expansions. @param container - Mounted Writer. @param node - Native caption paragraph. @returns Rendered label. */
function displayedCaption(container: HTMLElement, node: SwTextNode): string | undefined {
  const paragraph = container
    .querySelector(`[data-writer-node-index="${node.GetIndex()}"]`)
    ?.cloneNode(true);
  if (!(paragraph instanceof HTMLElement)) return undefined;
  for (const marker of paragraph.querySelectorAll("[data-writer-field-marker]")) marker.remove();
  return paragraph.textContent ?? undefined;
}

it("inserts a Table sequence above or below the original model table and undoes its keep change", /** Verifies mounted dialog position and actual node and field ownership. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  shell.InsertTable({ mnInsMode: SwInsertTableFlags.All, mnRowsToRepeat: 1 }, 2, 2);
  const table = shell.IsCursorInTable();
  assert(table);
  const workspace = render(<WriterWorkbench isActive view={view} />);
  try {
    expect(screen.getByRole("button", { name: "Caption" })).toBeEnabled();
    await caption(view, "Inventory");
    const label = doc.nodes.at(table.GetIndex() - 1).GetTextNode();
    assert(label);
    expect(label.GetTextFormatColl().GetName()).toBe("Table");
    expect(label.GetpSwpHints()?.GetSequenceFields()[0]?.GetAttr().GetField().Expand()).toBe("1");
    expect(displayedCaption(workspace.container, label)).toBe("Table 1: Inventory");
    const original = table.GetTable().GetFrameFormat().GetAttrSet().GetItemIfSet(RES_KEEP, false);
    await caption(
      view,
      "Totals",
      /** Selects the source below-table position. @param dialog - Caption controls. @returns Nothing. */ (
        dialog,
      ) => {
        fireEvent.change(dialog.getByRole("combobox", { name: "Position" }), {
          target: { value: "after" },
        });
        fireEvent.change(dialog.getByRole("combobox", { name: "Numbering" }), {
          target: { value: String(SvxNumType.SVX_NUM_ROMAN_UPPER) },
        });
      },
    );
    const totals = doc.nodes.at(table.EndOfSectionIndex() + 1).GetTextNode();
    assert(totals);
    expect(displayedCaption(workspace.container, label)).toBe("Table I: Inventory");
    expect(displayedCaption(workspace.container, totals)).toBe("Table II: Totals");
    act(
      /** Replays one caption action and checks restored table formatting. @returns Nothing. */
      () => {
        expect(shell.Undo()).toBe(true);
        expect(table.GetTable().GetFrameFormat().GetAttrSet().GetItemIfSet(RES_KEEP, false)).toBe(
          original,
        );
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(displayedCaption(workspace.container, totals)).toBe("Table II: Totals");
  } finally {
    workspace.unmount();
    session.Close();
  }
});

it("keeps Text captions and changes to the separator inside the original frame", /** Ports the original insertCaption.py frame sequence and separator assertions. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const body = doc.paragraphs[0];
  assert(body);
  const anchor = new SwPosition(body);
  const items = new SfxItemSet(doc.GetAttrPool(), [[1, 32767]]);
  const frame = MakeFlySection(doc, RndStdIds.FLY_AT_PARA, anchor, items);
  items.Dispose();
  anchor.Dispose();
  const start = frame?.GetContent().GetContentIdx()?.GetNode();
  assert(start instanceof SwStartNode);
  const paragraph = doc
    .GetNodes()
    .at(start.GetIndex() + 1)
    .GetTextNode();
  assert(paragraph);
  shell.FocusNode(paragraph);
  const workspace = render(<WriterWorkbench isActive view={view} />);
  try {
    await caption(view, "Caption");
    await caption(
      view,
      "Caption2",
      /** Adds a hyphen before the saved separator. @param dialog - Caption controls. @returns Nothing. */ (
        dialog,
      ) => {
        fireEvent.change(dialog.getByRole("textbox", { name: "Before caption" }), {
          target: { value: "-: " },
        });
      },
    );
    await caption(
      view,
      "Caption3",
      /** Adds another hyphen and expressly selects End. @param dialog - Caption controls. @returns Nothing. */ (
        dialog,
      ) => {
        expect(dialog.getByRole("textbox", { name: "Before caption" })).toHaveValue("-: ");
        fireEvent.change(dialog.getByRole("textbox", { name: "Before caption" }), {
          target: { value: "--: " },
        });
        fireEvent.change(dialog.getByRole("combobox", { name: "Position" }), {
          target: { value: "after" },
        });
      },
    );
    const blocks = doc.nodes.GetSectionBlocks(start);
    expect(blocks).toHaveLength(4);
    expect(
      blocks.slice(1).map(
        /** Reads each caption through the Editor’s field projection. @param block - Native frame block. @returns Rendered caption. */
        (block) => {
          const label = block.GetTextNode();
          assert(label);
          return displayedCaption(workspace.container, label);
        },
      ),
    ).toEqual(["Text 1: Caption", "Text 2-: Caption2", "Text 3--: Caption3"]);
  } finally {
    workspace.unmount();
    session.Close();
  }
});
