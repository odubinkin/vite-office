/** @fileoverview Tests the original Writer Formula toolbar over native document and table owners. */
import { act, fireEvent, render, screen, within } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { RES_BOXATR_FORMULA } from "../../inc/hintids";
import { getWriterSlotId } from "../../sdi/swriter";
import { SwTableBoxFormula } from "../../source/core/attr/cellatr";
import { SwPosition } from "../../source/core/crsr/pam";
import { SwGetExpField } from "../../source/core/fields/expfld";
import { WRITER_COMMAND_IDS as Commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

/** Creates a Writer table with original formula operands and cursor target. @param targetText - Original cell text. @returns Mounted session. */
function mountTable(targetText = "old") {
  const session = createWriterDocumentSession();
  const { view } = session,
    shell = view.GetWrtShell(),
    doc = shell.GetDoc();
  const table = doc.nodes.MakeTableNode("Numbers", { width: 7200 }, doc.paragraphs[0]);
  for (let i = 0; i < 3; i++) table.AddColumnWidth(2400);
  const boxes = doc.nodes.AppendTableRow(table, 3).GetTabBoxes();
  const a = boxes[0]?.GetParagraphs()[0],
    b = boxes[1]?.GetParagraphs()[0],
    c = boxes[2]?.GetParagraphs()[0];
  assert(a && b && c && boxes[2]);
  a.SetText("2");
  b.SetText("4");
  c.SetText(targetText);
  shell.FocusNode(c);
  const mounted = render(<WriterWorkbench isActive view={view} />);
  return { session, view, shell, doc, a, b, c, box: boxes[2], mounted };
}

/** Opens the actual generated Writer command. @param view - Active view. @returns Formula text input. */
function openFormula(view: ReturnType<typeof createWriterDocumentSession>["view"]): HTMLElement {
  act(
    /** Dispatches the original InsertFormula slot. @returns Nothing. */ () => {
      expect(view.Execute(Commands.insertFormula).status).toBe("executed");
    },
  );
  return screen.getByRole("textbox", { name: "Formula Text" });
}

it("uses the native cell selection, function menu and typed apply to calculate into the original target", /** Exercises toolbar interaction, range replacement and cell formula history. @returns Nothing. */ () => {
  const { session, view, shell, a, b, c, box, mounted } = mountTable();
  try {
    const entry = openFormula(view);
    expect(entry).toHaveValue("=");
    expect(entry).toHaveFocus();
    const toolbar = within(screen.getByRole("toolbar", { name: "Formula Tool Bar" }));
    expect(toolbar.getByRole("textbox", { name: "Formula Type" })).toHaveValue("C1");
    fireEvent.click(toolbar.getByLabelText("Functions"));
    fireEvent.click(toolbar.getByRole("menuitem", { name: "Sum" }));
    expect(entry).toHaveValue("=sum ");
    const start = new SwPosition(a, 0),
      end = new SwPosition(b, b.Len());
    try {
      act(
        /** Selects original operands through the actual cursor. @returns Nothing. */ () =>
          shell.UpdateCursor(end, start),
      );
    } finally {
      start.Dispose();
      end.Dispose();
    }
    expect(entry).toHaveValue("=sum <A1:B1>");
    const target = mounted.container.querySelector(
      `[data-writer-editing-host] [data-writer-table-box="${box.GetStartNode().GetIndex()}"]`,
    );
    assert(target);
    expect(target.querySelector("[data-writer-formula-preview]")).toHaveTextContent("=sum <A1:B1>");
    expect(c.GetText()).toBe("old");
    fireEvent.keyDown(entry, { key: "F2" });
    expect(screen.queryByRole("toolbar", { name: "Formula Tool Bar" })).toBeNull();
    expect(c.GetText()).toBe("6");
    expect(a.GetText()).toBe("2");
    expect(b.GetText()).toBe("4");
    const formula = box.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false);
    assert(formula instanceof SwTableBoxFormula);
    expect(formula.GetFormula()).toBe("sum <A1:B1>");
    expect(openFormula(view)).toHaveValue("=sum <A1:B1>");
    fireEvent.keyDown(screen.getByRole("textbox", { name: "Formula Text" }), { key: "Escape" });
    act(
      /** Restores the original cell text and items. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(c.GetText()).toBe("old");
    act(
      /** Replays the direct formula result. @returns Nothing. */ () => {
        expect(shell.Redo()).toBe(true);
      },
    );
    expect(c.GetText()).toBe("6");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("preserves the native cell text and history while cancelling an unapplied edit", /** Verifies opening and cancellation retain the existing cell. @returns Nothing. */ () => {
  const { session, view, doc, c, box, mounted } = mountTable();
  try {
    act(
      /** Makes both native rulers visible for the input lifecycle. @returns Nothing. */ () => {
        if (!view.IsHorizontalRulerVisible()) view.ToggleHorizontalRuler();
        if (!view.IsVerticalRulerVisible()) view.ToggleVerticalRuler();
      },
    );
    const entry = openFormula(view);
    const dispatcher = view.GetViewFrame().GetDispatcher();
    expect(dispatcher.IsLocked()).toBe(true);
    expect(view.QueryState(Commands.insertFormula).enabled).toBe(false);
    expect(view.Execute(Commands.bold).status).toBe("disabled");
    expect(view.GetHRuler().IsActive()).toBe(false);
    expect(view.GetVRuler().IsActive()).toBe(false);
    expect(screen.getByRole("toolbar", { name: "Writer horizontal ruler" })).toHaveAttribute(
      "inert",
    );
    expect(screen.getByRole("toolbar", { name: "Writer vertical ruler" })).toHaveAttribute("inert");
    const root = mounted.container.querySelector("[data-writer-editing-host]");
    assert(root);
    const target = root.querySelector(`[data-writer-table-box="${box.GetStartNode().GetIndex()}"]`);
    assert(target);
    expect(target.querySelector("[data-writer-formula-preview]")).toHaveTextContent(/^\s*$/u);
    expect(entry).toHaveValue("=");
    fireEvent.change(entry, { target: { value: "=2+2" } });
    expect(target.querySelector("[data-writer-formula-preview]")).toHaveTextContent("=2+2");
    expect(c.GetText()).toBe("old");
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
    const input = new InputEvent("beforeinput", {
      bubbles: true,
      cancelable: true,
      inputType: "insertText",
      data: "ignored",
    });
    fireEvent(root, input);
    expect(input.defaultPrevented).toBe(true);
    fireEvent.click(
      within(screen.getByRole("toolbar", { name: "Formula Tool Bar" })).getByRole("button", {
        name: "Cancel",
      }),
    );
    expect(screen.queryByRole("toolbar", { name: "Formula Tool Bar" })).toBeNull();
    expect(c.GetText()).toBe("old");
    expect(target.querySelector("[data-writer-formula-preview]")).toBeNull();
    expect(target).toHaveTextContent("old");
    expect(dispatcher.IsLocked()).toBe(false);
    expect(view.GetHRuler().IsActive()).toBe(true);
    expect(view.GetVRuler().IsActive()).toBe(true);
    expect(screen.getByRole("toolbar", { name: "Writer horizontal ruler" })).not.toHaveAttribute(
      "inert",
    );
    expect(screen.getByRole("toolbar", { name: "Writer vertical ruler" })).not.toHaveAttribute(
      "inert",
    );
    expect(doc.GetUndoManager().GetUndoActionCount()).toBe(0);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("inserts an evaluated body field through the original typed formula slot", /** Exercises the native text-formula path and reopens its existing formula. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session,
    shell = view.GetWrtShell(),
    doc = shell.GetDoc();
  const mounted = render(<WriterWorkbench isActive view={view} />);
  try {
    const entry = openFormula(view);
    expect(screen.getByRole("textbox", { name: "Formula Type" })).toHaveValue("Text formula");
    fireEvent.change(entry, { target: { value: "=2*4" } });
    fireEvent.submit(screen.getByRole("toolbar", { name: "Formula Tool Bar" }));
    const paragraph = doc.paragraphs[0];
    assert(paragraph);
    const field = paragraph.GetpSwpHints()?.GetOrdinaryFields()[0]?.GetAttr().GetField();
    assert(field instanceof SwGetExpField);
    expect(field.GetExpStr()).toBe("8");
    const point = new SwPosition(paragraph, 0);
    try {
      act(
        /** Returns the cursor to the original field. @returns Nothing. */ () =>
          shell.SetCursor(point),
      );
    } finally {
      point.Dispose();
    }
    const edited = openFormula(view);
    expect(edited).toHaveValue("=2*4");
    expect(
      view.Execute(Commands.insertFormula, [
        new SfxStringItem(getWriterSlotId(Commands.insertFormula), "9-2"),
      ]).status,
    ).toBe("disabled");
    fireEvent.change(edited, { target: { value: "=9-2" } });
    fireEvent.submit(screen.getByRole("toolbar", { name: "Formula Tool Bar" }));
    const changed = paragraph.GetpSwpHints()?.GetOrdinaryFields()[0]?.GetAttr().GetField();
    assert(changed instanceof SwGetExpField);
    expect(changed.GetExpStr()).toBe("7");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("retains the native format-undo behavior of initially empty formula cells", /** Exercises the source undo branch that restores only saved nonempty text. @returns Nothing. */ () => {
  const { session, view, shell, c, box, mounted } = mountTable("");
  try {
    act(
      /** Inserts a formula directly without a matching text deletion action. @returns Nothing. */ () => {
        view.Execute(Commands.insertFormula, [
          new SfxStringItem(getWriterSlotId(Commands.insertFormula), "2+2"),
        ]);
      },
    );
    expect(c.GetText()).toBe("4");
    act(
      /** Removes the formula item with the original format undo. @returns Nothing. */ () => {
        expect(shell.Undo()).toBe(true);
      },
    );
    expect(
      box.GetFrameFormat().GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false),
    ).toBeUndefined();
    expect(c.GetText()).toBe("4");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("preserves the original tangent menu token and resulting calculation error", /** Keeps the native tag versus tan discrepancy. @returns Nothing. */ () => {
  const { session, view, c, mounted } = mountTable();
  try {
    const entry = openFormula(view);
    const toolbar = within(screen.getByRole("toolbar", { name: "Formula Tool Bar" }));
    const top = toolbar.getByLabelText("Functions");
    fireEvent.click(top);
    fireEvent.mouseDown(toolbar.getByRole("menuitem", { name: "Functions" }));
    fireEvent.click(toolbar.getByRole("menuitem", { name: "Tangent" }));
    expect(entry).toHaveValue("=tag ");
    fireEvent.change(entry, { target: { value: "=tag 0" } });
    fireEvent.submit(screen.getByRole("toolbar", { name: "Formula Tool Bar" }));
    expect(c.GetText()).toBe("** Expression is faulty **");
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("releases the preview and command lock when the document is replaced", /** Exercises model replacement while the original target is borrowed. @returns Nothing. */ () => {
  const { session, view, mounted } = mountTable();
  try {
    const entry = openFormula(view);
    fireEvent.change(entry, { target: { value: "=12" } });
    act(
      /** Replaces the document through its native document shell. @returns Nothing. */ () => {
        view.NewDocument();
      },
    );
    expect(screen.queryByRole("toolbar", { name: "Formula Tool Bar" })).toBeNull();
    expect(mounted.container.querySelector("[data-writer-formula-preview]")).toBeNull();
    expect(view.QueryState(Commands.insertFormula).enabled).toBe(true);
    expect(view.GetViewFrame().GetDispatcher().IsLocked()).toBe(false);
  } finally {
    mounted.unmount();
    session.Close();
  }
});
