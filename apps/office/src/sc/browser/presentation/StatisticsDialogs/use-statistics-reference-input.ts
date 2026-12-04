/** @fileoverview Original worksheet reference input gestures for Calc statistical windows. */
import { useImperativeHandle, useRef, type Ref } from "react";
import { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

/** Connects the live worksheet picker to the active modeless statistical edit. @param ref - Reference picker handle. @param doc - Active workbook. @param accept - Updates the input from the picked range. @param focus - Restores the original active reference edit. @returns Nothing. */
export function useStatisticsReferenceInput(
  ref: Ref<ScPrintReferenceInput>,
  doc: ScDocument,
  accept: (range: ScRange) => void,
  focus: () => void,
): void {
  const anchor = useRef<
    | {
        position: ScAddress;
        kind: Parameters<ScPrintReferenceInput["Start"]>[1];
      }
    | undefined
  >(undefined);

  /** Extends the original worksheet picking scope to the current target. @param position - Last pointed cell. @returns Nothing. */
  function Move(position: ScAddress): void {
    const first = anchor.current;
    if (!first) return;
    const rows = first.kind === "row" || first.kind === "all";
    const columns = first.kind === "column" || first.kind === "all";
    const range = new ScRange(
      rows ? 0 : first.position.Col(),
      columns ? 0 : first.position.Row(),
      first.position.Tab(),
      rows ? doc.MaxCol() : position.Col(),
      columns ? doc.MaxRow() : position.Row(),
      position.Tab(),
    );
    range.PutInOrder();
    accept(range);
  }

  useImperativeHandle(
    ref,
    /** Supplies the native reference gesture to Calc's main grid. @returns Worksheet reference owner. */
    () => ({
      /** Begins the native reference gesture. @param position - First cell. @param kind - Native sheet hit area. @returns Nothing. */
      Start(position, kind) {
        anchor.current = { position, kind };
        Move(position);
      },
      Move,
      /** Restores the source reference edit after selecting a range. @returns Nothing. */
      End() {
        anchor.current = undefined;
        focus();
      },
    }),
  );
}
