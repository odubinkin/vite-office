/** @fileoverview Original ScFormulaCell insert/delete reference update and deferred recalculation. */
import { OpCode } from "../../../../formula/inc/opcode";
import { StackVar, type FormulaToken } from "../../../../formula/inc/token";
import { ScAddress } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { CellType, UpdateRefMode } from "../../../inc/global";
import type { RefUpdateContext } from "../../../inc/refupdatecontext";
import { ScDoubleRefToken, ScSingleRefToken } from "../../../inc/token";
import { ScFormulaCell } from "./formulacell";

/** Reference needs no name-specific handling, has a relative single reference, or requires range recompilation. */
export enum RelNameRef {
  NONE,
  SINGLE,
  DOUBLE,
}

/** Looks for relative names in the actual compiled reference operands. @param this - Formula owner. @returns Native relative-name category. */
export function HasRelNameReference(this: ScFormulaCell): RelNameRef {
  let result = RelNameRef.NONE;
  for (const token of this.GetCode().RPNTokens()) {
    if (token.GetType() === StackVar.svSingleRef) {
      if ((token as ScSingleRefToken).GetSingleRef().IsRelName()) result = RelNameRef.SINGLE;
    } else if (token.GetType() === StackVar.svDoubleRef) {
      const ref = (token as ScDoubleRefToken).GetDoubleRef();
      if (ref.Ref1.IsRelName() || ref.Ref2.IsRelName()) return RelNameRef.DOUBLE;
    }
  }
  return result;
}

/** Updates only physical position for a formula inside the shifted range. @param this - Actual formula. @param context - Native operation. @returns Whether the formula moved. */
export function UpdatePosOnShift(this: ScFormulaCell, context: RefUpdateContext): boolean {
  const { mnColDelta: dx, mnRowDelta: dy, mnTabDelta: dz } = context;
  if (
    context.meMode !== UpdateRefMode.URM_INSDEL ||
    !(dx || dy || dz) ||
    !context.maRange.Contains(this.aPos)
  )
    return false;
  if (!this.aPos.Move(dx, dy, dz, new ScAddress(), context.mrDoc))
    throw new Error("Can't move ScFormulaCell");
  return true;
}

/** Tests whether insertion touches a defined or implicit label's data start. @param context - Actual shift. @param position - Destination position. @param tokens - Actual code tokens. @returns Whether to recompile labels. */
function checkCompileColRowName(
  context: RefUpdateContext,
  position: ScAddress,
  tokens: Iterable<FormulaToken>,
): boolean {
  const { mnColDelta: dx, mnRowDelta: dy, mrDoc: doc } = context;
  if (dx <= 0 && dy <= 0) return false;
  for (const token of tokens) {
    if (token.GetOpCode() !== OpCode.ocColRowName) continue;
    const ref = (token as ScSingleRefToken).GetSingleRef();
    const address = ref.toAbs(doc, position);
    if (dy > 0 && ref.IsColRel()) {
      const pair = doc.GetColNameRanges().Find(address);
      const first = pair ? pair.GetRange(1).aStart.Row() : address.Row() + 1;
      if (first === context.maRange.aStart.Row()) return true;
    }
    if (dx > 0 && ref.IsRowRel()) {
      const pair = doc.GetRowNameRanges().Find(address);
      const first = pair ? pair.GetRange(1).aStart.Col() : address.Col() + 1;
      if (first === context.maRange.aStart.Col()) return true;
    }
  }
  return false;
}

/** Updates a single formula and prepares listener rebuild and delayed dirtying in the document phase. @param this - Actual formula. @param context - Native operation. @param undo - Optional reference undo document. @param undoPosition - Optional snapshot position. @returns Whether the cell state changed. */
export function UpdateReferenceOnShift(
  this: ScFormulaCell,
  context: RefUpdateContext,
  undo: ScDocument | null,
  undoPosition: ScAddress | null,
): boolean {
  if (context.meMode !== UpdateRefMode.URM_INSDEL) return false;
  const oldPosition = new ScAddress(this.aPos);
  const moved = this.UpdatePosOnShift(context);
  const code = this.GetCode();
  const hasLabel = [...code.Tokens()].some(
    /** Matches an actual column or row label operand. @param token - Formula operand. @returns Whether a label. */
    (token) => token.GetOpCode() === OpCode.ocColRowName,
  );
  const hasRefs = hasLabel || code.HasReferences();
  const inDeleteUndo = hasRefs && (this.GetDocument().GetChangeTrack()?.IsInDeleteUndo() ?? false);
  let onMove = code.IsRecalcModeOnRefMove();
  if (!hasRefs && !onMove) return moved;

  const oldCode = undo ? code.Clone() : null;
  const result = hasRefs ? code.AdjustReferenceOnShift(context, oldPosition) : null;
  const valueChanged = result?.mbValueChanged ?? false;
  const refModified = result?.mbReferenceModified ?? false;
  let recompile = this["bCompile"] || (result?.mbNameModified ?? false);
  if (onMove) onMove = valueChanged || moved || refModified;
  let newListening = false;
  if (hasRefs) {
    if (hasLabel && !recompile)
      recompile = checkCompileColRowName(context, this.aPos, code.Tokens());
    const relName = recompile ? RelNameRef.NONE : this.HasRelNameReference();
    recompile ||= relName === RelNameRef.DOUBLE;
    newListening =
      refModified || recompile || (valueChanged && inDeleteUndo) || relName !== RelNameRef.NONE;
    if (newListening) this.EndListeningTo(this.GetDocument(), oldCode, oldPosition);
  }
  let needDirty = valueChanged || recompile || onMove;
  if (undo && oldCode && (valueChanged || onMove)) {
    const at = undoPosition ?? oldPosition;
    if (undo.GetCellType(at) !== CellType.CELLTYPE_FORMULA) {
      const cell = new ScFormulaCell(undo, at, oldCode, this["eTempGrammar"], this.GetMatrixFlag());
      cell.SetResultToken(null);
      undo.SetFormulaCell(at, cell);
    }
  }
  this["bCompile"] ||= recompile;
  if (this["bCompile"]) {
    this.CompileTokenArray(newListening);
    needDirty = true;
  }
  if (!inDeleteUndo && newListening) this.SetNeedsListening(true);
  if (needDirty) this.SetNeedsDirty(true);
  return moved || valueChanged || refModified;
}
