/** @fileoverview Scalar/local-reference formula cells with native shared-code ownership, reference subscriptions and logical tracking. Iterative cycles and localized formatting remain unsupported. */
import { MatrixRange } from "./documen4.spill";
import { DeleteValidCircleAt } from "../tool/detfunc";
import {
  SvtListener,
  type SvtDyingHint,
  type SvtQueryBase,
} from "../../../../svl/source/notify/listener";
import { ScGlobal } from "../../../inc/global";
import { SfxHint, SfxHintId } from "../../../../svl/inc/hint";
import {
  ScSingleRefToken,
  ScDoubleRefToken,
  ScEmptyCellToken,
  ScMatrixCellResultToken,
} from "../../../inc/token";
import {
  StackVar,
  FormulaDoubleToken,
  FormulaStringToken,
  type FormulaToken,
} from "../../../../formula/inc/token";
import { SharedString, type SharedStringConstReference } from "../../../../svl/inc/sharedstring";
import { UpdateGrow } from "./formulacell.grow";
import type { OUStringConstReference } from "../../../../sal/inc/rtl/ustring";
import { FormulaGrammar, type Grammar } from "../../../../formula/inc/grammar";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { ScCompiler } from "../../../inc/compiler";
import { ScInterpreter } from "../inc/interpre";
import { ScMatrix } from "../tool/scmatrix";
import { ScFormulaResult, type FormulaResultNumber } from "../../../inc/formularesult";
import { HasRefListExpressibleAsOneReference } from "./formulacell.references";
import { ScTokenArray } from "../../../inc/tokenarray";
import { UpdateRefMode, CellType } from "../../../inc/global";
import type { RefUpdateContext } from "../../../inc/refupdatecontext";
import { ScAddress, BCA_LISTEN_ALWAYS, type ScRange } from "../../../inc/address";
import { StartListeningContext, EndListeningContext } from "../../../inc/listenercontext";
import type { ScDocument } from "../../../inc/document";
import { FormulaResultValue } from "../../../inc/formularesult";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { unicode, text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { ScConstMatrixRef } from "../../../inc/types";
import { CompareFormulaGroupTokens, CompareState, ScFormulaCellGroup } from "./formulacellgroup";
import { SV_COUNTRY_LANGUAGE_OFFSET, SvNumFormatType } from "../../../../svl/inc/zforlist";
import { OpCode } from "../../../../formula/inc/opcode";
import { SC_LISTENER_QUERY_FORMULA_GROUP_POS } from "../../../inc/listenerqueryids";
import { RefQueryFormulaGroup } from "../../../inc/listenerquery";
import { GetMatrixEdge, type MatrixEdgeCache } from "./formulacell.matrix";
import type { MatrixEdge } from "../../../inc/types";
import { TransposeReference } from "./formulacell.transpose";
import { HasRelNameReference, UpdatePosOnShift, UpdateReferenceOnShift } from "./formulacell.shift";
import { AdjustCopiedNames } from "./document10.copy-names";
import { ReadjustAbsolute3DReferences, ReinternStrings } from "../tool/token.clone-reference";
export { CompareState } from "./formulacellgroup";

/** Original formula-cell matrix discriminator for scalar cells, masters and references. */
export enum ScMatrixMode {
  NONE = 0,
  Formula = 1,
  Reference = 2,
}

/** Formula content is stored as actual code/RPN tokens with the existing result owner. */
export class ScFormulaCell extends SvtListener<SfxHint> {
  /** Rotates references in a copy held by the native transposed clipboard. */
  TransposeReference = TransposeReference;
  /** Updates only the formula position when a structural range includes it. */
  UpdatePosOnShift = UpdatePosOnShift;
  /** Updates a formula before its underlying storage moves. */
  UpdateReferenceOnShift = UpdateReferenceOnShift;
  /** Classifies compiled references originating in relative names. */
  HasRelNameReference = HasRelNameReference;
  static readonly NotEqual = CompareState.NotEqual;
  static readonly EqualInvariant = CompareState.EqualInvariant;
  static readonly EqualRelativeRef = CompareState.EqualRelativeRef;
  private mxGroup: ScFormulaCellGroup | null = null;
  private pPrevious: ScFormulaCell | null = null;
  private pNext: ScFormulaCell | null = null;
  private pPreviousTrack: ScFormulaCell | null = null;
  private pNextTrack: ScFormulaCell | null = null;
  private bRunning = false;
  private pCode: ScTokenArray;
  private readonly aResult: ScFormulaResult;
  private readonly rDocument: ScDocument;
  private readonly eTempGrammar: Grammar;
  private cMatrixFlag: ScMatrixMode = ScMatrixMode.NONE;
  private bDirty = true;
  private mbPostponedDirty = false;
  private bSpilled = false;
  private bCompile = false;
  private bChanged = false;
  private bNeedListening = false;
  private bInChangeTrack = false;
  private mbNeedsNumberFormat = false;
  private mbAllowNumberFormatChange = false;
  private nFormatType: SvNumFormatType = SvNumFormatType.NUMBER;
  readonly aPos: ScAddress;
  UpdateGrow = UpdateGrow;
  /** Original explicit format request also enables later result-format changes. @param value - Requested state. @returns Nothing. */
  SetNeedNumberFormat(value: boolean): void {
    this.mbAllowNumberFormatChange = value;
    this.mbNeedsNumberFormat = this.mbAllowNumberFormatChange;
  }
  /** Original copy/adoption metadata query. @returns Pending format request. */
  NeedsNumberFormat(): boolean {
    return this.mbNeedsNumberFormat;
  }
  /** Original explicit recompilation flag setter. @param value - Compile state. @returns Nothing. */
  SetCompile(value: boolean): void {
    this.bCompile = value;
  }
  /** Compiles pending formulas and optionally names in a copied column. @param forceIfNameInUse - Native force-name option. @returns Nothing. */
  UpdateCompile(forceIfNameInUse = false): void {
    if (forceIfNameInUse && !this.bCompile) this.bCompile = this.pCode.HasNameOrColRowName();
    if (this.bCompile) this.pCode.SetCodeError(FormulaError.NONE);
    this.CompileTokenArray();
  }
  /** Original changed flag query. @returns Changed state. */
  IsChanged(): boolean {
    return this.bChanged;
  }
  /** Original changed flag setter. @param value - Changed state. @returns Nothing. */
  SetChanged(value: boolean): void {
    this.bChanged = value;
  }
  /** Original formula-result token assignment;the real result owner retains token lifetime. @param token - Result token or null. @returns Nothing. */
  SetResultToken(token: FormulaToken | null): void {
    this.aResult.SetToken(token);
  }
  /** Original cached numeric result assignment without changing dirty state. @param value - Cached result. @returns Nothing. */
  SetResultDouble(value: number): void {
    this.aResult.SetDouble(value);
  }
  /** Installs the native hybrid numeric cache. @param value - Cached number. @returns Nothing. */
  SetHybridDouble(value: number): void {
    this.aResult.SetHybridDouble(value);
  }
  /** Keeps a hybrid numeric zero displayed as an empty string until interpretation. @returns Nothing. */
  SetHybridEmptyDisplayedAsString(): void {
    this.aResult.SetHybridEmptyDisplayedAsString();
  }

  /** Clears the represented native dirty state after importing a trusted formula result. @returns Nothing. */
  ResetDirty(): void {
    this.mbPostponedDirty = this.bDirty = false;
  }
  /** Original cached hybrid-string assignment without changing dirty/listening state. @param value - Actual shared string. @returns Nothing. */
  SetHybridString(value: SharedStringConstReference): void {
    this.aResult.SetHybridString(value);
  }
  /** Original normal source recompilation over the same actual formula owner. Shared/named/formatter services retain their existing explicit boundaries. @param formula - Source formula. @param noListening - Native listener suppression. @param grammar - Original input grammar. @returns Nothing. */
  Compile(formula: OUStringConstReference, noListening: boolean, grammar: Grammar): void {
    if (this.rDocument.IsClipOrUndo()) return;
    const inTree = this.rDocument.IsInFormulaTree(this);
    if (inTree) this.rDocument.RemoveFromFormulaTree(this);
    if (this.mxGroup) throw new Error("Compile requires an unshared formula cell");
    this.pCode.Clear();
    const scanner = new ScCompiler(this.rDocument, this.aPos, grammar);
    this.pCode = scanner.CompileString(formula);
    if (this.pCode.GetCodeError() === FormulaError.NONE) {
      const hybrid = this.aResult.GetHybridFormula();
      try {
        if (!this.pCode.GetLen() && !hybrid.isEmpty() && text(formula) === text(hybrid)) {
          const bad = text(formula).startsWith("=") ? text(formula).slice(1) : text(formula),
            value = unicode(bad);
          try {
            this.pCode.AddBad(value);
          } finally {
            value.dispose();
          }
        }
      } finally {
        hybrid.dispose();
      }
      this.bCompile = true;
      this.CompileTokenArray(noListening);
    } else this.bChanged = true;
    if (inTree) this.rDocument.PutInFormulaTree(this);
  }
  /** Original token recompilation keeps formula-tree membership and suppresses listeners while inserting. @param noListening - Original default false. @returns Nothing. */
  CompileTokenArray(noListening = false): void {
    const hybrid = this.aResult.GetHybridFormula();
    try {
      if (!this.pCode.GetLen() && !hybrid.isEmpty()) {
        this.Compile(hybrid, noListening, this.eTempGrammar);
        return;
      }
    } finally {
      hybrid.dispose();
    }
    if (
      !this.bCompile ||
      this.rDocument.IsClipOrUndo() ||
      this.pCode.GetCodeError() !== FormulaError.NONE
    )
      return;
    const inTree = this.rDocument.IsInFormulaTree(this);
    if (inTree) this.rDocument.RemoveFromFormulaTree(this);
    if (this.rDocument.IsInsertingFromOtherDoc()) noListening = true;
    if (!noListening && this.pCode.GetCodeLen()) this.EndListeningTo(this.rDocument);
    const compiler = new ScCompiler(
      this.rDocument,
      this.aPos,
      this.pCode,
      this.rDocument.GetGrammar(),
      true,
      this.cMatrixFlag !== ScMatrixMode.NONE,
    );
    compiler.CompileTokenArray();
    if (this.pCode.GetCodeError() === FormulaError.NONE) {
      this.nFormatType = compiler.GetNumFormatType();
      this.bChanged = true;
      this.aResult.SetToken(null);
      this.bCompile = false;
      if (this.IsSubTotal()) this.rDocument.AddSubTotalCell(this);
      if (!noListening) this.StartListeningTo(this.rDocument);
    }
    if (inTree) this.rDocument.PutInFormulaTree(this);
  }
  /** Original copy-reference update uses already-relocated compiled offsets;only recalculation/compile/undo metadata is changed. @param context - Actual update values. @param undo - Optional actual undo document. @param undoPosition - Optional source undo position. @returns Native false. */
  UpdateReferenceOnCopy(
    context: RefUpdateContext,
    undo: ScDocument | null,
    undoPosition: ScAddress | null,
  ): boolean {
    if (context.meMode !== UpdateRefMode.URM_COPY) return false;
    const oldPosition = new ScAddress(this.aPos),
      undoAt = new ScAddress(undoPosition ?? this.aPos);
    if (context.maRange.Contains(this.aPos))
      oldPosition.Set(
        this.aPos.Col() - context.mnColDelta,
        this.aPos.Row() - context.mnRowDelta,
        this.aPos.Tab() - context.mnTabDelta,
      );
    const hasRefs = this.pCode.HasReferences() || this.pCode.HasOpCode(OpCode.ocColRowName);
    let onMove = this.pCode.IsRecalcModeOnRefMove();
    if (!hasRefs && !onMove) return false;
    const oldCode = undo ? this.pCode.Clone() : null;
    if (onMove) onMove = !this.aPos.equals(oldPosition);
    let dirty = onMove;
    if (undo && onMove && undo.GetCellType(undoAt) !== CellType.CELLTYPE_FORMULA) {
      const copy = new ScFormulaCell(
        undo,
        undoAt,
        oldCode as ScTokenArray,
        this.eTempGrammar,
        this.cMatrixFlag,
      );
      copy.SetResultToken(null);
      undo.SetFormulaCell(undoAt, copy);
    }
    if (this.bCompile) {
      this.CompileTokenArray();
      dirty = true;
    }
    if (dirty) {
      const old = this.rDocument.GetAutoCalc();
      this.rDocument.SetAutoCalc(false);
      try {
        this.SetDirty();
      } finally {
        this.rDocument.SetAutoCalc(old);
      }
    }
    return false;
  }
  /** Updates a moved formula or one that refers to moved cells, retaining the original listening and reference undo boundaries. @param context - Native move context. @param undo - Outside-destination reference snapshot. @param undoPosition - Optional original snapshot address. @returns Whether referenced cells changed. */
  private UpdateReferenceOnMove(
    context: RefUpdateContext,
    undo: ScDocument | null,
    undoPosition: ScAddress | null,
  ): boolean {
    const doc = this.rDocument;
    const moved = context.maRange.Contains(this.aPos);
    const oldPosition = new ScAddress(this.aPos);
    if (moved)
      oldPosition.Set(
        oldPosition.Col() - context.mnColDelta,
        oldPosition.Row() - context.mnRowDelta,
        oldPosition.Tab() - context.mnTabDelta,
      );
    const hasReferences = this.pCode.HasReferences();
    const recalcOnMove = this.pCode.IsRecalcModeOnRefMove();
    if (!hasReferences && !recalcOnMove) return false;

    const previous = this.pCode;
    const adjusted = previous.Clone();
    const result = adjusted.AdjustReferenceOnMove(context, oldPosition, this.aPos);
    const dirty = result.mbReferenceModified || result.mbValueChanged || (recalcOnMove && moved);
    if (!dirty && !moved) return false;
    if (undo && !moved) {
      const at = undoPosition ?? this.aPos;
      if (undo.GetCellType(at) !== CellType.CELLTYPE_FORMULA) {
        const cell = new ScFormulaCell(
          undo,
          at,
          previous.Clone(),
          this.eTempGrammar,
          this.cMatrixFlag,
        );
        cell.SetResultToken(null);
        undo.SetFormulaCell(at, cell);
      }
    }
    if (!moved && hasReferences) this.EndListeningTo(doc);
    this.pCode = adjusted;
    if (moved) this.SetNeedsListening(true);
    else if (hasReferences) this.StartListeningTo(doc);
    this.SetDirty();
    return dirty;
  }

  /** Original clipboard/shared-top guards and mode dispatch;shift/move engines remain explicit unported boundaries. @param context - Native context. @param undo - Optional actual undo document. @param undoPosition - Optional actual undo coordinate. @returns Native update flag. */
  UpdateReference(
    context: RefUpdateContext,
    undo: ScDocument | null = null,
    undoPosition: ScAddress | null = null,
  ): boolean {
    if (this.rDocument.IsClipOrUndo()) return false;
    if (this.mxGroup && this.mxGroup.mpTopCell !== this) {
      return context.meMode === UpdateRefMode.URM_INSDEL && this.UpdatePosOnShift(context);
    }
    if (context.meMode === UpdateRefMode.URM_COPY)
      return this.UpdateReferenceOnCopy(context, undo, undoPosition);
    if (context.meMode === UpdateRefMode.URM_MOVE)
      return this.UpdateReferenceOnMove(context, undo, undoPosition);
    if (context.meMode === UpdateRefMode.URM_INSDEL)
      return this.UpdateReferenceOnShift(context, undo, undoPosition);
    return false;
  }
  /** Original empty formula owner; no source compilation or dirty flag. @param rDocument - Actual document. @param position - Cell position. @returns Cell. */
  constructor(rDocument: ScDocument, position: ScAddress);
  /** Compiles numeric/local-reference source. @param rDocument - Document. @param position - Cell. @param formula - Source or owned tokens. @param grammar - Source grammar. @returns Cell. */
  constructor(
    rDocument: ScDocument,
    position: ScAddress,
    formula: OUStringConstReference | ScTokenArray | ScFormulaCellGroup,
    grammar?: Grammar, // eslint-disable-line @typescript-eslint/unified-signatures -- Native empty and compiling constructors differ.
  );
  /** Original explicit matrix-mode value for source/precompiled token constructors;matrix evaluation/compilation services remain unported. @param rDocument - Document. @param position - Position. @param formula - Source or owned code. @param grammar - Source grammar. @param matrixMode - Native mode. @returns Cell. */
  constructor(
    rDocument: ScDocument,
    position: ScAddress,
    formula: OUStringConstReference | ScTokenArray,
    grammar: Grammar,
    matrixMode: ScMatrixMode,
  );
  /** Original copy constructor used by Clone across formula and document owners. @param source - Copied cell. @param rDocument - Original document. @param position - Original position. @returns Cell. */
  constructor(source: ScFormulaCell, rDocument: ScDocument, position: ScAddress);
  /** Binds native ordinary and copy constructor families. @param documentOrCell - Document or source cell. @param positionOrDocument - Position or original document. @param formulaOrPosition - Formula or copied position. @param grammar - Ordinary input grammar. @param matrixMode - Original mode for non-group constructors. @returns Cell. */
  constructor(
    documentOrCell: ScDocument | ScFormulaCell,
    positionOrDocument: ScAddress | ScDocument,
    formulaOrPosition?: OUStringConstReference | ScTokenArray | ScFormulaCellGroup | ScAddress,
    grammar: Grammar = FormulaGrammar.Grammar.GRAM_DEFAULT,
    matrixMode: ScMatrixMode = ScMatrixMode.NONE,
  ) {
    super();
    if (documentOrCell instanceof ScFormulaCell) {
      const source = documentOrCell,
        doc = positionOrDocument as ScDocument,
        pos = formulaOrPosition as ScAddress;
      const foreign = doc.GetPool() !== source.rDocument.GetPool();
      this.rDocument = doc;
      this.cMatrixFlag = source.cMatrixFlag;
      this.bSpilled = source.bSpilled;
      this.aPos = new ScAddress(pos);
      this.eTempGrammar = source.eTempGrammar;
      this.nFormatType = source.nFormatType;
      this.mbNeedsNumberFormat = source.mbNeedsNumberFormat;
      this.pCode = source.pCode.Clone();
      this.aResult = new ScFormulaResult(source.aResult);
      this.bDirty = source.bDirty;
      this.bCompile = source.bCompile;
      this.bChanged = source.bChanged;
      const compile =
        this.pCode.GetCodeError() !== FormulaError.NONE &&
        !doc.IsClipboard() &&
        this.pCode.GetLen() !== 0;
      if (compile) {
        this.pCode.SetCodeError(FormulaError.NONE);
        this.bCompile = true;
      }
      if (!doc.IsClipOrUndo() || doc.IsUndo()) {
        if (foreign && AdjustCopiedNames(this.pCode, source.rDocument, doc, source.aPos, this.aPos))
          this.bCompile = true;
        if (foreign && ReadjustAbsolute3DReferences(this.pCode, source.rDocument, doc, source.aPos))
          this.bCompile = true;
        this.pCode.AdjustAbsoluteRefs(source.rDocument, source.aPos, this.aPos, foreign);
      }
      if (!doc.IsClipOrUndo() && foreign) {
        this.pCode.mxSheetLimits = doc.GetSheetLimits();
        ReinternStrings(this.pCode, doc);
      }
      // Clipboard and undo copies retain reference flags until the native insertion/update phase.
      const cut =
        source.rDocument.IsClipboard() &&
        source.rDocument.GetPool() === doc.GetPool() &&
        source.rDocument.GetClipParam().mbCutMode;
      if (!doc.IsClipOrUndo() && !cut) this.pCode.AdjustReferenceOnCopy(this.aPos);
      if (this.bCompile) {
        const compileLater =
          source.rDocument.IsClipboard() &&
          (this.pCode.HasOpCode(OpCode.ocRange) ||
            this.pCode.HasOpCode(OpCode.ocColRowName) ||
            this.pCode.HasOpCode(OpCode.ocTableRef));
        if (!compileLater) this.CompileTokenArray(true);
      }
    } else {
      this.rDocument = documentOrCell;
      this.aPos = new ScAddress(positionOrDocument as ScAddress);
      this.eTempGrammar = grammar;
      this.aResult = new ScFormulaResult();
      if (formulaOrPosition === undefined) {
        this.bDirty = false;
        this.pCode = new ScTokenArray(this.rDocument);
        return;
      }
      if (formulaOrPosition instanceof ScFormulaCellGroup) {
        this.mxGroup = formulaOrPosition;
        this.nFormatType = formulaOrPosition.mnFormatType;
        this.pCode = formulaOrPosition.mpCode ?? new ScTokenArray(this.rDocument);
        if (this.IsSubTotal()) this.rDocument.AddSubTotalCell(this);
        return;
      }
      this.cMatrixFlag = matrixMode;
      const formula = formulaOrPosition as OUStringConstReference | ScTokenArray;
      if (formula instanceof ScTokenArray) {
        this.pCode = formula;
        this.pCode.Finalize();
        if (
          this.pCode.GetLen() &&
          this.pCode.GetCodeError() === FormulaError.NONE &&
          !this.pCode.GetCodeLen()
        ) {
          const compiler = new ScCompiler(
            this.rDocument,
            this.aPos,
            this.pCode,
            this.eTempGrammar,
            true,
            this.cMatrixFlag !== ScMatrixMode.NONE,
          );
          compiler.CompileTokenArray();
          this.nFormatType = compiler.GetNumFormatType();
        }
        this.pCode.GenHash();
      } else {
        this.pCode = new ScTokenArray(this.rDocument);
        this.Compile(formula, true, this.eTempGrammar);
      }
    }
    if (this.IsSubTotal()) this.rDocument.AddSubTotalCell(this);
  }
  /** Original default and relocated Clone delegate to the native copy constructor without starting listeners. @param position - Optional original relocated-clone argument. @returns Owned formula copy. */
  Clone(position: ScAddress = this.aPos): ScFormulaCell {
    return new ScFormulaCell(this, this.rDocument, position);
  }
  /** Serializes real source-order tokens without evaluating the cell or caching a second formula model. @param grammar - Explicit serialization grammar. @returns Formula with native leading equals. */
  GetFormula(grammar: Grammar): OUString {
    if (this.pCode.GetCodeError() !== FormulaError.NONE && !this.pCode.GetLen())
      return ScGlobal.GetErrorString(this.pCode.GetCodeError());
    const output = new OUString();
    try {
      let emit = true;
      if (this.cMatrixFlag === ScMatrixMode.Reference) {
        const reference = Array.from(this.pCode.RPNTokens()).find(
          /** The represented matrix-reference code uses its real local single reference. @param token - RPN token. @returns Reference. */ (
            token,
          ) => token.GetType() === StackVar.svSingleRef,
        );
        if (reference) {
          const position = (reference as ScSingleRefToken)
            .GetSingleRef()
            .toAbs(this.rDocument, this.aPos);
          const origin = position.IsValid() ? this.rDocument.GetFormulaCell(position) : null;
          if (origin) return origin.GetFormula(grammar);
        } else emit = false;
      }
      if (emit)
        new ScCompiler(this.rDocument, this.aPos, this.pCode, grammar).CreateStringFromTokenArray(
          output,
        );
      const formula = "=" + text(output);
      return unicode(this.cMatrixFlag === ScMatrixMode.NONE ? formula : "{" + formula + "}");
    } finally {
      output.dispose();
    }
  }
  /** Reports an original subtotal or aggregate opcode in the compiled cell. @returns Whether outer subtotals skip this cell. */
  IsSubTotal(): boolean {
    return (
      Boolean(this.mxGroup?.mbSubTotal) ||
      this.pCode.HasOpCodeRPN(OpCode.ocSubTotal) ||
      this.pCode.HasOpCodeRPN(OpCode.ocAggregate)
    );
  }

  /** Borrows the actual formula token owner. @returns Code. */
  GetCode(): ScTokenArray {
    return this.pCode;
  }
  /** Original hash query delegates to the actual borrowed code owner. @returns Native64-bit hash. */
  GetHash(): bigint {
    return this.pCode.GetHash();
  }
  /** Original native format metadata is separate from displayed cell formatting. @returns Format flags. */
  GetFormatType(): SvNumFormatType {
    return this.nFormatType;
  }
  /** Original matrix-mode query reads the actual cell member. @returns Mode. */
  GetMatrixFlag(): ScMatrixMode {
    return this.cMatrixFlag;
  }
  /** Stores the declared geometry on the original matrix formula result. @param columns - Width. @param rows - Height. @returns Nothing. */
  SetMatColsRows(columns: number, rows: number): void {
    const token = this.aResult.GetMatrixFormulaCellToken();
    if (token) token.SetMatColsRows(columns, rows);
    else this.aResult.SetMatrix(columns, rows, null, null);
  }
  /** Reads declared dimensions without interpreting the matrix. @returns Geometry or undefined. */
  GetMatColsRows(): readonly [number, number] | undefined {
    if (this.cMatrixFlag !== ScMatrixMode.Formula) return undefined;
    const token = this.aResult.GetMatrixFormulaCellToken();
    return token ? [token.GetMatCols(), token.GetMatRows()] : undefined;
  }
  /** Resolves the matrix origin from the actual reference token. @returns Origin or undefined. */
  GetMatrixOrigin(): ScAddress | undefined {
    if (this.cMatrixFlag === ScMatrixMode.Formula) return new ScAddress(this.aPos);
    if (this.cMatrixFlag !== ScMatrixMode.Reference) return undefined;
    for (const token of this.pCode.RPNTokens())
      if (token instanceof ScSingleRefToken && token.GetOpCode() === OpCode.ocMatRef) {
        const origin = token.GetSingleRef().toAbs(this.rDocument, this.aPos);
        return origin.IsValid() ? origin : undefined;
      }
    return undefined;
  }
  /** Gets native edge flags from the original position and scan cache. @param cache - Operation-owned array geometry. @returns Boundary flags. */
  GetMatrixEdge(cache: MatrixEdgeCache): MatrixEdge {
    return GetMatrixEdge(this.rDocument, this.aPos, this, cache);
  }
  /** Borrows the calculated result matrix through the actual result owner. @returns Matrix or null. */
  GetMatrix(): ScConstMatrixRef {
    this.MaybeInterpret();
    return this.aResult.GetMatrix();
  }
  /** Reads the evaluated array dimensions before the view decides whether to expand. @returns Columns and rows or zero for scalar results. */
  GetResultDimensions(): readonly [number, number] {
    const matrix = this.GetMatrix();
    if (!matrix || this.pCode.GetCodeError() !== FormulaError.NONE) return [0, 0];
    const size = { column: 0, row: 0 };
    matrix.GetDimensions(size);
    return [size.column, this.pCode.IsHyperLink() ? 1 : size.row];
  }
  /** Records a spill error and retains only the master geometry. @returns Nothing. */
  MarkAsSpilled(): void {
    this.bSpilled = true;
    this.SetMatColsRows(1, 1);
    this.rDocument.matrixSpills.expanded.delete(this);
    if (!this.rDocument.IsClipOrUndo()) this.rDocument.matrixSpills.spilled.add(this);
    this.SetMatrixCachedResult(null, FormulaError.Spill);
  }
  /** Reports the original tracked spill state. @returns Whether the result is blocked. */
  IsSpilled(): boolean {
    return this.bSpilled;
  }
  /** Checks the newly calculated dimensions and queues materialization outside interpreter traversal. @returns Nothing. */
  private CheckMatrixSpill(): void {
    if (!this.bSpilled || this.rDocument.GetFormulaCell(this.aPos) !== this) return;
    const matrix = this.aResult.GetMatrix();
    const declared = this.GetMatColsRows();
    if (matrix && declared) {
      const size = { column: 0, row: 0 };
      matrix.GetDimensions(size);
      const [cols, rows] = declared;
      const range = MatrixRange(this.aPos, [size.column, size.row]);
      if (
        (size.column > cols || size.row > rows) &&
        (!this.rDocument.ValidColRow(range.aEnd.Col(), range.aEnd.Row()) ||
          this.rDocument.IsMatrixSpillBlocked(range, cols, rows))
      ) {
        this.aResult.SetResultError(FormulaError.Spill);
        return;
      }
      this.rDocument.matrixSpills.MarkPendingMatrixResize(this, [size.column, size.row]);
    }
    this.bSpilled = false;
    this.rDocument.matrixSpills.spilled.delete(this);
  }
  /** Checks recursive access to a matrix master. @returns Whether interpreting. */
  IsRunning(): boolean {
    return this.bRunning;
  }
  /** Installs one trusted matrix cache without losing master geometry. @param value - Cached number, string or empty display. @param error - Cached formula error. @returns Nothing. */
  SetMatrixCachedResult(value: number | string | null, error = FormulaError.NONE): void {
    if (error !== FormulaError.NONE) this.aResult.SetResultError(error);
    else {
      let token: FormulaToken;
      if (typeof value === "number") token = new FormulaDoubleToken(value);
      else if (value === null) token = new ScEmptyCellToken(false, true);
      else {
        const string = unicode(value);
        const shared = this.rDocument.GetSharedStringPool().intern(string);
        try {
          token = new FormulaStringToken(shared);
        } finally {
          shared.dispose();
          string.dispose();
        }
      }
      const dimensions = this.GetMatColsRows();
      this.aResult.SetToken(
        dimensions && value !== null
          ? new ScMatrixCellResultToken(new ScMatrix(...dimensions), token)
          : token,
      );
    }
    this.ResetDirty();
  }
  /** Original borrowed owning document. @returns Actual document. */
  GetDocument(): ScDocument {
    return this.rDocument;
  }
  /** Original group creation moves the token-array value into the group and redirects the borrowed cell code pointer. @param length - Group length. @param invariant - Original caller's invariance result. @returns Actual group or null when already shared. */
  CreateCellGroup(length: number, invariant: boolean): ScFormulaCellGroup | null {
    if (this.mxGroup) return null;
    this.mxGroup = new ScFormulaCellGroup();
    this.mxGroup.mpTopCell = this;
    this.mxGroup.mbInvariant = invariant;
    this.mxGroup.mnLength = length;
    this.mxGroup.mpCode = ScTokenArray.move(this.pCode);
    this.pCode = this.mxGroup.mpCode;
    return this.mxGroup;
  }
  /** Original sharing/unsharing redirects real code ownership;leaving a group deep-copies its shared token array. @param group - New group or null. @returns Nothing. */
  SetCellGroup(group: ScFormulaCellGroup | null): void {
    if (!group) {
      if (this.mxGroup) this.pCode = (this.mxGroup.mpCode as ScTokenArray).Clone();
      this.mxGroup = group;
      return;
    }
    this.mxGroup = group;
    this.pCode = group.mpCode as ScTokenArray;
    group.mnWeight = 0;
  }
  /** Original borrowed group reference. @returns Group or null. */
  GetCellGroup(): ScFormulaCellGroup | null {
    return this.mxGroup;
  }
  /** Original group membership query. @returns Shared. */
  IsShared(): boolean {
    return this.mxGroup !== null;
  }
  /** Original top-cell identity query. @returns Shared top. */
  IsSharedTop(): boolean {
    return this.mxGroup !== null && this.mxGroup.mpTopCell === this;
  }
  /** Original group top row assumes an initialized top for a live shared group. @returns Row or minus one for a singleton. */
  GetSharedTopRow(): number {
    return this.mxGroup ? (this.mxGroup.mpTopCell as ScFormulaCell).aPos.Row() : -1;
  }
  /** Original logical group length query. @returns Length or zero. */
  GetSharedLength(): number {
    return this.mxGroup?.mnLength ?? 0;
  }
  /** Original borrowed shared code query. @returns Code or null. */
  GetSharedCode(): ScTokenArray | null {
    return this.mxGroup?.mpCode ?? null;
  }
  /** Original pointer synchronization after the group replaces its code value. @returns Nothing. */
  SyncSharedCode(): void {
    if (this.mxGroup) this.pCode = this.mxGroup.mpCode as ScTokenArray;
  }
  /** Original grouping comparison checks RPN first and lexical references/names second. The original matrix-mode and matrix/external RPN rejections are retained. @param other - Actual neighboring cell. @returns Native comparison classification. */
  CompareByTokenArray(other: ScFormulaCell): CompareState {
    if (this.GetMatrixFlag() !== ScMatrixMode.NONE) return CompareState.NotEqual;
    if (this.GetHash() !== other.GetHash()) return CompareState.NotEqual;
    return CompareFormulaGroupTokens(this.pCode, other.pCode);
  }
  /** Original mutable numeric/no-error query runs lazy interpretation first. @returns Numeric result without a code error. */
  IsValueNoError(): boolean {
    this.MaybeInterpret();
    return this.pCode.GetCodeError() === FormulaError.NONE && this.aResult.IsValueNoError();
  }
  /** Original const overload never interprets. NeedsInterpret uses the existing noniterative, non-table-operation cell profile; those broader owners remain unported. @returns Cached numeric result when interpretation is not needed. */
  IsValueNoErrorConst(): boolean {
    if (this.bDirty && (this.rDocument.GetAutoCalc() || this.cMatrixFlag !== ScMatrixMode.NONE))
      return false;
    return this.pCode.GetCodeError() === FormulaError.NONE && this.aResult.IsValueNoError();
  }
  /** Reports lazy calculation state. @returns Dirty. */
  GetDirty(): boolean {
    return this.bDirty;
  }
  /** Evaluates supported scalar formulas on demand with normal noniterative cycle detection. @returns Nothing. */
  private MaybeInterpret(): void {
    if (this.bDirty && (this.rDocument.GetAutoCalc() || this.cMatrixFlag !== ScMatrixMode.NONE))
      this.Interpret();
  }
  /** Runs the actual interpreter and stores its genuine result token; no display-side evaluation occurs. @returns Whether interpretation ran. */
  Interpret(): boolean {
    if (this.bRunning) {
      this.aResult.SetResultError(FormulaError.CircularReference);
      return false;
    }
    this.bRunning = true;
    const doc = this.rDocument;
    doc.IncInterpretLevel();
    try {
      if (this.pCode.GetCodeError() === FormulaError.NONE) {
        const context = doc.GetNonThreadedContext();
        const interpreter = new ScInterpreter(this, doc, context, this.aPos, this.pCode);
        try {
          interpreter.Interpret();
          this.aResult.SetToken(interpreter.GetResultToken());
          const format = interpreter.GetRetFormatType();
          if (this.mbNeedsNumberFormat) {
            let index = interpreter.GetRetFormatIndex();
            if (format !== SvNumFormatType.TEXT) {
              const formatter = this.rDocument.GetFormatTable();
              if (index % SV_COUNTRY_LANGUAGE_OFFSET === 0)
                index = formatter.GetStandardFormat(index, format, ScGlobal.eLnge);
              if (index % SV_COUNTRY_LANGUAGE_OFFSET !== 0)
                this.rDocument.SetNumberFormat(this.aPos, index);
            }
            this.mbNeedsNumberFormat = false;
            this.nFormatType = format;
          }
          if (format === SvNumFormatType.LOGICAL || this.nFormatType === SvNumFormatType.LOGICAL)
            this.nFormatType = format;
          if (
            this.aResult.IsValue() &&
            interpreter.GetError() === FormulaError.NONE &&
            doc.GetDocOptions().IsCalcAsShown() &&
            this.nFormatType !== SvNumFormatType.DATE &&
            this.nFormatType !== SvNumFormatType.TIME &&
            this.nFormatType !== SvNumFormatType.DATETIME
          ) {
            const key = doc.GetNumberFormat(this.aPos.Col(), this.aPos.Row(), this.aPos.Tab());
            this.aResult.SetDouble(doc.RoundValueAsShown(this.aResult.GetDouble(), key, context));
          }
          this.CheckMatrixSpill();
        } finally {
          interpreter.Dispose();
        }
      }
      this.bDirty = false;
      if (this.rDocument.GetFormulaCell(this.aPos) === this)
        DeleteValidCircleAt(this.rDocument, this.aPos);
      this.pCode.ClearRecalcModeMustAfterImport();
      if (!this.pCode.IsRecalcModeAlways()) this.rDocument.RemoveFromFormulaTree(this);
      return true;
    } finally {
      this.rDocument.DecInterpretLevel();
      this.bRunning = false;
    }
  }
  /** Original non-const GetResult lazily interprets before preferring compiler errors over the actual result owner. @returns Owned native result value. */
  GetResult(): FormulaResultValue {
    this.MaybeInterpret();
    const error = this.pCode.GetCodeError();
    return error !== FormulaError.NONE
      ? new FormulaResultValue(error, FormulaError)
      : this.aResult.GetResult();
  }
  /** Reads native empty-result state after lazy interpretation. @returns Empty. */
  IsEmpty(): boolean {
    this.MaybeInterpret();
    return this.aResult.GetCellResultType() === StackVar.svEmptyCell;
  }
  /** Returns actual string results through the native separate formula API. @returns Borrowed shared value. */
  GetString(): SharedStringConstReference {
    this.MaybeInterpret();
    return this.GetRawString();
  }
  /** Returns empty text on compiler/interpreter errors. @returns Borrowed string. */
  GetRawString(): SharedStringConstReference {
    return this.pCode.GetCodeError() === FormulaError.NONE &&
      this.aResult.GetResultError() === FormulaError.NONE
      ? this.aResult.GetString()
      : SharedString.getEmptyString();
  }
  /** Original deferred-listening flag. @returns Pending. */
  NeedsListening(): boolean {
    return this.bNeedListening;
  }
  /** Original deferred-listening flag setter. @param needed - Pending flag. @returns Nothing. */
  SetNeedsListening(needed: boolean): void {
    this.bNeedListening = needed;
  }
  /** Native change-track membership query. @returns Membership. */
  IsInChangeTrack(): boolean {
    return this.bInChangeTrack;
  }
  /** Sets actual native change-track membership without managing an unported change tracker. @param value - Membership. @returns Nothing. */
  SetInChangeTrack(value: boolean): void {
    this.bInChangeTrack = value;
  }
  /** Resolves the source formula reference list when it constitutes one range. @returns Range if admitted. */
  HasRefListExpressibleAsOneReference(): ScRange | undefined {
    return HasRefListExpressibleAsOneReference(this.rDocument, this.aPos, this.pCode.RPNTokens());
  }
  /** Original ordinary/context subscriptions for the current normal-document local-reference profile. @param target - Actual document or shared cursor context. @returns Nothing. */
  StartListeningTo(target: ScDocument | StartListeningContext): void {
    const context = target instanceof StartListeningContext ? target : null;
    const doc = context ? context.getDoc() : (target as ScDocument);
    this.mxGroup?.endAllGroupListening(doc);
    if (doc.IsClipOrUndo() || doc.GetNoListening() || this.IsInChangeTrack()) return;
    doc.SetDetectiveDirty(true);
    if (this.pCode.IsRecalcModeAlways()) {
      doc.StartListeningArea(BCA_LISTEN_ALWAYS(), false, this);
      this.SetNeedsListening(false);
      return;
    }
    for (const token of this.pCode.RPNTokens())
      if (token.GetType() === StackVar.svSingleRef) {
        const address = (token as ScSingleRefToken).GetSingleRef().toAbs(this.rDocument, this.aPos);
        if (address.IsValid()) {
          if (context) doc.StartListeningCell(context, address, this);
          else doc.StartListeningCell(address, this);
        }
      } else if (token.GetType() === StackVar.svDoubleRef) {
        const range = (token as ScDoubleRefToken).GetDoubleRef().toAbs(doc, this.aPos);
        if (range.IsValid()) doc.StartListeningArea(range, false, this);
      }
    this.SetNeedsListening(false);
  }
  /** Original ordinary/context removal uses previous code and position where supplied. Context purging remains an explicit caller operation. @param target - Actual document or end context. @param oldCode - Ordinary overload's optional previous code. @param oldPosition - Position corresponding to previous code. @returns Nothing. */
  EndListeningTo(
    target: ScDocument | EndListeningContext,
    oldCode: ScTokenArray | null = null,
    oldPosition: ScAddress = this.aPos,
  ): void {
    const context = target instanceof EndListeningContext ? target : null;
    const doc = context ? context.getDoc() : (target as ScDocument);
    this.mxGroup?.endAllGroupListening(doc);
    if (doc.IsClipOrUndo() || this.IsInChangeTrack()) return;
    if (!this.HasBroadcaster()) return;
    doc.SetDetectiveDirty(true);
    const code = context ? (context.getOldCode() ?? this.pCode) : (oldCode ?? this.pCode);
    const position = context
      ? context.getOldPosition(this.aPos)
      : oldCode
        ? oldPosition
        : this.aPos;
    // The document overload checks current code, whereas the context overload checks old code.
    if ((context ? code : this.pCode).IsRecalcModeAlways()) {
      doc.EndListeningArea(BCA_LISTEN_ALWAYS(), false, this);
      return;
    }
    for (const token of code.RPNTokens())
      if (token.GetType() === StackVar.svSingleRef) {
        const address = (token as ScSingleRefToken).GetSingleRef().toAbs(this.rDocument, position);
        if (address.IsValid()) {
          if (context) doc.EndListeningCell(context, address, this);
          else doc.EndListeningCell(address, this);
        }
      } else if (token.GetType() === StackVar.svDoubleRef) {
        const range = (token as ScDoubleRefToken).GetDoubleRef().toAbs(doc, position);
        if (range.IsValid()) doc.EndListeningArea(range, false, this);
      }
  }
  /** Receives native data-change IDs; unrelated and existing browser-lifecycle hints do not dirty formulas. @param hint - Shared opaque hint. @returns Nothing. */
  override Notify(hint: SfxHint | SvtDyingHint): void {
    if (!(hint instanceof SfxHint) || hint.GetId() !== SfxHintId.ScDataChanged) return;
    const force = !this.bDirty;
    this.SetDirtyVar();
    if (
      (force || !this.rDocument.IsInFormulaTree(this) || this.pCode.IsRecalcModeAlways()) &&
      !this.rDocument.IsInFormulaTrack(this)
    )
      this.rDocument.AppendToFormulaTrack(this);
  }
  /** Marks native scalar dirty state without group services. @returns Nothing. */
  SetDirtyVar(): void {
    this.bDirty = true;
    this.mbPostponedDirty = false;
  }
  /** Native marker for invalidation once structural changes and listener setup are complete. @param needed - Requested state. @returns Nothing. */
  SetNeedsDirty(needed: boolean): void {
    this.mbPostponedDirty = needed;
  }
  /** Reads pending structural invalidation without changing dirty state. @returns Pending state. */
  IsPostponedDirty(): boolean {
    return this.mbPostponedDirty;
  }
  /** Marks and tracks a normal source formula write. Import/undo modes remain unsupported. @param dirty - Native flag. @returns Nothing. */
  SetDirty(dirty = true): void {
    if (!this.bDirty || this.mbPostponedDirty || !this.rDocument.IsInFormulaTree(this)) {
      if (dirty) this.SetDirtyVar();
      this.rDocument.AppendToFormulaTrack(this);
      this.rDocument.TrackFormulas();
    }
  }
  /** Reads previous native calculation link. @returns Cell or null. */
  GetPrevious(): ScFormulaCell | null {
    return this.pPrevious;
  }
  /** Reads next native calculation link. @returns Cell or null. */
  GetNext(): ScFormulaCell | null {
    return this.pNext;
  }
  /** Assigns previous logical calculation link; GC still owns lifetime. @param cell - Cell or null. @returns Nothing. */
  SetPrevious(cell: ScFormulaCell | null): void {
    this.pPrevious = cell;
  }
  /** Assigns next logical calculation link. @param cell - Cell or null. @returns Nothing. */
  SetNext(cell: ScFormulaCell | null): void {
    this.pNext = cell;
  }
  /** Reads previous tracking link. @returns Cell or null. */
  GetPreviousTrack(): ScFormulaCell | null {
    return this.pPreviousTrack;
  }
  /** Reads next tracking link. @returns Cell or null. */
  GetNextTrack(): ScFormulaCell | null {
    return this.pNextTrack;
  }
  /** Assigns previous tracking link. @param cell - Cell or null. @returns Nothing. */
  SetPreviousTrack(cell: ScFormulaCell | null): void {
    this.pPreviousTrack = cell;
  }
  /** Assigns next tracking link. @param cell - Cell or null. @returns Nothing. */
  SetNextTrack(cell: ScFormulaCell | null): void {
    this.pNextTrack = cell;
  }
  /** Ends native observable resources at cell removal, without freeing JS memory. @returns Nothing. */
  override Dispose(): void {
    this.EndListeningTo(this.rDocument);
    this.rDocument.RemoveFromFormulaTrack(this);
    this.rDocument.RemoveFromFormulaTree(this);
    this.rDocument.RemoveSubTotalCell(this);
    this.rDocument.matrixSpills.Forget(this);
    if (this.mxGroup?.mpTopCell === this) this.mxGroup.mpTopCell = null;
    this.mxGroup = null;
    super.Dispose();
  }
  /** Original shared-formula position query adds only actual group members. @param query - Native result owner. @returns Nothing. */
  override Query(query: SvtQueryBase): void {
    switch (query.getId()) {
      case SC_LISTENER_QUERY_FORMULA_GROUP_POS:
        if (this.IsShared()) (query as RefQueryFormulaGroup).add(this.aPos);
        break;
      default:
        break;
    }
  }
  /** Original lazy empty-as-string result query. @returns Native empty-display flag. */
  IsEmptyDisplayedAsString(): boolean {
    this.MaybeInterpret();
    return this.aResult.IsEmptyDisplayedAsString();
  }
  /** Reads native numeric/error classification after lazy interpretation. @returns Is numeric or error. */
  IsValue(): boolean {
    this.MaybeInterpret();
    return this.aResult.IsValue();
  }
  /** Returns zero for compiler/interpreter errors as native GetValue does. @returns Number. */
  GetValue(): number {
    this.MaybeInterpret();
    return this.pCode.GetCodeError() === FormulaError.NONE &&
      this.aResult.GetResultError() === FormulaError.NONE
      ? this.aResult.GetDouble()
      : 0;
  }
  /** Compiler errors take precedence over interpreter result errors. @returns Error. */
  GetErrCode(): FormulaError {
    this.MaybeInterpret();
    return this.pCode.GetCodeError() || this.aResult.GetResultError();
  }
  /** Stores an original hard error in code and result, including tokenless clipboard errors. @param error - Result error. @returns Nothing. */
  SetErrCode(error: FormulaError): void {
    this.pCode.SetCodeError(error);
    this.aResult.SetResultError(error);
  }
  /** Tests the original nonnumeric result for an embedded line feed. @returns Multiline result. */
  IsMultilineResult(): boolean {
    return !this.IsValue() && this.aResult.IsMultiline();
  }
  /** Original value/error classification with native untouched value output on errors or text. @param output - Grouped native error/value references. @returns Has error or numeric value. */
  GetErrorOrValue(output: FormulaResultNumber): boolean {
    this.MaybeInterpret();
    output.error = this.pCode.GetCodeError();
    if (output.error !== FormulaError.NONE) return true;
    return this.aResult.GetErrorOrDouble(output);
  }
}
