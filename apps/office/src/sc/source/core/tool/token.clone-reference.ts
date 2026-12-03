/** @fileoverview Native absolute 3D formula-reference conversion between document pools. */
import { FormulaDoubleToken, FormulaStringToken, StackVar } from "../../../../formula/inc/token";
import { FormulaTokenArray } from "../../../../formula/inc/tokenarray";
import { CreateDoubleError, FormulaError } from "../../../../formula/inc/errorcodes";
import { SharedString } from "../../../../svl/inc/sharedstring";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { type ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScHorizontalCellIterator } from "../../../inc/dociter";
import { CellType } from "../../../inc/global";
import type { ScTokenArray } from "../../../inc/tokenarray";
import { GetDocumentShell } from "../data/documen2";
import { GetString } from "./editutil";
import { getRangeFromToken } from "./reftokenhelper";
import {
  ScDoubleRefToken,
  ScExternalDoubleRefToken,
  ScExternalSingleRefToken,
  ScSingleRefToken,
} from "./token.references";

/** Populates the existing native cache while the detached source document is available. @param source - Loaded source workbook. @param target - Receiving document. @param fileId - Source cache ID. @param tab - Requested source sheet. @param name - Original sheet name. @returns Nothing. */
function CacheSourceTable(
  source: ScDocument,
  target: ScDocument,
  fileId: number,
  tab: number,
  name: string,
): void {
  const cache = target.GetExternalRefManager().getCacheTable(fileId, name, true);
  if (!cache || cache.isWholeTableCached()) return;
  const cells = new ScHorizontalCellIterator(source, tab, 0, 0, source.MaxCol(), source.MaxRow());
  const column: [number] = [0],
    row: [number] = [0];
  const pool = target.GetSharedStringPool();
  const formats = target.GetFormatExchangeList();
  for (let cell = cells.GetNext(column, row); cell; cell = cells.GetNext(column, row)) {
    const kind = cell.getType();
    const formula = cell.getFormula();
    const error = formula?.GetErrCode() ?? FormulaError.NONE;
    const format = source.GetNumberFormat(column[0], row[0], tab);
    const key = formats?.get(format) ?? format;
    if (error !== FormulaError.NONE) {
      cache.setCell(column[0], row[0], new FormulaDoubleToken(CreateDoubleError(error)), key);
      continue;
    }
    if (kind === CellType.CELLTYPE_VALUE || formula?.IsValue())
      cache.setCell(
        column[0],
        row[0],
        new FormulaDoubleToken(formula?.GetValue() ?? cell.getDouble()),
        key,
      );
    else {
      const edit = cell.getEditText();
      const editText = edit ? GetString(edit, source) : undefined;
      try {
        const value = editText ?? (formula?.GetString() ?? cell.getSharedString())?.getString();
        if (value)
          cache.setCell(
            column[0],
            row[0],
            new FormulaStringToken(pool.intern(value), SharedString.move),
            key,
          );
      } finally {
        editText?.dispose();
      }
    }
  }
  cache.setWholeTableCached();
}

/** Converts absolute 3D references outside the transferred sheet to native external tokens. @param code - Owned cloned formula. @param oldDoc - Source workbook. @param newDoc - Receiving workbook. @param origin - Original formula position. @param rangeName - Original name copy flag. @returns Whether an external token was created. */
export function ReadjustAbsolute3DReferences(
  code: ScTokenArray,
  oldDoc: ScDocument,
  newDoc: ScDocument,
  origin: ScAddress,
  rangeName = false,
): boolean {
  const medium = GetDocumentShell.call(oldDoc)?.GetMedium();
  if (!medium?.name) return false;
  const range = new ScRange();
  let changed = false;
  for (const [index, token] of [...code.Tokens()].entries()) {
    if (!(token instanceof ScSingleRefToken || token instanceof ScDoubleRefToken)) continue;
    if (
      !getRangeFromToken(oldDoc, range, token, origin) ||
      oldDoc.GetClipParam().maRanges.Contains(range)
    )
      continue;
    const first = token.GetSingleRef();
    const second = token instanceof ScDoubleRefToken ? token.GetSingleRef2() : first;
    if (
      rangeName &&
      range.aStart.Tab() === origin.Tab() &&
      (first.IsColRel() || first.IsRowRel() || second.IsColRel() || second.IsRowRel())
    )
      continue;
    if (!(first.IsFlag3D() && !first.IsTabRel()) && !(second.IsFlag3D() && !second.IsTabRel()))
      continue;
    const sheet = oldDoc.FetchTable(range.aStart.Tab());
    if (!sheet) continue;
    const name = sheet.GetName();
    const manager = newDoc.GetExternalRefManager();
    const file = manager.getExternalFileId(medium.name);
    if (medium.filterId) manager.setFilterData(file, medium.filterId, medium.filterOptions ?? "");
    CacheSourceTable(oldDoc, newDoc, file, range.aStart.Tab(), text(name));
    const tableName = newDoc.GetSharedStringPool().intern(name);
    const replacement =
      token instanceof ScDoubleRefToken
        ? new ScExternalDoubleRefToken(file, tableName, token.GetDoubleRef(), SharedString.move)
        : new ScExternalSingleRefToken(file, tableName, first, SharedString.move);
    code.ReplaceToken(index, replacement, FormulaTokenArray.ReplaceMode.CODE_AND_RPN);
    changed = true;
  }
  return changed;
}

/** Re-interns text tokens in the destination shared string pool. @param code - Owned cloned formula. @param document - Receiving workbook. @returns Nothing. */
export function ReinternStrings(code: ScTokenArray, document: ScDocument): void {
  const pool = document.GetSharedStringPool();
  for (const token of new Set([...code.Tokens(), ...code.RPNTokens()])) {
    if (token.GetType() !== StackVar.svString || !(token instanceof FormulaStringToken)) continue;
    const value = token.GetString().getString();
    if (!value) continue;
    const interned = pool.intern(value);
    try {
      token.SetString(interned);
    } finally {
      interned.dispose();
    }
  }
}
