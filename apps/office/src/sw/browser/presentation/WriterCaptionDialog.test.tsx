/** @fileoverview Exercises Writer captions over actual tables and text frames. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { decodeBase64 } from "../../../comphelper/source/misc/base64";
import { readOdtDocument } from "../../source/filter/xml/swxml";
import { writeOdtDocument } from "../../source/filter/xml/wrtxml";
import { SvxNumType, SvxShadowLocation } from "../../../editeng/inc/svxenum";
import { SvxShadowItem } from "../../../editeng/source/items/frmitems.shadow";
import { RES_KEEP, RES_SHADOW, RES_TXTATR_CHARFMT } from "../../inc/hintids";
import { aFrameFormatSetRange } from "../../source/core/bastyp/init";
import { SwFormatAnchor } from "../../inc/fmtanchr";
import { Size } from "../../../tools/inc/gen";
import { Graphic } from "../../../vcl/source/gdi/graph";
import { SwInsertTableFlags } from "../../inc/itabenum";
import { SwPaM, SwPosition } from "../../source/core/crsr/pam";
import { createWriterNumFormat } from "../../source/core/doc/number";
import { SwTextCharFormat } from "../../source/core/txtnode/txtatr2";
import { CollectSplitFlyTables, GetFlySingleTable } from "../../source/core/layout/flycnt";
import { FillFramePageItemSet, ResetFramePage } from "../../source/ui/frmdlg/frmpage";
import { MakeFlySection } from "../../source/core/doc/doclay";
import { SwStartNode } from "../../source/core/docnode/node";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { SfxItemSet } from "../../../svl/source/items/itemset";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Opens the native dialog, enters a caption and accepts its editable properties. @param view - Mounted view. @param title - Caption content. @param decorate - Optional additional changes. @param alreadyOpen - Whether the graphic popup dispatched the slot. @returns Completion of the accepted slot. */
async function caption(
  view: ReturnType<typeof createWriterDocumentSession>["view"],
  title: string,
  decorate?: (dialog: ReturnType<typeof within>) => void,
  alreadyOpen = false,
) {
  let result: ReturnType<typeof view.Execute> | undefined;
  if (!alreadyOpen)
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

it("applies chapter settings in the child and styles only the native caption label", /** Verifies independent modal acceptance, chapter sample and real character hint. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const heading = doc.paragraphs[0];
  assert(heading);
  heading.SetText("Inventory chapter");
  heading.ChgFormatColl(doc.GetTextFormatColl("heading-1"));
  doc.GetOutlineNumRule().Set(0, createWriterNumFormat("numbered", ""));
  const end = new SwPosition(heading, heading.Len());
  try {
    shell.SetPaM(end);
  } finally {
    end.Dispose();
  }
  shell.InsertTable({ mnInsMode: SwInsertTableFlags.All, mnRowsToRepeat: 1 }, 2, 2);
  const table = shell.IsCursorInTable();
  assert(table);
  const style = doc.MakeCharFormat("Caption marker", doc.GetDfltCharFormat());
  const workspace = render(<WriterWorkbench isActive view={view} />);
  const sequence = doc.getIDocumentFieldsAccess().FindSetExpFieldType("Table");
  assert(sequence);
  try {
    fireEvent.click(screen.getByRole("button", { name: "Caption" }));
    let parent = within(screen.getByRole("dialog", { name: "Insert Caption" }));
    fireEvent.click(parent.getByRole("button", { name: "Options…" }));
    let child = within(screen.getByRole("dialog", { name: "Caption Options" }));
    fireEvent.change(child.getByRole("combobox", { name: "Up to level" }), {
      target: { value: "0" },
    });
    fireEvent.keyDown(child.getByRole("combobox", { name: "Up to level" }), { key: "Escape" });
    expect(sequence.GetOutlineLvl()).toBe(255);
    expect(parent.getByRole("button", { name: "Options…" })).toHaveFocus();
    fireEvent.click(parent.getByRole("button", { name: "Options…" }));
    child = within(screen.getByRole("dialog", { name: "Caption Options" }));
    fireEvent.change(child.getByRole("combobox", { name: "Up to level" }), {
      target: { value: "0" },
    });
    fireEvent.change(child.getByRole("textbox", { name: "Separator" }), {
      target: { value: "- discarded" },
    });
    fireEvent.click(child.getByRole("button", { name: "OK" }));
    expect(parent.getByRole("status")).toHaveTextContent("Table 1-1");
    fireEvent.click(parent.getByRole("button", { name: "Cancel" }));
    expect(sequence.GetOutlineLvl()).toBe(0);
    expect(sequence.GetDelimiter()).toBe("-");
    expect(doc.nodes.at(table.GetIndex() - 1)).toBe(heading);

    await caption(
      view,
      "Totals",
      /** Accepts a document character style before inserting. @param dialog - Parent controls. @returns Nothing. */
      (dialog) => {
        parent = dialog;
        fireEvent.change(parent.getByRole("textbox", { name: "Before caption" }), {
          target: { value: ": " },
        });
        fireEvent.click(parent.getByRole("button", { name: "Options…" }));
        child = within(screen.getByRole("dialog", { name: "Caption Options" }));
        expect(child.getByRole("combobox", { name: "Up to level" })).toHaveValue("0");
        expect(child.getByRole("textbox", { name: "Separator" })).toHaveValue("-");
        fireEvent.change(child.getByRole("combobox", { name: "Character style" }), {
          target: { value: "Caption marker" },
        });
        fireEvent.click(child.getByRole("button", { name: "OK" }));
      },
    );
    const label = doc.nodes.at(table.GetIndex() - 1).GetTextNode();
    assert(label);
    expect(displayedCaption(workspace.container, label)).toBe("Table 1-1: Totals");
    const hint = label.GetTextAttrAt(1, RES_TXTATR_CHARFMT);
    assert(hint instanceof SwTextCharFormat);
    expect(hint.GetAttr().GetCharFormat()).toBe(style);
    expect(hint.GetEnd()).toBe(label.GetText().indexOf("Totals"));
    expect(label.GetTextAttrAt(hint.GetEnd(), RES_TXTATR_CHARFMT)).toBeUndefined();
    fireEvent.click(screen.getByRole("button", { name: "Caption" }));
    parent = within(screen.getByRole("dialog", { name: "Insert Caption" }));
    fireEvent.click(parent.getByRole("button", { name: "Options…" }));
    child = within(screen.getByRole("dialog", { name: "Caption Options" }));
    fireEvent.change(child.getByRole("textbox", { name: "Separator" }), {
      target: { value: "" },
    });
    fireEvent.click(child.getByRole("button", { name: "OK" }));
    await act(
      /** Allows the asynchronous parent slot to release its command lock. @returns Completion. */
      async () => {
        fireEvent.click(parent.getByRole("button", { name: "Cancel" }));
      },
    );
    expect(sequence.GetDelimiter()).toBe("\0");
    expect(label.GetpSwpHints()?.GetSequenceFields()[0]?.GetAttr().GetField().Expand()).toBe(
      "1\u00001",
    );
    session.docShell.ResetModified();
    fireEvent.click(screen.getByRole("button", { name: "Caption" }));
    parent = within(screen.getByRole("dialog", { name: "Insert Caption" }));
    fireEvent.change(parent.getByRole("combobox", { name: "Category" }), {
      target: { value: "CustomSequence" },
    });
    fireEvent.click(parent.getByRole("button", { name: "Options…" }));
    child = within(screen.getByRole("dialog", { name: "Caption Options" }));
    expect(child.getByRole("combobox", { name: "Up to level" })).toHaveValue("-1");
    expect(child.getByRole("textbox", { name: "Separator" })).toHaveValue(": ");
    fireEvent.click(child.getByRole("button", { name: "OK" }));
    fireEvent.click(parent.getByRole("button", { name: "Cancel" }));
    expect(
      doc.getIDocumentFieldsAccess().FindSetExpFieldType("CustomSequence")?.GetDelimiter(),
    ).toBe(":");
    expect(session.docShell.IsModified()).toBe(true);
    expect(doc.nodes.at(table.GetIndex() - 1)).toBe(label);
  } finally {
    workspace.unmount();
    session.Close();
  }
});

it.each([
  [RndStdIds.FLY_AT_PARA, "after"],
  [RndStdIds.FLY_AS_CHAR, "before"],
] as const)(
  "retains the selected image through caption insertion, undo, and redo for anchor %s",
  /** Ports tdf116474 for native floating and inline graphic anchors. @param anchorId - Original attachment type. @param position - Caption placement. @returns Completion. */
  async (anchorId, position) => {
    const session = createWriterDocumentSession();
    const { view } = session;
    const shell = view.GetWrtShell();
    const doc = shell.GetDoc();
    const text = doc.paragraphs[0];
    assert(text);
    const point = new SwPosition(text);
    const range = new SwPaM(point);
    const anchor = new SwFormatAnchor(anchorId);
    const items = new SfxItemSet(doc.GetAttrPool(), aFrameFormatSetRange);
    anchor.SetAnchor(point);
    items.Put(anchor);
    items.Put(new SvxShadowItem(RES_SHADOW, null, 120, SvxShadowLocation.BottomRight), true);
    const payload = decodeBase64(
      "iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mP8/x8AAwMCAO+aorgAAAAASUVORK5CYII=",
    );
    const source = new Graphic(payload, "image/png", new Size(1200, 800));
    const graphic = doc.GetDocumentContentOperationsManager().InsertGraphic(range, source, items);
    point.Dispose();
    range.Dispose();
    anchor.Dispose();
    items.Dispose();
    const originalMarker = text.GetpSwpHints()?.GetTextAttrForCharAt(0)?.GetAttr();
    const workspace = render(<WriterWorkbench isActive view={view} />);
    try {
      const image = workspace.container.querySelector(
        "[data-writer-graphic-fly], [data-writer-inline-graphic]",
      );
      assert(image);
      fireEvent.click(image);
      expect(shell.GetSelectedFlyFrame()).toBe(graphic);
      fireEvent.contextMenu(image);
      const popup = within(screen.getByRole("menu", { name: "Writer context menu" }));
      fireEvent.click(popup.getByRole("menuitem", { name: "Insert Caption…" }));
      await caption(
        view,
        "Caption",
        /** Confirms the ports use the native Figure default. @param dialog - Caption controls. @returns Nothing. */
        (dialog) => {
          expect(dialog.getByRole("combobox", { name: "Category" })).toHaveValue("Figure");
          const placement = dialog.getByRole("combobox", { name: "Position" });
          expect(placement).toHaveValue("after");
          fireEvent.change(placement, { target: { value: position } });
          fireEvent.click(dialog.getByRole("button", { name: "Options…" }));
          let options = within(screen.getByRole("dialog", { name: "Caption Options" }));
          expect(options.getByRole("combobox", { name: "Up to level" })).toHaveDisplayValue(
            "[None]",
          );
          expect(options.getByRole("textbox", { name: "Separator" })).toHaveValue(".");
          fireEvent.change(options.getByRole("combobox", { name: "Up to level" }), {
            target: { value: "0" },
          });
          fireEvent.change(options.getByRole("textbox", { name: "Separator" }), {
            target: { value: "x" },
          });
          const copyShadow = options.getByRole("checkbox", {
            name: "Use border and shadow of selected object",
          });
          expect(copyShadow).toBeChecked();
          if (position === "before") fireEvent.click(copyShadow);
          fireEvent.click(options.getByRole("button", { name: "OK" }));
          fireEvent.click(dialog.getByRole("button", { name: "Options…" }));
          options = within(screen.getByRole("dialog", { name: "Caption Options" }));
          expect(options.getByRole("combobox", { name: "Up to level" })).toHaveDisplayValue("1");
          expect(options.getByRole("textbox", { name: "Separator" })).toHaveValue("x");
          fireEvent.click(options.getByRole("button", { name: "Cancel" }));
          fireEvent.change(dialog.getByRole("textbox", { name: "Before caption" }), {
            target: { value: ": " },
          });
        },
        true,
      );
      expect(doc.GetSpzFrameFormats().GetFormatCount()).toBe(2);
      const wrapper = shell.GetSelectedFlyFrame();
      assert(wrapper && wrapper !== graphic);
      expect(wrapper.GetAnchor().GetAnchorId()).toBe(anchorId);
      expect(wrapper.GetAnchor().GetAnchorNode()).toBe(text);
      expect((wrapper.GetAttrSet().Get(RES_SHADOW) as SvxShadowItem).GetLocation()).toBe(
        position === "after" ? SvxShadowLocation.BottomRight : SvxShadowLocation.NONE,
      );
      expect((graphic.GetAttrSet().Get(RES_SHADOW) as SvxShadowItem).GetLocation()).toBe(
        position === "after" ? SvxShadowLocation.NONE : SvxShadowLocation.BottomRight,
      );
      const label = graphic.GetAnchor().GetAnchorNode()?.GetTextNode();
      assert(label);
      expect(label.GetFlyFormat()).toBe(wrapper);
      expect(displayedCaption(workspace.container, label)).toBe("Figure 1: Caption");
      const captionElement = workspace.container.querySelector(
        `[data-writer-node-index="${label.GetIndex()}"]`,
      );
      const nestedImage = workspace.container.querySelector("[data-writer-graphic-fly]");
      assert(captionElement && nestedImage);
      expect(captionElement.compareDocumentPosition(nestedImage)).toBe(
        position === "before" ? Node.DOCUMENT_POSITION_FOLLOWING : Node.DOCUMENT_POSITION_PRECEDING,
      );
      expect(originalMarker?.GetFrameFormat()).toBe(
        anchorId === RndStdIds.FLY_AS_CHAR ? wrapper : undefined,
      );
      expect(doc.GetSpzFrameFormats().GetFormatCount()).toBe(2);
      act(
        /** Undoes the caption and confirms that the original graphic and its anchor survive. @returns Nothing. */
        () => {
          expect(shell.Undo()).toBe(true);
          expect(shell.GetSelectedFlyFrame()).toBe(graphic);
          expect(graphic.GetAnchor().GetAnchorNode()).toBe(text);
          expect(graphic.GetAnchor().GetAnchorId()).toBe(anchorId);
          expect((graphic.GetAttrSet().Get(RES_SHADOW) as SvxShadowItem).GetLocation()).toBe(
            SvxShadowLocation.BottomRight,
          );
          expect(originalMarker?.GetFrameFormat()).toBe(
            anchorId === RndStdIds.FLY_AS_CHAR ? graphic : undefined,
          );
          expect(doc.GetSpzFrameFormats().GetFormatCount()).toBe(1);
          expect(shell.Redo()).toBe(true);
        },
      );
      expect(shell.GetSelectedFlyFrame()).toBe(wrapper);
      expect(graphic.GetAnchor().GetAnchorNode()).toBe(label);
      expect(displayedCaption(workspace.container, label)).toBe("Figure 1: Caption");
      expect(doc.GetSpzFrameFormats().GetFormatCount()).toBe(2);
      expect(
        workspace.container.querySelector(
          "[data-writer-graphic-fly], [data-writer-inline-graphic]",
        ),
      ).toBeTruthy();
      const metadata = { title: "Figure caption" };
      const { document: reopened } = await readOdtDocument(
        await writeOdtDocument(doc, metadata),
        metadata,
      );
      try {
        const formats = reopened.GetSpzFrameFormats();
        expect(formats.GetFormatCount()).toBe(2);
        const savedImage = formats.FindFormatByName(graphic.GetName());
        const savedWrapper = formats.FindFormatByName(wrapper.GetName());
        assert(savedImage && savedWrapper);
        const savedLabel = savedImage.GetAnchor().GetAnchorNode()?.GetTextNode();
        expect(savedLabel?.GetFlyFormat()).toBe(savedWrapper);
        expect(
          savedLabel?.GetpSwpHints()?.GetSequenceFields()[0]?.GetAttr().GetField().Expand(),
        ).toBe("1");
      } finally {
        reopened.Dispose();
      }
    } finally {
      workspace.unmount();
      session.Close();
    }
  },
);

it("replaces split floating-table layout as part of one undoable leading caption", /** Checks the native shell's split item and original cell cursor. @returns Completion. */ async () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const nodes = doc.GetNodes();
  const table = nodes.MakeTableNode("Floating", { width: 3600, align: "left" });
  table.AddColumnWidth(3600);
  const cell = nodes.AppendTableRow(table, 1, {}).GetTabBoxes()[0]?.GetParagraphs()[0];
  assert(cell);
  cell.SetText("Original cell");
  shell.FocusNode(cell);
  shell.SelTable();
  const dialogs = view.GetDialogController();
  try {
    const started = view.Execute(WRITER_COMMAND_IDS.insertFrame);
    const pending = dialogs.GetSnapshot();
    assert(started.status === "executed" && pending?.request.kind === "frame-properties");
    const input = pending.request.input;
    const frameItems = input.attributes.Clone(false);
    FillFramePageItemSet(input, { ...ResetFramePage(input), flySplit: true }, frameItems);
    dialogs.Complete(pending.id, { attributes: frameItems, anchor: input.anchor });
    await expect(started.value).resolves.toBe(true);

    const frame = shell.GetSelectedFlyFrame();
    assert(frame);
    const tableNode = table.GetTableNode();
    expect(GetFlySingleTable(frame)).toBe(tableNode);
    expect(
      CollectSplitFlyTables(doc).map(
        /** Reads the native table owner. @param fly - Split fly registration. @returns Table node. */
        (fly) => fly.table,
      ),
    ).toEqual([tableNode]);
    shell.UnselectFrame();
    shell.FocusNode(cell);
    const history = doc.GetUndoManager().GetUndoActionCount();
    const workspace = render(<WriterWorkbench isActive view={view} />);
    try {
      await caption(
        view,
        "Wrapped Table",
        /** Chooses a clean caption separator for this fixture. @param dialog - Caption controls. @returns Nothing. */
        (dialog) => {
          fireEvent.change(dialog.getByRole("textbox", { name: "Before caption" }), {
            target: { value: ": " },
          });
        },
      );
      const label = nodes.at(tableNode.GetIndex() - 1).GetTextNode();
      assert(label);
      expect(label.GetFlyFormat()).toBe(frame);
      expect(displayedCaption(workspace.container, label)).toBe("Table 1: Wrapped Table");
      expect(frame.GetFlySplit().GetValue()).toBe(false);
      expect(CollectSplitFlyTables(doc)).toHaveLength(0);
      expect(doc.GetUndoManager().GetUndoActionCount()).toBe(history + 1);
      act(
        /** Restores the split policy, original table and its cell cursor together. @returns Nothing. */
        () => {
          expect(shell.Undo()).toBe(true);
          expect(frame.GetFlySplit().GetValue()).toBe(true);
          expect(GetFlySingleTable(frame)).toBe(tableNode);
          expect(shell.GetCursor().GetPoint().GetNode()).toBe(cell);
          expect(shell.Redo()).toBe(true);
        },
      );
      expect(frame.GetFlySplit().GetValue()).toBe(false);
      expect(nodes.at(tableNode.GetIndex() - 1)).toBe(label);
      expect(shell.GetCursor().GetPoint().GetNode()).toBe(cell);
    } finally {
      workspace.unmount();
    }
  } finally {
    session.Close();
  }
});
