/** @fileoverview Native CopyAsLinkHandler for column-to-column sheet copies. */
import { ScAddress } from "../../../inc/address";
import type { CopyToDocContext } from "../../../inc/clipcontext";
import { IsDateCell } from "../../../inc/clipcontext";
import { InsertDeleteFlags as F } from "../../../inc/global";
import { ParseBlock } from "../../../inc/mtvfunctions";
import {
  element_type_edittext,
  element_type_formula,
  element_type_numeric,
  element_type_string,
} from "../../../inc/mtvelements";
import { NoListening, SingleCellListening } from "../../../inc/types";
import type { ScColumn } from "./column";
import { CreateClipboardLink } from "./clipboard.link";

/** Copies selected source cells as the original absolute sheet references. @param source - Source column. @param target - Destination column. @param context - Native document copy context. @param first - First row. @param last - Last row. @param flags - Content selection. @returns Nothing. */
export function CopyAsLink(
  source: ScColumn,
  target: ScColumn,
  context: CopyToDocContext,
  first: number,
  last: number,
  flags: F,
): void {
  const store = source.GetCellStore();
  const position = context.getBlockPosition(target.GetTab(), target.GetCol());
  const listeners = context.isStartListening() ? SingleCellListening : NoListening;
  if (!position) return;
  ParseBlock(
    store.cbegin(),
    store,
    {
      /** Inserts references to the original native cell alternatives. @param block - Source cell block. @param offset - First copied element. @param size - Copied element count. @returns Nothing. */
      call(block, offset, size) {
        const numeric = block.type === element_type_numeric;
        const relevant = numeric
          ? F.VALUE | F.DATETIME
          : block.type === element_type_formula
            ? F.FORMULA
            : block.type === element_type_string || block.type === element_type_edittext
              ? F.STRING
              : F.NONE;
        if (!(flags & relevant)) return;
        const from = block.position + offset;
        for (let row = from; row < from + size; ++row) {
          if (numeric && !(flags & (IsDateCell(source, row) ? F.DATETIME : F.VALUE))) continue;
          const address = new ScAddress(target.GetCol(), row, target.GetTab());
          const original = new ScAddress(source.GetCol(), row, source.GetTab());
          // The numeric branch writes directly to the native cell store without starting a listener.
          target.SetFormulaCell(
            position,
            row,
            CreateClipboardLink(target.GetDoc(), original, address),
            numeric ? NoListening : listeners,
            !numeric,
          );
        }
      },
    },
    first,
    last,
  );
}
