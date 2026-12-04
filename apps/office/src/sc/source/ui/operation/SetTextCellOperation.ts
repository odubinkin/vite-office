/** @fileoverview Shared single-cell history for the native SetString and SetTextEdit operations. */
import type { EditTextObjectConstReference } from "../../../../editeng/inc/editobj";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { ScAddress, ScRange } from "../../../inc/address";
import { ScCellValue } from "../../../inc/cellvalue";
import { HasAttrFlags } from "../../../inc/global";
import { ScSetStringParam } from "../../core/tool/stringutil";
import type { ScDocFunc } from "../docshell/docfunc";
import type { ScDocShell } from "../docshell/docsh";
import { ScUndoSetCell } from "../undo/undocell";
import { Operation, OperationType } from "./Operation";

/** Native operation kind and corresponding borrowed content. */
type TextContent =
  | { kind: OperationType.SetString; value: OUStringConstReference }
  | { kind: OperationType.SetTextEdit; value: EditTextObjectConstReference };

/** Writes native literal or owned edit text with the original cell-content undo. */
export class SetTextCellOperation extends Operation {
  /** Borrows the source content until the operation runs. @param func - Native dispatcher. @param shell - Target shell. @param target - Cell address. @param content - Source string or rich text. @param api - API invocation. @returns Operation. */
  constructor(
    private readonly func: ScDocFunc,
    private readonly shell: ScDocShell,
    private readonly target: ScAddress,
    private readonly content: TextContent,
    api: boolean,
  ) {
    super(content.kind, true, api);
  }

  /** Writes the original cell type and records a pair of native content snapshots. @returns Whether the cell can be written. */
  protected override runImplementation(): boolean {
    const doc = this.shell.GetDocument();
    const position = new ScAddress(this.target);
    if (!doc.FetchTable(position.Tab()) || !doc.ValidColRow(position.Col(), position.Row()))
      return false;
    const range = new ScRange(position);
    const height = doc.HasAttrib(range, HasAttrFlags.NeedHeight);
    const before = new ScCellValue(doc.GetRefCellValue(position));
    if (this.content.kind === OperationType.SetString) {
      const parameter = new ScSetStringParam();
      parameter.setTextInput();
      doc.SetString(position, this.content.value, parameter);
    } else doc.SetEditText(position, this.content.value.Clone());

    const after = new ScCellValue(doc.GetRefCellValue(position));
    this.shell
      .GetUndoManager()
      .AddUndoAction(new ScUndoSetCell(this.shell, position, before, after));
    if (height) this.func.AdjustRowHeight(range, true, this.mbApi);
    this.shell.SetDocumentModified();
    this.shell.ResolveSpilledOutputs();
    return true;
  }
}
