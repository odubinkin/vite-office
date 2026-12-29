/** @fileoverview Original worksheet reference input gestures for Calc statistical windows. */
import { useImperativeHandle, useRef, type Ref } from "react";
import { referenceRange, type ReferenceAnchor } from "../reference-range";
import type { ScAddress, ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import type { ScPrintReferenceInput } from "../ScPrintAreasDlg";

/** Connects the live worksheet picker to the active modeless statistical edit. @param ref - Reference picker handle. @param doc - Active workbook. @param accept - Updates the input from the picked range. @param focus - Restores the original active reference edit. @returns Nothing. */
export function useStatisticsReferenceInput(
  ref: Ref<ScPrintReferenceInput>,
  doc: ScDocument,
  accept: (range: ScRange) => void,
  focus: () => void,
): void {
  const anchor = useRef<ReferenceAnchor>(undefined);

  /** Extends the original worksheet picking scope to the current target. @param position - Last pointed cell. @returns Nothing. */
  function Move(position: ScAddress): void {
    const first = anchor.current;
    if (!first) return;
    accept(referenceRange(doc, first, position));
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
