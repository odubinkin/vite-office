/** @fileoverview Owns original SwTableBox and SwTableLine classes from swtable.cxx, physically separated for the authored-file size limit. */
import { SvxPrintItem } from "../../../../editeng/inc/prntitem";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import {
  GetTableBoxRedlineType,
  GetTableLineRedlineType,
  GetTextChangesOnly,
  IsDeletedTableLine,
} from "./swtable-redline";
import { FindPreviousBoxInLine, FindPreviousBoxInBox } from "../doc/tblrwcl";
import type { SwTableBoxStartNode, SwTableNode } from "../docnode/node";
import { SwRowFrame, SwCellFrame } from "../layout/tabfrm";
import { TableLineFormatChanged, TableBoxFormatChanged } from "../../../inc/hints";
import { SwTextNode } from "../txtnode/ndtxt";
import type { SwFormatFrameSize } from "../../../inc/fmtfsize";
import type { SwFormatVertOrient } from "../../../inc/fmtornt";
import { SwClient, SwIterator } from "../../../inc/calbck";
import {
  SwTableLineFormat,
  SwTableBoxFormat as SwNativeTableBoxFormat,
} from "../../../inc/swtblfmt";
import { SfxItemState } from "../../../../svl/source/items/itemset";
import {
  RES_PRINT,
  RES_BOXATR_FORMAT,
  RES_BOXATR_FORMULA,
  RES_BOXATR_VALUE,
  RES_VERT_ORIENT,
  RES_FRM_SIZE,
  RES_ROW_SPLIT,
  RES_BOX,
  RES_TXTATR_FIELD,
} from "../../../inc/hintids";
import type { SwFormatRowSplit } from "../../../inc/fmtrowsplt";
import type { SvxBoxItem } from "../../../../editeng/source/items/frmitems";
import { SwContentIndex } from "../bastyp/index";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SwTableBoxFormula, SwTableBoxNumFormat, SwTableBoxValue } from "../attr/cellatr";
import type { SwTableCalcPara } from "../fields/cellfml";
import { SwGetExpField, SwSetExpField } from "../fields/expfld";
import { SwUserField } from "../fields/usrfld";
import { SwDateTimeField } from "../fields/flddat";
import { SwJumpEditField } from "../fields/docufld.jumpedit";
import { Color } from "../../../../tools/inc/color";
import { Point } from "../../../../tools/inc/gen";
import type { SwTable, SwTableBoxFormat, SwTableLineFormatValue } from "./swtable";

/** Owns either one native content-cell section or anonymous nested lines. */
export class SwTableBox extends SwClient {
  private readonly lines: SwTableLine[] = [];
  private startNode: SwTableBoxStartNode | null;
  private upper: SwTableLine | null;
  private mnRowSpan = 1;
  private numberFormatColor: Color | undefined;
  private userColor: Color | undefined;

  /** Borrows the prior formatter color while changing numeric presentation. @returns Formatter color, if set. */
  public GetSaveNumFormatColor(): Color | undefined {
    return this.numberFormatColor;
  }

  /** Saves the current formatter output color. @param value - New color. @returns Nothing. */
  public SetSaveNumFormatColor(value: Readonly<Color> | undefined): void {
    this.numberFormatColor = value ? new Color(value) : undefined;
  }

  /** Borrows the user color hidden by the formatter. @returns User color, if set. */
  public GetSaveUserColor(): Color | undefined {
    return this.userColor;
  }

  /** Saves the original user color. @param value - User color. @returns Nothing. */
  public SetSaveUserColor(value: Readonly<Color> | undefined): void {
    this.userColor = value ? new Color(value) : undefined;
  }

  /** Native leaf or anonymous-box constructor: a line count reserves capacity without creating lines or a text section. @param format - Actual box format. @param startOrLines - Real cell start, or native anonymous-box line capacity. @param upper - Actual containing row. @returns Nothing. */
  public constructor(
    format: SwNativeTableBoxFormat,
    startOrLines: SwTableBoxStartNode | number,
    upper: SwTableLine | null = null,
  ) {
    super();
    this.startNode = typeof startOrLines === "number" ? null : startOrLines;
    this.upper = upper;
    if (this.startNode && format.GetDoc() !== this.startNode.GetDoc())
      throw new Error("Writer cell format belongs to another document.");
    this.RegisterToModify(this.CheckBoxFormat(format));
    if (this.startNode) {
      const table = this.startNode.FindTableNode();
      if (!table) throw new Error("assert(content box belongs to a table)");
      table.GetTable().GetTabSortBoxes().insert(this);
    }
  }
  /** Original RemoveFromTable erases only this actual pointer and clears its content start once. @returns Nothing. */
  public RemoveFromTable(): void {
    if (!this.startNode) return;
    const table = this.startNode.FindTableNode();
    if (!table) throw new Error("assert(content box belongs to a table)");
    const boxes = table.GetTable().GetTabSortBoxes(),
      index = boxes.find(this);
    if (index >= 0) boxes.erase_at(index);
    this.startNode = null;
  }
  /** Original DelBoxNode friend access used only by table destruction. @returns Nothing. */
  public SourceClearStartNode(): void {
    this.startNode = null;
  }
  /** Original content-start index returns zero for anonymous/removed boxes. @returns Native node offset. */
  public GetSttIdx(): number {
    return this.startNode ? this.startNode.GetIndex() : 0;
  }
  /** Original signed row span. Covered cells have a negative value. @returns Native row span. */
  public getRowSpan(): number {
    return this.mnRowSpan;
  }
  /** Assigns the original signed row span. @param span - Native row span. @returns Nothing. */
  public setRowSpan(span: number): void {
    this.mnRowSpan = span | 0;
  }
  /** Original empty-cell test for one ordinary text node or source marker-only content. @returns Whether the represented leaf cell is empty. */
  public IsEmpty(): boolean {
    const start = this.startNode;
    if (start === null || start.GetIndex() + 2 !== start.EndOfSectionIndex()) return false;
    const text = start
      .GetNodes()
      .at(start.GetIndex() + 1)
      .GetTextNode()
      ?.GetText();
    return text === "" || text === "\u0001\u0001";
  }
  /** Original borrowed upper row. @returns Actual row or null. */
  public GetUpper(): SwTableLine | null {
    return this.upper;
  }
  /** Original direct upper-row assignment. @param upper - Actual new row or null. @returns Nothing. */
  public SetUpper(upper: SwTableLine | null): void {
    this.upper = upper;
  }
  /** Original nested-row vector. @returns Actual owned lines, empty for content boxes. */
  public GetTabLines(): readonly SwTableLine[] {
    return this.lines;
  }
  /** TypeScript mutation boundary for the original owned line vector. @param line - Actual nested line. @param index - Original vector insertion coordinate. @returns Nothing. */
  public AddLine(line: SwTableLine, index = this.lines.length): void {
    line.SetUpper(this);
    this.lines.splice(index, 0, line);
  }
  /** Original vector erase transfers ownership without destroying the line or changing its upper pointer. @param line - Actual contained row. @returns Nothing. */
  public RemoveLine(line: SwTableLine): void {
    const index = this.lines.indexOf(line);
    if (index < 0) throw new Error("assert(nested line belongs to box)");
    this.lines.splice(index, 1);
  }
  /** Keeps direct value/formula owners exclusive at native box construction. @param format - Requested owner. @returns Admitted native format. */
  private CheckBoxFormat(format: SwNativeTableBoxFormat): SwNativeTableBoxFormat {
    const items = format.GetAttrSet();
    if (
      (items.GetItemState(RES_BOXATR_VALUE, false) === SfxItemState.SET ||
        items.GetItemState(RES_BOXATR_FORMULA, false) === SfxItemState.SET) &&
      format.GetTableBox() !== undefined
    ) {
      const copy = format.GetDoc().MakeTableBoxFormat();
      copy.LockModify();
      try {
        copy.CopyFormatFrom(format);
        copy.ResetFormatAttr(RES_BOXATR_FORMULA);
        copy.ResetFormatAttr(RES_BOXATR_VALUE);
      } finally {
        copy.UnlockModify();
      }
      return copy;
    }
    return format;
  }
  /** Returns the source external box name, including nested row and column coordinates. @returns Writer formula reference. */
  public GetName(): string {
    const line = this.GetUpper();
    if (!line) return "";
    const parent = line.GetUpper();
    const column = line.GetTabBoxes().indexOf(this);
    if (parent)
      return `${parent.GetName()}.${column + 1}.${parent.GetTabLines().indexOf(line) + 1}`;
    const table = this.GetSttNd()?.FindTableNode()?.GetTable();
    return table ? sw_GetTableBoxColStr(column) + (table.GetTabLines().indexOf(line) + 1) : "";
  }

  /** Classifies the native formula, cached non-text value, empty box and text boundary. @returns Original WhichId or empty-box sentinel. */
  public IsFormulaOrValueBox(): number {
    const format = this.GetFrameFormat();
    const items = format.GetAttrSet();
    if (items.GetItemState(RES_BOXATR_FORMULA, false) === SfxItemState.SET)
      return RES_BOXATR_FORMULA;
    if (items.GetItemState(RES_BOXATR_VALUE, false) === SfxItemState.SET) {
      const numberFormat = items.Get(RES_BOXATR_FORMAT);
      if (
        numberFormat instanceof SwTableBoxNumFormat &&
        !format.GetDoc().GetNumberFormatter().IsTextFormat(numberFormat.GetValue())
      )
        return RES_BOXATR_VALUE;
    }
    const start = this.GetSttNd();
    if (!start || start.GetIndex() + 2 !== start.EndOfSectionIndex()) return 0;
    return start
      .GetNodes()
      .at(start.GetIndex() + 1)
      .GetTextNode()
      ?.Len() === 0
      ? 0xffff
      : 0;
  }

  /** Reads or calculates a native table box and installs its owned formula result. @param parameter - Current table calculation state. @returns Number or absence for nonnumeric text. */
  public GetValue(parameter: SwTableCalcPara): number | undefined {
    const frame = this.GetFrameFormat();
    const items = frame.GetAttrSet();
    const formula = items.GetItemIfSet(RES_BOXATR_FORMULA, false);
    if (formula instanceof SwTableBoxFormula && !formula.IsValid()) {
      const result = formula.Calc(parameter);
      const owner = this.ClaimFrameFormat();
      if (owner.GetAttrSet().GetItemState(RES_BOXATR_FORMAT, false) !== SfxItemState.SET)
        owner.SetFormatAttr(new SwTableBoxNumFormat(0));
      const cached = owner.GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, false);
      if (!(cached instanceof SwTableBoxValue) || cached.GetValue() !== result)
        owner.SetFormatAttr(new SwTableBoxValue(result));
      this.ActualiseValueBox();
      return result;
    }
    const value = items.GetItemIfSet(RES_BOXATR_VALUE, false);
    if (value instanceof SwTableBoxValue) return value.GetValue();
    const paragraph = this.GetContentNodes()[0]?.GetTextNode();
    if (!paragraph) return undefined;
    const raw = paragraph.GetText();
    const content = raw.replace(/^[ \t]+/u, "");
    const hint = paragraph
      .GetpSwpHints()
      ?.GetTextAttrForCharAt(raw.length - content.length, RES_TXTATR_FIELD);
    const field = hint?.GetAttr().GetField();
    if (field instanceof SwSetExpField || field instanceof SwDateTimeField) return field.GetValue();
    if (field instanceof SwUserField) return field.type.value;
    if (field instanceof SwGetExpField) return field.value;
    if (field instanceof SwJumpEditField) return 0;
    const formatter = frame.GetDoc().GetNumberFormatter();
    const storedFormat = items.GetItemIfSet(RES_BOXATR_FORMAT, true);
    const format = storedFormat instanceof SwTableBoxNumFormat ? storedFormat.GetValue() : 0;
    const key: [number] = [formatter.IsTextFormat(format) ? 0 : format];
    const output: [number] = [0];
    const source = unicode(field?.Expand() ?? content);
    try {
      return formatter.IsNumberFormat(source, key, output) ? output[0] : undefined;
    } finally {
      source.dispose();
    }
  }

  /** Refreshes a valid numeric cell's visible text with the document formatter. @returns Nothing. */
  public ActualiseValueBox(): void {
    const frame = this.GetFrameFormat();
    const format = frame.GetAttrSet().GetItemIfSet(RES_BOXATR_FORMAT, true);
    const value = frame.GetAttrSet().GetItemIfSet(RES_BOXATR_VALUE, true);
    if (!(format instanceof SwTableBoxNumFormat) || !(value instanceof SwTableBoxValue)) return;
    const content = this.GetContentNodes();
    const paragraph = content.length === 1 ? content[0]?.GetTextNode() : undefined;
    if (!paragraph) return;
    const hints = paragraph.GetpSwpHints();
    for (let i = 0; hints && i < hints.Count(); i++)
      if (hints.Get(i).GetEnd() === undefined) return;
    const formatter = frame.GetDoc().GetNumberFormatter();
    const key = format.GetValue();
    if (formatter.IsTextFormat(key)) return;
    const output = new OUString();
    try {
      const valueIsError = value.GetValue() === Number.MAX_VALUE;
      if (!valueIsError) formatter.GetOutputString(value.GetValue(), key, output, [null]);
      const old = paragraph.GetText(),
        next = valueIsError ? "** Expression is faulty **" : text(output);
      if (old === next) return;
      if (!old) paragraph.SetText(next);
      else {
        const start = new SwContentIndex(paragraph);
        try {
          paragraph.ReplaceText(start, old.length, next);
        } finally {
          start.Dispose();
        }
      }
    } finally {
      output.dispose();
    }
  }

  /** Reads original registered native owner. @returns Native box format. */
  public GetFrameFormat(): SwNativeTableBoxFormat {
    return this.GetRegisteredIn() as SwNativeTableBoxFormat;
  }
  /** Claims exclusive native cell ownership before modification. @returns Original or independently copied owner. */
  public ClaimFrameFormat(): SwNativeTableBoxFormat {
    const original = this.GetFrameFormat();
    let shared = false;
    for (const client of new SwIterator(SwClient, original)) {
      if (client instanceof SwTableBox && client !== this) {
        shared = true;
        break;
      }
      continue;
    }
    if (!shared) return original;
    const copy = original.GetDoc().MakeTableBoxFormat();
    copy.LockModify();
    try {
      copy.CopyFormatFrom(original);
      copy.ResetFormatAttr(RES_BOXATR_FORMULA);
      copy.ResetFormatAttr(RES_BOXATR_VALUE);
    } finally {
      copy.UnlockModify();
    }
    for (const client of new SwIterator(SwClient, original)) {
      if (client instanceof SwCellFrame && client.GetTabBox() === this)
        client.RegisterToFormat(copy);
      continue;
    }
    this.RegisterToModify(copy);
    return copy;
  }
  /** Emits the native change hint before box registration. @param format - New same-document owner. @param needToReregister - Native loading notification flag. @returns Nothing. */
  public ChgFrameFormat(format: SwNativeTableBoxFormat, needToReregister = true): void {
    const original = this.GetFrameFormat();
    if (format.GetDoc() !== original.GetDoc())
      throw new Error("Writer cell format belongs to another document.");
    if (needToReregister) original.CallSwClientNotify(new TableBoxFormatChanged(format, this));
    this.RegisterToModify(format);
    if (!original.HasWriterListeners()) original.DisposeModify();
  }
  /** Releases owned nested lines and the original box client, deleting only a final-client format. @returns Nothing. */
  public override Dispose(): void {
    const format = this.GetRegisteredIn();
    if (format && !this.GetFrameFormat().GetDoc().IsInDtor()) this.RemoveFromTable();
    super.Dispose();
    if (format !== undefined && !format.HasWriterListeners()) format.DisposeModify();
    for (const line of this.lines.splice(0)) line.Dispose();
  }
  /** Original tblrwcl.cxx predecessor lookup uses this actual upper line and nested owned lines. @param table - Actual owning table. @param search - Original optional search pointer, null returns this leaf. @returns Actual predecessor or null. */
  public FindPreviousBox(table: SwTable, search: SwTableBox | null): SwTableBox | null {
    return FindPreviousBoxInBox(this, table, search);
  }

  /** Original GetSttNd borrows the cell's actual section owner. @returns Actual content start or null for an anonymous box. */
  public GetSttNd(): SwTableBoxStartNode | null {
    return this.startNode;
  }
  /** Existing required-leaf binding asserts the original nullable start. @returns Section start. */
  public GetStartNode(): SwTableBoxStartNode {
    if (!this.startNode) throw new Error("assert(content box has a start node)");
    return this.startNode;
  }
  /** Reads the native structural cell change. @returns Associated redline type. */
  public GetRedlineType(): RedlineType {
    return GetTableBoxRedlineType(this);
  }
  /** Copies direct items only for construction/transport. @returns Independent boundary values. */
  public GetFormat(): SwTableBoxFormat {
    const items = this.GetFrameFormat().GetAttrSet(),
      box = items.GetItemIfSet(RES_BOX, false) as SvxBoxItem | undefined,
      frameSize = items.GetItemIfSet(RES_FRM_SIZE, false) as SwFormatFrameSize | undefined,
      vertOrient = items.GetItemIfSet(RES_VERT_ORIENT, false) as SwFormatVertOrient | undefined;
    const hasTextChangesOnly = GetTextChangesOnly(this.GetFrameFormat(), false);
    return {
      ...(hasTextChangesOnly === undefined ? {} : { hasTextChangesOnly }),
      ...(box === undefined ? {} : { box: box.Clone() }),
      ...(frameSize === undefined ? {} : { frameSize: frameSize.Clone() }),
      ...(vertOrient === undefined ? {} : { vertOrient: vertOrient.Clone() }),
    };
  }
  /** Replaces boundary values while retaining absent width and complete other native attributes. @param value - Construction/transport input. @returns Nothing. */
  public SetFormat(value: SwTableBoxFormat): void {
    const format = this.ClaimFrameFormat();
    format.ResetFormatAttr(RES_BOX);
    format.ResetFormatAttr(RES_VERT_ORIENT);
    if (value.hasTextChangesOnly !== undefined)
      format.SetFormatAttr(new SvxPrintItem(RES_PRINT, value.hasTextChangesOnly));
    if (value.box !== undefined) format.SetFormatAttr(value.box);
    if (value.frameSize !== undefined) format.SetFormatAttr(value.frameSize);
    if (value.vertOrient !== undefined) format.SetFormatAttr(value.vertOrient);
  }
  /** Copies the effective size for independent width editing. @returns Complete independent item. */
  public GetFrameSize(): SwFormatFrameSize {
    return this.GetFrameFormat().GetFrameSize().Clone();
  }
  /** Writes a complete item directly into a claimed native format. @param value - Borrowed native size. @returns Nothing. */
  public SetFrameSize(value: SwFormatFrameSize): void {
    this.ClaimFrameFormat().SetFormatAttr(value);
  }
  /** Copies the effective box for independent edge editing. @returns Complete independent item. */
  public GetBox(): SvxBoxItem {
    return this.GetFrameFormat().GetBox().Clone();
  }
  /** Copies effective orientation for independent editing. @returns Complete item. */
  public GetVertOrient(): SwFormatVertOrient {
    return this.GetFrameFormat().GetVertOrient().Clone();
  }
  /** Traverses direct cell content in native node order, preserving nested table boundaries. @returns Direct paragraph and table nodes. */
  public GetContentNodes(): readonly (SwTextNode | SwTableNode)[] {
    const start = this.GetStartNode();
    return start.GetNodes().GetSectionContent(start);
  }
  /** Original one-based cell coordinates, with anonymous lines resolved to their outermost box. @returns Native table position. */
  public GetCoordinates(): Point {
    const table = this.startNode?.FindTableNode()?.GetTable();
    if (!table) return new Point();
    let line = this.GetUpper(),
      column = line?.GetTabBoxes().indexOf(this) ?? -1,
      row = -1;
    while (line) {
      const upper = line.GetUpper();
      row = (upper?.GetTabLines() ?? table.GetTabLines()).indexOf(line);
      if (!upper) break;
      line = upper.GetUpper();
      column = line?.GetTabBoxes().indexOf(upper) ?? -1;
    }
    return new Point((column + 1) & 0xffff, (row + 1) & 0xffff);
  }
  /** Finds the first direct text owner, skipping child tables as in GetCellContent. @returns Cell text or absence when only nested tables remain. */
  public GetCellContent(): SwTextNode | undefined {
    return this.GetContentNodes().find(
      /** Tests the direct section member. @param node - Cell content. @returns Whether the member is text. */
      (node): node is SwTextNode => node instanceof SwTextNode,
    );
  }
  /** Reads the cell's current native node-array section, including split/join history changes. @returns Text nodes in document order. */
  public GetParagraphs(): readonly SwTextNode[] {
    const start = this.GetStartNode(),
      nodes = start.GetNodes();
    return nodes
      .entries()
      .slice(start.GetIndex() + 1, start.EndOfSectionNode().GetIndex())
      .filter(
        /** Selects actual cell text owners. @param node - Section member. @returns Whether text. */
        (node): node is SwTextNode => node instanceof SwTextNode,
      );
  }
}

/** Owns one ordered set of Writer table cells and row geometry. */
export class SwTableLine extends SwClient {
  private readonly boxes: SwTableBox[] = [];

  private upper: SwTableBox | null;
  /** Registers a native row without constructing reserved boxes. @param format - Actual row format. @param boxes - Native reserve capacity. @param upper - Actual containing box, null for base rows. @returns Nothing. */
  public constructor(format: SwTableLineFormat, boxes = 0, upper: SwTableBox | null = null) {
    super();
    this.upper = upper;
    void boxes; // Native reserve does not construct cells.
    this.RegisterToModify(format);
  }
  /** Original borrowed containing box, null for base lines. @returns Actual upper box. */
  public GetUpper(): SwTableBox | null {
    return this.upper;
  }
  /** Original direct upper assignment. @param upper - New borrowed box. @returns Nothing. */
  public SetUpper(upper: SwTableBox | null): void {
    this.upper = upper;
  }
  /** Original tblrwcl.cxx predecessor algorithm traverses actual base/nested rows and anonymous boxes. @param table - Actual table. @param search - Optional box search pointer. @param overTableLines - Original true default. @returns Previous actual leaf box or null. */
  public FindPreviousBox(
    table: SwTable,
    search: SwTableBox | null = null,
    overTableLines = true,
  ): SwTableBox | null {
    return FindPreviousBoxInLine(this, table, search, overTableLines);
  }

  /** Reads the original shared native format. @returns Registered format. */
  public GetFrameFormat(): SwTableLineFormat {
    return this.GetRegisteredIn() as SwTableLineFormat;
  }
  /** Makes this line the exclusive row client before mutation. @returns Owned native format. */
  public ClaimFrameFormat(): SwTableLineFormat {
    const original = this.GetFrameFormat();
    let shared = false;
    for (const client of new SwIterator(SwClient, original)) {
      if (client instanceof SwTableLine && client !== this) {
        shared = true;
        break;
      }
      continue;
    }
    if (!shared) return original;
    const copy = original.GetDoc().MakeTableLineFormat();
    copy.LockModify();
    try {
      copy.CopyFormatFrom(original);
    } finally {
      copy.UnlockModify();
    }
    for (const client of new SwIterator(SwClient, original)) {
      if (client instanceof SwRowFrame && client.GetTabLine() === this)
        client.RegisterToFormat(copy);
      continue;
    }
    this.RegisterToModify(copy);
    return copy;
  }
  /** Moves the original row registration to another same-document format. @param format - Replacement native owner. @returns Nothing. */
  public ChgFrameFormat(format: SwTableLineFormat): void {
    if (format.GetDoc() !== this.GetFrameFormat().GetDoc())
      throw new Error("Writer row format belongs to another document.");
    const original = this.GetFrameFormat();
    original.CallSwClientNotify(new TableLineFormatChanged(format, this));
    this.RegisterToModify(format);
    if (!original.HasWriterListeners()) original.DisposeModify();
  }
  /** Destroys owned boxes before ending the row client lifetime, preserving surviving format peers. @returns Nothing. */
  public override Dispose(): void {
    for (const box of this.boxes.splice(0)) box.Dispose();
    const format = this.GetRegisteredIn();
    super.Dispose();
    if (format !== undefined && !format.HasWriterListeners()) format.DisposeModify();
  }
  /** Reads the original row change used by background painting. @returns Associated redline type. */
  public GetRedlineType(): RedlineType {
    return GetTableLineRedlineType(this);
  }
  /** Tests structural row or full-width cell deletion. @param position - Optional forward scan borrowed from the layout. @returns Whether omitted when deletions are hidden. */
  public IsDeleted(position?: { value: number }): boolean {
    return IsDeletedTableLine(this, position);
  }
  /** Exposes authored row values only at explicit construction and transport boundaries. @returns Independent direct values. */
  public GetFormat(): SwTableLineFormatValue {
    const items = this.GetFrameFormat().GetAttrSet(),
      size = items.GetItemIfSet(RES_FRM_SIZE, false) as SwFormatFrameSize | undefined,
      split = items.GetItemIfSet(RES_ROW_SPLIT, false) as SwFormatRowSplit | undefined;
    const hasTextChangesOnly = GetTextChangesOnly(this.GetFrameFormat(), false);
    return {
      ...(hasTextChangesOnly === undefined ? {} : { hasTextChangesOnly }),
      ...(size === undefined ? {} : { frameSize: size.Clone() }),
      ...(split === undefined ? {} : { rowSplit: split.Clone() }),
    };
  }
  /** Replaces direct row values at the explicit builder boundary. @param value - New authored values. @returns Nothing. */
  public SetFormat(value: SwTableLineFormatValue): void {
    const format = this.ClaimFrameFormat();
    format.ResetAllFormatAttr();
    if (value.frameSize !== undefined) format.SetFormatAttr(value.frameSize);
    if (value.rowSplit !== undefined) format.SetFormatAttr(value.rowSplit);
    if (value.hasTextChangesOnly !== undefined)
      format.SetFormatAttr(new SvxPrintItem(RES_PRINT, value.hasTextChangesOnly));
  }
  /** Reads an independent effective native row split, including the inherited true default. @returns Concrete item. */
  public GetRowSplit(): SwFormatRowSplit {
    return this.GetFrameFormat().GetRowSplit().Clone();
  }
  /** Reads complete independent native frame size, including inherited defaults. @returns Concrete item. */
  public GetFrameSize(): SwFormatFrameSize {
    return this.GetFrameFormat().GetFrameSize().Clone();
  }

  /** Adds a cell to this row. @param box - Canonical cell. @param index - Native insertion coordinate. @returns Nothing. */
  public AddBox(box: SwTableBox, index = this.boxes.length): void {
    box.SetUpper(this);
    this.boxes.splice(index, 0, box);
  }

  /** Removes one connected original box during native history. @param box - Actual box. @returns Nothing. */
  public RemoveBox(box: SwTableBox): void {
    const index = this.boxes.indexOf(box);
    if (index < 0) throw new Error("Writer table box is not connected.");
    this.boxes.splice(index, 1);
  }

  /** Returns ordered cells. @returns Cell view. */
  public GetTabBoxes(): readonly SwTableBox[] {
    return this.boxes;
  }
}

/** Converts a native 0-based table column to its mixed-case base-52 name. @param column - Native grid index. @returns Writer column name. */
export function sw_GetTableBoxColStr(column: number): string {
  let name = "";
  let index = column & 0xffff;
  for (;;) {
    const digit = index % 52;
    name = String.fromCharCode(digit < 26 ? 65 + digit : 97 + digit - 26) + name;
    if (index === digit) return name;
    index = (index - digit) / 52 - 1;
  }
}
