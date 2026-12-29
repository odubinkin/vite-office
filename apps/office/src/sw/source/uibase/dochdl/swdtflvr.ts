/**
 * @fileoverview Prepares a bounded Writer transfer document from SwPaM, mirroring
 * LibreOffice `sw/source/uibase/dochdl/swdtflvr.cxx` ownership.
 */
import type { SwTableSelectionAxis } from "../../core/crsr/swcrsr";
import { RTL_TEXTENCODING_UTF8 } from "../../../../sal/inc/rtl/textenc";
import { SvParserState } from "../../../../svtools/inc/svparser";
import { SvStream } from "../../../../tools/source/stream/stream";
import { SwStartNodeType } from "../../../inc/ndtyp";
import {
  captureClipboardTable,
  pasteClipboardTable,
  releaseClipboardTable,
  type ClipboardTable,
} from "./table-transfer";
import { DeleteTableSelection } from "../../core/frmedt/fetab-delete";
import { SwTable } from "../../core/table/swtable";
import { SwUndoCpyDoc } from "../../core/undo/untblk";
import { SwHTMLParser } from "../../filter/html/swhtml";
import { getWriterNumFormatBullet } from "../../core/doc/number";

import { SwASCWriter } from "../../filter/ascii/wrtasc";
import { serializeWriterClipboardHtml } from "../../filter/html/htmlnumwriter";
import type { WriterTransferParagraph } from "../../filter/basflt/writer-transfer";
import { SwPaM, SwPosition, type WriterTextRange } from "../../core/crsr/pam";
import { SwTableNode, type SwNode, type SwStartNode } from "../../core/docnode/node";
import { WriteHTMLTable } from "../../filter/html/htmltabw";
import type {
  SwTextFragment,
  SwTextNode,
  SwTextNode as WriterParagraph,
} from "../../core/txtnode/ndtxt";
import { projectWriterTextRuns } from "../../core/txtnode/ndtxt";
import {
  createWriterTextFragment,
  getWriterTextFromRuns,
  splitWriterTextRuns,
  type WriterTextRun,
} from "../../filter/basflt/writer-transfer";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { createWriterListItemSet } from "../../core/doc/list";
import { SwUndoInsNum } from "../../core/undo/unnum";

/** Describes the two clipboard representations emitted for a visible Writer selection. */
export interface WriterClipboardSelection {
  readonly html: string;
  readonly plainText: string;
}

/** Writer-owned text and list transfer awaiting insertion in a target document pool. */
export interface WriterTransferDocument {
  readonly source?: "html" | "plain-text";
  readonly structuralHtml?: string;
  readonly isBlock: boolean;
  readonly paragraphs: readonly Readonly<{
    listKind: "bullet" | "none" | "numbered";
    listLevel: number;
    runs: readonly WriterTextRun[];
  }>[];
}

/** Transfer failure reported by command completion without coupling Writer to a browser API. */
export class WriterTransferError extends Error {
  public readonly code = "selection-required";

  /** Creates a selection failure. @returns Nothing. */
  public constructor() {
    super("Select text to copy.");
    this.name = "WriterTransferError";
  }
}

/** Model-owned transferable created from the shell SwPaM, independent of rendered DOM. */
export class SwTransferable {
  /** Creates transfer serialization over the canonical editing shell. @param shell - Writer shell owning the persistent PaM and target. @returns Nothing. */
  public constructor(private readonly shell: SwWrtShell) {}

  /** Writes the current selection through a caller-owned transfer port. @param write - Platform write operation. @returns Completion after the write. */
  public Copy(
    write: (selection: WriterClipboardSelection) => void | Promise<void>,
  ): void | Promise<void> {
    const selection = this.CreateSelection();
    if (selection === undefined) throw new WriterTransferError();
    const result = write(selection);
    if (result === undefined) {
      this.shell.tableInsertMode = undefined;
      return;
    }
    return result.then(
      /** Retains the previous clipboard mode when the platform refuses a write. @returns Nothing. */
      () => {
        this.shell.tableInsertMode = undefined;
      },
    );
  }

  /** Copies before deleting, matching upstream SwTransferable::Cut. @param write - Platform write operation. @returns Completion after a successful cut. */
  public Cut(
    write: (selection: WriterClipboardSelection) => void | Promise<void>,
  ): void | Promise<void> {
    const pam = this.shell.GetCursor();
    const point = pam.GetPoint();
    const mark = pam.GetMark();
    const expected = {
      axis: this.shell.GetTableCrs()?.enhancedSelection,
      whole: this.shell.HasWholeTabSelection(),
      markNode: mark.GetNode(),
      markOffset: mark.GetContentIndex(),
      pointNode: point.GetNode(),
      pointOffset: point.GetContentIndex(),
    };
    const boxes = this.shell.HasBoxSelection() ? this.shell.GetTableSel() : [];
    const selection = this.CreateSelection();
    if (!selection) throw new WriterTransferError();
    const result = write(selection);
    if (result === undefined) {
      this.DeleteSelection(expected);
      return;
    }
    return result.then(
      /** Removes the selection only after the platform accepts the transfer. @returns Nothing. */ () => {
        if (boxes.length || this.shell.HasBoxSelection()) {
          const current = this.shell.HasBoxSelection() ? this.shell.GetTableSel() : [];
          const content = this.CreateSelection();
          if (
            current.length !== boxes.length ||
            boxes.some(
              /** Rejects another selection sharing the first range. @param box - Original cell. @param index - Original position. @returns Whether ownership changed. */
              (box, index) => current[index] !== box,
            ) ||
            content?.html !== selection.html ||
            content.plainText !== selection.plainText
          )
            throw new WriterTransferError();
        }
        this.DeleteSelection(expected);
      },
    );
  }

  /** Inserts an imported transfer into the current Writer target pool and PaM. @param paste - Sanitized transfer record. @returns Whether the document changed. */
  public Paste(paste: WriterTransferDocument): boolean {
    if (paste.structuralHtml !== undefined)
      return pasteWriterStructuralHtml(this.shell, paste.structuralHtml);
    if (paste.source === "plain-text" && this.shell.HasBoxSelection())
      return this.shell.PastePlainTextAtCursor(
        paste.paragraphs
          .map(
            /** Coordinates native ASCII insertion and retained history. @param item - Native operation input. @returns Operation result. */ (
              item,
            ) => getWriterTextFromRuns(item.runs),
          )
          .join("\n"),
      );
    const paragraph = this.shell.GetActiveParagraph();
    return this.shell.PasteAtCursor({
      isBlock: paste.isBlock,
      paragraphs: paste.paragraphs.map(
        /** Constructs a native paragraph in the target document pool. @param item - Imported paragraph. @returns Native paste paragraph. */ (
          item,
        ) => ({
          fragment: createWriterTextFragment(paragraph, item.runs),
          listKind: item.listKind,
          listLevel: item.listLevel,
        }),
      ),
    });
  }

  /** Deletes only the range whose content was transferred, including after an asynchronous browser write. @param expected - Point and mark at transfer time. @returns Nothing. */
  private DeleteSelection(
    expected: Readonly<{
      axis: SwTableSelectionAxis | undefined;
      whole: boolean;
      markNode: SwNode;
      markOffset: number;
      pointNode: SwNode;
      pointOffset: number;
    }>,
  ): void {
    const pam = this.shell.GetCursor();
    if (
      !pam.HasMark() ||
      pam.GetPoint().GetNode() !== expected.pointNode ||
      pam.GetPoint().GetContentIndex() !== expected.pointOffset ||
      pam.GetMark().GetNode() !== expected.markNode ||
      pam.GetMark().GetContentIndex() !== expected.markOffset ||
      this.shell.GetTableCrs()?.enhancedSelection !== expected.axis ||
      this.shell.HasWholeTabSelection() !== expected.whole
    )
      throw new WriterTransferError();
    const deleted =
      expected.axis || expected.whole
        ? DeleteTableSelection(this.shell, expected.axis === SwTable.SEARCH_COL, expected.whole)
        : this.shell.DeleteSelection();
    if (!deleted) throw new WriterTransferError();
    this.shell.tableInsertMode = expected.axis;
  }

  /** Serializes the canonical Writer selection through the bounded HTML/ASCII writers. @returns Paired MIME payload or undefined for an empty selection. */
  public CreateSelection(): WriterClipboardSelection | undefined {
    const document = this.shell.GetDoc();
    const pam = this.shell.GetCursor();
    if (!pam.HasMark()) return undefined;
    if (pam.GetPoint().GetNode().GetNodes() !== document.GetNodes()) return undefined;
    const first = pam.Start(),
      last = pam.End();
    const asciiWriter = new SwASCWriter();
    asciiWriter.m_bWriteClipboardDoc = true;
    if (this.shell.HasBoxSelection()) {
      const table = this.shell.IsCursorInTable()?.GetTable();
      if (!table) return undefined;
      const selected = new Set(this.shell.GetTableSel());
      const rows = [];
      for (const line of table.GetTabLines()) {
        const boxes = line.GetTabBoxes().filter(
          /** Excludes adjacent unselected cells from both MIME formats. @param box - Native cell. @returns Whether selected. */
          (box) => selected.has(box),
        );
        if (boxes.length) rows.push(boxes);
      }
      if (!rows.length) return undefined;
      return {
        html: WriteHTMLTable(table, WriteNodeHtml, rows),
        plainText: asciiWriter.WriteSelectedTable(rows),
      };
    }
    if (first.compare(last) === 0) return undefined;
    const expanded = this.shell.ExtendedSelectedAll();
    const range = new SwPaM(pam.GetPoint(), pam.GetMark());
    try {
      if (expanded) range.Start().Assign(expanded[0]);
      const plainText = asciiWriter.Write(range);
      if (expanded) {
        const root = expanded[0];
        const section = root.GetSectionNode();
        if (section && range.End().GetNodeIndex() < section.EndOfSectionIndex())
          range.End().Assign(document.GetNodes().at(section.EndOfSectionIndex() + 1));
      }
      return {
        html: WriteSelectionHtml(range.Start(), range.End()),
        plainText,
      };
    } finally {
      range.Dispose();
    }
  }
}

/** Inserts an admitted structural clipboard document inside one paste history group. @param shell - Actual editing shell. @param html - Sanitized structural fragment. @returns Whether a fragment was pasted. */
function pasteWriterStructuralHtml(shell: SwWrtShell, html: string): boolean {
  if (shell.HasReadonlySel()) return false;
  return shell.RunNotificationTransaction(
    /** Batches shell and document observers around parsing and insertion. @returns Whether pasted. */
    () =>
      shell.GetDoc().RunModelTransaction(
        /** Stages native parse output before replacing the selection. @returns Whether pasted. */
        () => InsertStructuralFragment(shell, html),
      ),
  );
}

/** Stages the native clipboard document without notifying observers of its intermediate paragraphs. @param shell - Actual editing shell. @param html - Sanitized structural fragment. @returns Whether the fragment was inserted. */
function InsertStructuralFragment(shell: SwWrtShell, html: string): boolean {
  const doc = shell.GetDoc();
  const nodes = doc.GetNodes();
  const undo = doc.GetUndoManager();
  const cursor = shell.getShellCursor();
  const first = cursor.Start().GetNode();
  const box = first.FindTableBoxStartNode();
  const relative =
    shell.HasBoxSelection() ||
    (!!box && (shell.tableInsertMode !== undefined || first.GetIndex() === box.GetIndex() + 1));
  /** Reads a fresh copy for each repeated tile without sharing native node ownership. @param structural - Keep complete interiors on repeat. @returns Staged import. */
  function read(structural = false) {
    const stage = nodes.MakeTextSection(
      nodes.GetEndOfExtras(),
      SwStartNodeType.SwNormalStartNode,
      doc.GetDfltTextFormatColl(),
    );
    try {
      return { stage, imported: ReadStructuralFragment(shell, stage, html, relative, structural) };
    } finally {
      doc.GetDocumentContentOperationsManager().DeleteSection(stage);
    }
  }
  const { stage, imported } = read();
  if ("cells" in imported) {
    try {
      return pasteClipboardTable(
        shell,
        imported.cells,
        /** Stages the next repeated native table. @returns Independent cell owners. */ () => {
          const copy = read(true).imported;
          if ("cells" in copy) return copy.cells;
          nodes.DestroyDetachedSection(copy);
          return [];
        },
      );
    } finally {
      releaseClipboardTable(imported.cells);
    }
  }
  if (imported.length === 0) return false;

  let adopted = false;
  undo.StartUndo("Paste");
  try {
    if (shell.GetCursor().HasMark() && !shell.DelRight()) return false;
    const point = shell.getShellCursor().GetPoint();
    const target = point.GetContentIndex()
      ? shell.SplitParagraph(point)
      : (point.GetNode() as SwTextNode);
    for (const node of imported)
      if (node.StartOfSectionNode() === stage) node.SetStartOfSection(target.StartOfSectionNode());
    const before = shell.CaptureCursorState();
    try {
      const action = new SwUndoCpyDoc(target, imported, before);
      adopted = true;
      return shell.ApplyAction(action);
    } finally {
      before.pendingCharacterItems.Dispose();
    }
  } finally {
    undo.EndUndo();
    if (!adopted) nodes.DestroyDetachedSection(imported);
  }
}

/** Reads HTML into an isolated text section and retains its complete structural range. @param shell - Owning document. @param stage - Temporary transfer section. @param html - Sanitized rich source. @param relative - Whether to paste into existing cells. @param structural - Retain full cells on repeat. @returns Original detached parsed nodes. */
function ReadStructuralFragment(
  shell: SwWrtShell,
  stage: SwStartNode,
  html: string,
  relative: boolean,
  structural: boolean,
): readonly SwNode[] | { cells: ClipboardTable } {
  const doc = shell.GetDoc();
  const nodes = doc.GetNodes();
  const point = new SwPosition(nodes.at(stage.GetIndex() + 1));
  const cursor = new SwPaM(point);
  point.Dispose();
  const parser = new SwHTMLParser(
    doc,
    cursor,
    new SvStream(new TextEncoder().encode(html), RTL_TEXTENCODING_UTF8),
    "",
    "",
    true,
  );
  try {
    if (parser.CallParser() !== SvParserState.Accepted) return [];
    const blocks = nodes.GetSectionBlocks(stage);
    if (
      !blocks.some(
        /** Ensures the HTML reader admitted a structural table or section. @param block - Parsed direct node. @returns Whether it is a table or section. */
        (block) => block.FindTableNode() === block || Boolean(block.GetSectionNode()),
      )
    )
      return [];
    const last = blocks.at(-1)?.GetTextNode();
    const limit = last?.Len() === 0 ? last.GetIndex() : stage.EndOfSectionIndex();
    const table = blocks[0];
    if (relative && table instanceof SwTableNode && table.EndOfSectionIndex() + 1 === limit) {
      const cells = captureClipboardTable(table.GetTable(), structural);
      if (cells) return { cells };
    }
    return nodes.DetachNodeRange(stage.GetIndex() + 1, limit);
  } finally {
    parser.SourceDispose();
    cursor.Dispose();
  }
}

/** Writes complete native structural blocks and clipped boundary paragraphs through their HTML owners. @param first - Actual selection start. @param last - Actual selection end. @returns Rich Writer fragment. */
function WriteSelectionHtml(first: SwPosition, last: SwPosition): string {
  const nodes = first.GetNode().GetNodes();
  return WriteNodeHtml(
    nodes
      .entries()
      .slice(
        first.GetNodeIndex(),
        last.GetNodeIndex() + (!last.GetContentIndex() && !last.GetNode().IsTextNode() ? 0 : 1),
      ),
    first,
    last,
  );
}

/** Groups consecutive paragraphs and delegates complete table nodes to the table writer. @param nodes - Selected native interval. @param first - Optional leading content boundary. @param last - Optional trailing content boundary. @returns Rich HTML blocks. */
function WriteNodeHtml(nodes: readonly SwNode[], first?: SwPosition, last?: SwPosition): string {
  let html = "";
  const paragraphs: WriterTransferParagraph[] = [];
  const flush =
    /** Writes the next contiguous paragraph and list group. @returns Nothing. */ () => {
      html += serializeWriterClipboardHtml(paragraphs.splice(0));
    };
  for (let index = 0; index < nodes.length; ++index) {
    const node = nodes[index];
    if (!node) continue;
    const paragraph = node.GetTextNode();
    if (paragraph) {
      paragraphs.push(
        prepareTransferParagraph(
          paragraph,
          paragraph === first?.GetNode() ? first.GetContentIndex() : 0,
          paragraph === last?.GetNode() ? last.GetContentIndex() : paragraph.Len(),
        ),
      );
      continue;
    }
    const section = node.GetSectionNode();
    if (!section && !(node instanceof SwTableNode)) continue;
    const end = index + node.EndOfSectionIndex() - node.GetIndex();
    if (end >= nodes.length) continue;
    flush();
    if (section) {
      const name = escapeWriterClipboardHtml(section.GetSection().GetSectionData().name);
      html += `<div id="${name}">${WriteNodeHtml(nodes.slice(index + 1, end), first, last)}</div>`;
    } else if (node instanceof SwTableNode) html += WriteHTMLTable(node.GetTable(), WriteNodeHtml);
    index = end;
  }
  flush();
  return html;
}

/** Projects a native paragraph slice for the clipboard HTML writer. @param paragraph - Selected native text. @param start - Inclusive content offset. @param end - Exclusive content offset. @returns HTML paragraph input. */
function prepareTransferParagraph(
  paragraph: SwTextNode,
  start: number,
  end: number,
): WriterTransferParagraph {
  const runs = getSelectedRuns(paragraph, start, end);
  const complete = start === 0 && end === paragraph.Len();
  const rule = paragraph.GetNumRule();
  const outline = rule === paragraph.GetDoc().GetOutlineNumRule();
  const listKind = complete && !outline ? paragraph.GetListKind() : "none";
  const outlineLabel =
    outline && paragraph.IsOutline() && start === 0 ? paragraph.GetNumString() : "";
  const number = listKind === "numbered" ? paragraph.GetListItemNumber() : undefined;
  const marker =
    listKind === "bullet"
      ? getWriterNumFormatBullet(rule?.Get(paragraph.GetAttrListLevel()))
      : number === undefined
        ? undefined
        : `${number}.`;
  return {
    html: escapeWriterClipboardHtml(outlineLabel) + serializeRuns(runs),
    listKind,
    listLevel: complete ? paragraph.GetAttrListLevel() : 0,
    marker,
    style: getModelParagraphStyle(paragraph),
    text: getWriterTextFromRuns(runs),
  };
}

/** Copies a normalized run slice without mutating the source node. @param paragraph - Source text node. @param start - Inclusive UTF-16 offset. @param end - Exclusive UTF-16 offset. @returns Selected normalized runs. */
function getSelectedRuns(
  paragraph: SwTextNode,
  start: number,
  end: number,
): readonly WriterTextRun[] {
  const fromStart = splitWriterTextRuns(projectWriterTextRuns(paragraph), start).suffix;
  return splitWriterTextRuns(fromStart, end - start).prefix;
}

/** Serializes modeled inline attributes without consulting DOM descendants. @param runs - Canonical selected runs. @returns Escaped bounded HTML fragment. */
function serializeRuns(runs: readonly WriterTextRun[]): string {
  return runs
    .map(
      /** Serializes one canonical run. @param run - Selected text run. @returns Escaped semantic HTML. */ (
        run,
      ) => {
        let html = escapeWriterClipboardHtml(run.text);
        if (run.attributes.bold) html = `<strong>${html}</strong>`;
        if (run.attributes.italic) html = `<em>${html}</em>`;
        if (run.hyperlink !== undefined)
          html = `<a href="${escapeWriterClipboardHtml(run.hyperlink.url)}">${html}</a>`;
        const styles = [
          run.attributes.color === undefined || run.attributes.color === "auto"
            ? ""
            : `color: ${run.attributes.color}`,
          getClipboardHighlightStyle(run.attributes.highlight),
          run.attributes.underline ? "text-decoration: underline" : "",
          run.attributes.fontFamily === undefined
            ? ""
            : `font-family: ${escapeWriterClipboardHtml(run.attributes.fontFamily)}`,
        ].filter(Boolean);
        return styles.length === 0
          ? html
          : `<span style="${escapeWriterClipboardHtml(styles.join("; "))}">${html}</span>`;
      },
    )
    .join("");
}

/** Serializes one Writer highlight for bounded HTML transfer. @param highlight - Effective Writer highlight. @returns CSS declaration or empty text. */
function getClipboardHighlightStyle(highlight: string | undefined): string {
  if (highlight === undefined) return "";
  /* istanbul ignore next -- Transparent highlight omission is exercised at the ODT and browser-render boundaries; native clipboard selection cannot author this state directly. */
  if (highlight === "transparent") return "";
  return `background-color: ${highlight}`;
}

/** Projects the bounded paragraph attributes used by the clipboard writer. @param paragraph - Canonical text node. @returns Inline paragraph CSS used by the HTML writer. */
function getModelParagraphStyle(paragraph: SwTextNode): string {
  const heading = paragraph.GetParagraphStyle() === "heading-1";
  return `text-align: ${paragraph.GetParagraphAlignment()}; font-size: ${heading ? "1.5rem" : "1rem"}; font-weight: ${heading ? "700" : "400"}; line-height: ${heading ? "2.25rem" : "1.75rem"};`;
}

/** Escapes canonical Writer text before it becomes clipboard HTML. @param text - Untrusted model text. @returns HTML-safe text. */
function escapeWriterClipboardHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

/** One native Writer paragraph prepared by an outer transfer adapter. */
export interface WriterPasteParagraph {
  readonly fragment: SwTextFragment;
  readonly listKind: "bullet" | "none" | "numbered";
  readonly listLevel: number;
}

/** Native text-plus-hints transfer accepted by the Writer shell. */
export interface WriterPasteDocument {
  readonly isBlock: boolean;
  readonly paragraphs: readonly WriterPasteParagraph[];
}

/** Inserts one sanitized transfer document through its actual native shell owner. @param paste - Parsed clipboard content. @param shell - Actual native cursor, document and history owner. @returns Whether content or list formatting changed. */
export function pasteWriterTransfer(paste: WriterPasteDocument, shell: SwWrtShell): boolean {
  const manager = shell.GetDoc().GetUndoManager(),
    cursor = shell.GetCursor(),
    first = paste.paragraphs[0];
  if (first === undefined) return false;
  let changed = false;
  manager.EnterListAction("Paste");
  try {
    if (cursor.HasMark()) {
      shell.DelRight();
      changed = true;
    }
    const insertionPoint = cursor.GetPoint();
    const range: WriterTextRange = {
      end: insertionPoint.GetContentIndex(),
      node: insertionPoint.GetNode() as WriterParagraph,
      start: insertionPoint.GetContentIndex(),
    };
    const firstFragment = first.fragment;
    changed = shell.ReplaceRange(range, firstFragment) || changed;
    let paragraph = range.node;
    let offset = range.start + firstFragment.text.length;
    shell.SetCursor(new SwPosition(paragraph, offset));
    if (paste.isBlock) changed = applyPastedParagraphList(shell, first) || changed;
    for (const pastedParagraph of paste.paragraphs.slice(1)) {
      paragraph = shell.SplitParagraph(new SwPosition(paragraph, offset));
      changed = true;
      const fragment = pastedParagraph.fragment;
      changed = shell.ReplaceRange({ end: 0, node: paragraph, start: 0 }, fragment) || changed;
      offset = fragment.text.length;
      shell.SetCursor(new SwPosition(paragraph, offset));
      changed = applyPastedParagraphList(shell, pastedParagraph) || changed;
    }
  } finally {
    manager.LeaveListAction();
  }
  return changed;
}

/** Applies imported list metadata through Writer numbering undo. @param paragraph - Parsed clipboard paragraph. @param shell - Actual native list and history owner. @returns Whether changed. */
function applyPastedParagraphList(shell: SwWrtShell, paragraph: WriterPasteParagraph): boolean {
  const target = shell.GetActiveParagraph();
  const nextList = { kind: paragraph.listKind, level: paragraph.listLevel } as const;
  if (target.GetListKind() === nextList.kind && target.GetAttrListLevel() === nextList.level)
    return false;
  const cursor = shell.CaptureCursorState();
  return shell.ApplyAction(
    new SwUndoInsNum(
      target,
      target.CaptureListItems(),
      createWriterListItemSet(target, nextList),
      cursor,
      cursor,
    ),
  );
}
