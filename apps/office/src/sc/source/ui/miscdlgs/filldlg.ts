/** @fileoverview Original Fill Series dialog fields and ScNumberFormatter validation. */
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type { SvNumberFormatter } from "../../../../svl/source/numbers/zforlist";
import { FillCmd, FillDir, type FillDateCmd, type FillSeriesOptions } from "../../../inc/global";

/** Values entered into the original Fill Series controls. */
export interface FillSeriesFields {
  readonly direction: FillDir;
  readonly command: FillCmd;
  readonly unit: FillDateCmd;
  readonly start: string;
  readonly end: string;
  readonly increment: string;
}

/** Native starting fields and the original selection's direction capacities. */
export interface FillSeriesDialogRequest {
  readonly initial: FillSeriesFields;
  readonly width: number;
  readonly height: number;
  readonly formatter: SvNumberFormatter;
}

/** Reports valid native arguments or the first input requiring correction. */
export type FillSeriesDialogResult =
  | { readonly options: FillSeriesOptions; readonly startText: string }
  | { readonly invalid: "start" | "increment" | "end" };

/** Uses the original localized number recognition and caller-owned format key. @param formatter - Workbook number formatter. @param value - Field contents. @param key - Format key adjusted by the scanner. @returns Number when recognized. */
export function ParseFillNumber(
  formatter: SvNumberFormatter,
  value: string,
  key: [number] = [0],
): number | undefined {
  const input = unicode(value);
  const result: [number] = [0];
  try {
    return formatter.IsNumberFormat(input, key, result) ? result[0] : undefined;
  } finally {
    input.dispose();
  }
}

/** Applies ScFillSeriesDlg::CheckValues in native field order. @param request - Active dialog request. @param fields - Current widget values. @returns Validated arguments or the invalid field. */
export function CheckFillSeriesValues(
  request: FillSeriesDialogRequest,
  fields: FillSeriesFields,
): FillSeriesDialogResult {
  const { direction, command, unit } = fields;
  const { formatter, width, height } = request;
  const key: [number] = [0];
  let start =
    fields.start && command !== FillCmd.FILL_AUTO
      ? ParseFillNumber(formatter, fields.start, key)
      : Number.MAX_VALUE;
  if (start === undefined) return { invalid: "start" };
  let step = fields.increment ? ParseFillNumber(formatter, fields.increment, key) : undefined;
  if (fields.increment && step === undefined) return { invalid: "increment" };
  const end = fields.end ? ParseFillNumber(formatter, fields.end, key) : undefined;
  if (fields.end && end === undefined) return { invalid: "end" };
  if (
    command === FillCmd.FILL_LINEAR &&
    end !== undefined &&
    Boolean(fields.start) !== Boolean(fields.increment) &&
    (height === 1) !== (width === 1)
  ) {
    const steps =
      direction === FillDir.FILL_TO_BOTTOM || direction === FillDir.FILL_TO_TOP
        ? height - 1
        : width - 1;
    if (!fields.start && step !== undefined) start = end - step * steps;
    if (step === undefined && steps !== 0) step = (end - start) / steps;
  }
  if (step === undefined) return { invalid: "increment" };
  const limit = end ?? (step < 0 ? -Number.MAX_VALUE : Number.MAX_VALUE);
  return { options: { direction, command, unit, start, step, limit }, startText: fields.start };
}
