/** @fileoverview Projects the native decorative Detective ellipse onto a grid pane. */
import { paneClip } from "./calc-grid-axis";

/** Projects the drawn circle using native 250 and 70 hundredths of a millimetre expansion. @param props - Full cell geometry and pane clipping. @returns Decorative worksheet object. */
export function ScDetectiveCircle({
  rect,
  clip,
  rtl = false,
}: {
  readonly rtl?: boolean;
  readonly rect: readonly [x: number, y: number, width: number, height: number];
  readonly clip: readonly [top: number, right: number, bottom: number, left: number];
}): React.JSX.Element {
  const [x, y, width, height] = rect;
  const horizontal = (250 * 96) / 2540;
  const vertical = (70 * 96) / 2540;
  const [top, right, bottom, left] = clip;
  return (
    <div
      aria-hidden="true"
      data-calc-invalid-circle=""
      className="pointer-events-none absolute z-10 rounded-[50%] border-2 border-red-600"
      style={{
        [rtl ? "right" : "left"]: x - horizontal,
        top: y - vertical,
        width: width + horizontal * 2,
        height: height + vertical * 2,
        clipPath: paneClip(
          top && top + vertical,
          right && right + horizontal,
          bottom && bottom + vertical,
          left && left + horizontal,
          rtl,
        ),
      }}
    />
  );
}
