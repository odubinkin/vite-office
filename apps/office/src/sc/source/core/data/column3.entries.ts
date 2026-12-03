/** @fileoverview Original column text collection for selection lists and AutoInput. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import {
  edittext_block,
  element_type_edittext,
  element_type_string,
  string_block,
} from "../../../inc/mtvelements";
import { ParseBlock } from "../../../inc/mtvfunctions";
import { GetString } from "../tool/editutil";
import { GetCollator } from "../tool/queryentry";
import type { ScColumn } from "./column";

/** Tests the native string/edit block types without scanning every row. @param column - Allocated sheet column. @returns Whether textual cells exist. */
export function HasStringCells(column: ScColumn): boolean {
  const store = column.GetCellStore();
  for (const it = store.cbegin(), end = store.cend(); !it.equals(end); it.increment()) {
    const { type } = it.get();
    if (type === element_type_string || type === element_type_edittext) return true;
  }
  return false;
}

/** Reads native text cells above and below the excluded cursor. @param column - Allocated sheet column. @param row - Starting row, excluded from candidates. @returns Entries ordered by the case-sensitive document collator. */
export function GetDataEntries(column: ScColumn, row: number): string[] {
  const doc = column.GetDoc();
  if (!doc.ValidRow(row)) return [];
  const store = column.GetCellStore();
  const above: string[] = [],
    below: string[] = [];
  ParseBlock(
    store.cbegin(),
    store,
    {
      /** Visits only native text blocks and retains their source row order. @param node - Borrowed block. @param offset - Start inside the block. @param size - Number of included cells. @returns Nothing. */
      call(node, offset, size) {
        if (node.type !== element_type_string && node.type !== element_type_edittext) return;
        for (let index = offset; index < offset + size; index++) {
          const current = node.position + index;
          if (current === row || !node.data) continue;
          let value: string;
          if (node.type === element_type_string) {
            value = text(string_block.at(node.data, index).getString());
          } else {
            const edit = edittext_block.at(node.data, index);
            if (!edit) continue;
            const plain = GetString(edit, doc);
            try {
              value = text(plain);
            } finally {
              plain.dispose();
            }
          }
          if (value) (current < row ? above : below).push(value);
        }
      },
    },
    0,
    doc.MaxRow(),
  );
  const compare = GetCollator().compare;
  const candidates = above.reverse().concat(below).sort(compare);
  return candidates
    .filter(
      /** Retains the first original casing from above the cursor, then below. @param value - Ordered candidate. @param index - Position. @returns Whether the case-insensitive set admits it. */
      (value, index) => index === 0 || compare(value, candidates[index - 1] as string) !== 0,
    )
    .sort(GetCollator(false).compare);
}
