/** @fileoverview Native External Data insertion from a detached file, named ranges and history. */
import { readFile } from "node:fs/promises";
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, expect, it } from "vitest";
import {
  DocumentArchive,
  DocumentArchiveWriter,
} from "../../../package/source/zippackage/document-archive";
import { LANGUAGE_ENGLISH_US } from "../../../i18nlangtag/inc/lang";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { SvNumFormatType } from "../../../svl/inc/zforlist";
import type { ScDocument } from "../../inc/document";
import { ScAddress, ScRange } from "../../inc/address";
import { ScDocShell } from "../../source/ui/docshell/docsh";
import { ScRangeData } from "../../source/core/tool/rangenam";
import { GetLinkNames } from "../../source/ui/navipi/content";
import { readOdsDocument, writeOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { decodeCalcDocument, encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { cellPresentation } from "../editor/cell-input";
import { CalcWorkbench } from "./calc-workbench";

let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Releases the mounted destination workbook. @returns Nothing. */
  () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Mounts the actual browser Calc frame and controller. @returns Session. */
function fixture() {
  active = createCalcSession();
  render(<CalcWorkbench {...active} />);
  return active;
}

/** Opens the worksheet command from the source Sheet menu. @returns External Data dialog. */
async function open() {
  fireEvent.click(screen.getByRole("menuitem", { name: "Sheet" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /^External Links/ }));
  return within(await screen.findByRole("dialog", { name: "External Data" }));
}

/** Delivers a file through the actual Browse input. @param dialog - Source dialog. @param file - Selected external source. @returns Nothing. */
function browse(dialog: ReturnType<typeof within>, file: File): void {
  fireEvent.change(dialog.getByLabelText("External data source file"), {
    target: { files: [file] },
  });
}

/** Creates a custom format on the given cell. @param doc - Workbook owning the format. @param position - Worksheet cell. @param code - Format code. @returns Assigned formatter key. */
function setFormat(doc: ScDocument, position: ScAddress, code: string): number {
  const value = unicode(code);
  const key: [number] = [0];
  const check: [number] = [0];
  try {
    expect(
      doc.GetFormatTable().PutEntry(value, check, [SvNumFormatType.ALL], key, LANGUAGE_ENGLISH_US),
    ).toBe(true);
    expect(check[0]).toBe(0);
    doc.SetNumberFormat(position, key[0]);
    return key[0];
  } finally {
    value.dispose();
  }
}

/** Writes an independent local source workbook with nonalphabetical named ranges. @returns ODS browser file. */
async function namedSource(): Promise<File> {
  const shell = new ScDocShell();
  try {
    const doc = shell.GetDocument();
    doc.SetValue(new ScAddress(1, 1, 0), 42);
    setFormat(doc, new ScAddress(1, 1, 0), '0.0" source"');
    doc.SetValue(new ScAddress(1, 2, 0), 43);
    doc.SetValue(new ScAddress(0, 3, 0), 10);
    const names = doc.GetRangeName();
    assert(names);
    for (const [name, range] of [
      ["Zebra", "$Sheet1.$B$2:$B$3"],
      ["Amber", "$Sheet1.$A$4"],
    ]) {
      const data = new ScRangeData(doc, name as string, new ScAddress());
      data.CompileRangeData(range as string, doc.GetGrammar());
      expect(names.insert(data)).toBe(true);
    }
    const archive = await DocumentArchive.open(await writeOdsDocument(doc));
    const writer = new DocumentArchiveWriter();
    const encoder = new TextEncoder();
    for (const entry of archive.getEntryNames()) {
      let value = await archive.readTextEntry(entry);
      if (entry === "content.xml") {
        const amber = value.match(/<table:named-range table:name="Amber"[^>]*\/>/u)?.[0];
        const zebra = value.match(/<table:named-range table:name="Zebra"[^>]*\/>/u)?.[0];
        assert(amber && zebra);
        value = value.replace(amber, "").replace(zebra, zebra + amber);
      }
      writer.putNextEntry(entry, encoder.encode(value));
    }
    return new File([new Uint8Array(await writer.finish())], "Named source.ods");
  } finally {
    shell.Close();
  }
}

it("inserts a local CSV source from the Sheet menu and separates registration and update history", /** Uses the native CSV_all source and preserves the worksheet active document. @returns Completion. */ async () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  const dispatcher = frame.GetDispatcher();
  expect(dispatcher.QueryDispatch(".uno:InsertExternalDataSource")?.slot.slotId).toBe(26085);
  act(
    /** Selects B2 with an existing cell and keeps a neighboring cell outside the import. @returns Nothing. */
    () => {
      doc.SetValue(new ScAddress(1, 1, 0), 77);
      doc.SetValue(new ScAddress(3, 1, 0), 99);
      controller.Select(1, 1);
    },
  );
  const dialog = await open();
  expect(dialog.getByRole("button", { name: "OK" })).toBeDisabled();
  browse(dialog, new File(["Name,Amount\nApple,12\nPear,13\n"], "data.csv"));
  expect((await dialog.findByRole<HTMLOptionElement>("option", { name: "CSV_all" })).selected).toBe(
    true,
  );
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(screen.queryByRole("dialog", { name: "External Data" })).toBeNull();
  expect(controller.shell.GetDocument()).toBe(doc);
  const link = GetLinkNames(doc)[0];
  expect(link?.GetFile()).toBe("data.csv");
  expect(link?.GetSource()).toBe("CSV_all");
  expect(link?.GetDestArea().GetVars()).toEqual([1, 1, 0, 2, 3, 0]);
  expect(cellPresentation(doc, new ScAddress(1, 2, 0)).text).toBe("Apple");
  expect(doc.GetValue(new ScAddress(2, 3, 0))).toBe(13);
  expect(doc.GetValue(new ScAddress(3, 1, 0))).toBe(99);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(2);
  act(
    /** Reverses only the content update. @returns Nothing. */
    () => {
      dispatcher.Execute(".uno:Undo");
    },
  );
  expect(doc.GetValue(new ScAddress(1, 1, 0))).toBe(77);
  expect(GetLinkNames(doc)[0]?.GetDestArea().GetVars()).toEqual([1, 1, 0, 1, 1, 0]);
  act(
    /** Undoes registration, then replays registration and data. @returns Nothing. */
    () => {
      dispatcher.Execute(".uno:Undo");
      expect(GetLinkNames(doc)).toHaveLength(0);
      dispatcher.Execute(".uno:Redo");
      dispatcher.Execute(".uno:Redo");
    },
  );
  expect(GetLinkNames(doc)[0]?.GetDestArea().GetVars()).toEqual([1, 1, 0, 2, 3, 0]);
  expect(doc.GetValue(new ScAddress(2, 3, 0))).toBe(13);
});

it("loads ODS named ranges in native order and leaves a blank row between selected sources", /** Checks detached file input, multi-range copy and persisted registration. @returns Completion. */ async () => {
  const { controller } = fixture();
  const doc = controller.shell.GetDocument();
  const destinationFormat = new ScAddress(2, 0, 0);
  doc.SetValue(destinationFormat, 42);
  setFormat(doc, destinationFormat, '0.0" own"');
  const dialog = await open();
  browse(dialog, await namedSource());
  const first = await dialog.findByRole<HTMLOptionElement>("option", { name: "Zebra" });
  const second = dialog.getByRole<HTMLOptionElement>("option", { name: "Amber" });
  expect(first.index).toBe(0);
  expect(second.index).toBe(1);
  second.selected = true;
  fireEvent.change(dialog.getByRole("listbox", { name: "Available Tables/Ranges" }));
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  const values = [0, 1, 2, 3].map(
    /** Reads the first imported column. @param row - Native worksheet row. @returns Visible cell text. */
    (row) => cellPresentation(doc, new ScAddress(0, row, 0)).text,
  );
  expect(values).toEqual(["42.0 source", "43", "", "10"]);
  expect(cellPresentation(doc, destinationFormat).text).toBe("42.0 own");
  expect(doc.GetPattern(new ScAddress())?.GetNumberFormatKey()).not.toBe(
    doc.GetPattern(destinationFormat)?.GetNumberFormatKey(),
  );
  expect(GetLinkNames(doc)[0]?.GetSource()).toBe("Zebra;Amber");
  const reopened = await readOdsDocument(await writeOdsDocument(doc));
  try {
    expect(
      GetLinkNames(reopened)[0]
        ?.GetDestArea()
        .equals(new ScRange(0, 0, 0, 0, 3, 0)),
    ).toBe(true);
    expect(reopened.GetValue(new ScAddress(0, 3, 0))).toBe(10);
  } finally {
    reopened.Dispose();
  }
});

it("leaves the destination unchanged when the source is unsupported or the dialog is cancelled", /** Checks error recovery and discarded detached source selection. @returns Completion. */ async () => {
  const { controller } = fixture();
  const dialog = await open();
  browse(dialog, new File(["data"], "unsupported.txt"));
  expect(await dialog.findByRole("alert")).toHaveTextContent(
    "Choose an ODS, XLSX, or CSV source file.",
  );
  browse(dialog, new File(["1,2\n"], "supported.csv"));
  expect(await dialog.findByRole("option", { name: "CSV_all" })).toBeInTheDocument();
  fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
  expect(screen.queryByRole("dialog", { name: "External Data" })).toBeNull();
  expect(GetLinkNames(controller.shell.GetDocument())).toEqual([]);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(0);
});

it("ports tdf114995 CSV_all discovery and multiline data", /** Loads the pinned CSV fixture and matches the upstream displayed cell strings. @returns Completion. */ async () => {
  const { controller } = fixture();
  const bytes = await readFile("../../vendor/libreoffice-reference/sc/qa/uitest/data/tdf60468.csv");
  const dialog = await open();
  browse(dialog, new File([new Uint8Array(bytes)], "tdf60468.csv"));
  await dialog.findByRole("option", { name: "CSV_all" });
  expect(dialog.getAllByRole("option")).toHaveLength(1);
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  const doc = controller.shell.GetDocument();
  const values = [
    ["head1", "head2", "head3"],
    ["value1.1\nvalue1.2", "value2.1\n\tvalue2.2\nvalue2.3", "value3"],
  ];
  for (const [row, cells] of values.entries())
    for (const [col, value] of cells.entries())
      expect(cellPresentation(doc, new ScAddress(col, row, 0)).text).toBe(value);
});

it("inserts an XLSX global range into a matching marked block and round-trips it through Worker state", /** Verifies source scoping and the same-geometry marked insertion path. @returns Completion. */ async () => {
  const { controller } = fixture();
  const bytes = await readFile(
    "../../vendor/libreoffice-reference/sc/qa/unit/data/xlsx/named-ranges-global.xlsx",
  );
  const destination = new ScRange(2, 3, 0, 2, 6, 0);
  const doc = controller.shell.GetDocument();
  controller.viewData.GetMarkData().SetMarkArea(destination);
  const dialog = await open();
  browse(dialog, new File([new Uint8Array(bytes)], "named-ranges-global.xlsx"));
  await dialog.findByRole("option", { name: "Global3" });
  expect(dialog.queryByRole("option", { name: "Local1" })).toBeNull();
  fireEvent.change(dialog.getByRole("listbox"), { target: { value: "2" } });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(screen.queryByRole("dialog", { name: "External Data" })).toBeNull();
  expect(doc.GetValue(destination.aEnd)).toBe(4);
  const detached = decodeCalcDocument(structuredClone(encodeCalcDocument(doc)));
  try {
    expect(detached.GetValue(destination.aEnd)).toBe(4);
    expect(GetLinkNames(detached)[0]?.GetSource()).toBe("Global3");
    expect(GetLinkNames(detached)[0]?.GetDestArea().equals(destination)).toBe(true);
  } finally {
    detached.Dispose();
  }
});

it("keeps the empty registration when a merge prevents the initial imported block from fitting", /** Exercises native fit admission before applying any external cells. @returns Completion. */ async () => {
  const { controller, frame } = fixture();
  const doc = controller.shell.GetDocument();
  doc.DoMerge(1, 1, 2, 1, 0);
  doc.SetValue(new ScAddress(), 17);
  const dialog = await open();
  browse(dialog, new File(["1,2\n3,4\n"], "blocked.csv"));
  await dialog.findByRole("option", { name: "CSV_all" });
  fireEvent.click(dialog.getByRole("button", { name: "OK" }));
  expect(screen.queryByRole("dialog", { name: "External Data" })).toBeNull();
  expect(GetLinkNames(doc)[0]?.GetDestArea().equals(new ScRange())).toBe(true);
  expect(doc.GetValue(new ScAddress())).toBe(17);
  expect(doc.IsMerged(new ScAddress(1, 1, 0))).toBe(true);
  expect(controller.shell.GetUndoManager().GetUndoActionCount()).toBe(1);
  act(
    /** Undoes the native empty registration. @returns Nothing. */
    () => frame.GetDispatcher().Execute(".uno:Undo"),
  );
  expect(GetLinkNames(doc)).toHaveLength(0);
});
