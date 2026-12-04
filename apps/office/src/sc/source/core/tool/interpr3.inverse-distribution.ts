/** @fileoverview Original shared inverse distribution bracket and interpolation algorithm. */
import { KahanSum } from "../../../inc/kahan";

/** Tests the original nonzero opposite signs without multiplying tiny values. @param left - First residual. @param right - Second residual. @returns Whether the signs differ. */
function HasChangeOfSign(left: number, right: number): boolean {
  return (left < 0 && right > 0) || (left > 0 && right < 0);
}

/** Finds the original inverse-distribution root by bracketing and inverse quadratic interpolation. @param evaluate - Probability residual. @param start - Initial lower bound. @param end - Initial upper bound. @returns Root or absence when the source cannot bracket a root. */
export function IterateInverse(
  evaluate: (point: number) => number,
  start: number,
  end: number,
): number | undefined {
  let lower = new KahanSum(start),
    upper = new KahanSum(end);
  let ay = evaluate(start),
    by = evaluate(end);
  for (let attempt = 0; attempt < 1000 && !HasChangeOfSign(ay, by); attempt++) {
    if (Math.abs(ay) <= Math.abs(by)) {
      const previous = new KahanSum(lower);
      const delta = new KahanSum(lower);
      const negativeUpper = new KahanSum(upper);
      negativeUpper.multiply_assign(-1);
      delta.add(negativeUpper);
      delta.multiply_assign(2);
      lower.add(delta);
      if (lower.get() < 0) lower = new KahanSum();
      upper = previous;
      by = ay;
      ay = evaluate(lower.get());
    } else {
      const previous = new KahanSum(upper);
      const delta = new KahanSum(upper);
      const negativeLower = new KahanSum(lower);
      negativeLower.multiply_assign(-1);
      delta.add(negativeLower);
      delta.multiply_assign(2);
      upper.add(delta);
      lower = previous;
      ay = by;
      by = evaluate(upper.get());
    }
  }
  let ax = lower.get(),
    bx = upper.get();
  if (ay === 0) return ax;
  if (by === 0) return bx;
  if (!HasChangeOfSign(ay, by)) return;
  let px = ax,
    py = ay,
    qx = bx,
    qy = by,
    rx = ax,
    ry = ay;
  let next = 0.5 * (ax + bx);
  let interpolate = true;
  for (
    let index = 0;
    index < 500 &&
    Math.abs(ry) > 1e-307 &&
    bx - ax > Math.max(Math.abs(ax), Math.abs(bx)) * Number.EPSILON;
    index++
  ) {
    if (interpolate) {
      if (py !== qy && qy !== ry && ry !== py) {
        next =
          (px * ry * qy) / (ry - py) / (qy - py) +
          (rx * qy * py) / (qy - ry) / (py - ry) +
          (qx * py * ry) / (py - qy) / (ry - qy);
        interpolate = ax < next && next < bx;
      } else interpolate = false;
    }
    if (!interpolate) {
      next = 0.5 * (ax + bx);
      qx = bx;
      qy = by;
      interpolate = true;
    }
    px = qx;
    qx = rx;
    rx = next;
    py = qy;
    qy = ry;
    ry = evaluate(next);
    if (HasChangeOfSign(ay, ry)) {
      bx = rx;
      by = ry;
    } else {
      ax = rx;
      ay = ry;
    }
    interpolate = interpolate && Math.abs(ry) * 2 <= Math.abs(qy);
  }
  return rx;
}
