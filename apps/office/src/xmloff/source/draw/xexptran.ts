/** @fileoverview Rotation on native ODF graphic frame transform lists. */
import { exportOdfLength } from "../core/xmluconv";

/** Four coefficients in the native affine transform order. */
type LinearTransform = readonly [number, number, number, number];

/** Extracts the linear part of one original ODF transform. @param operation - Original operation name. @param operands - Parsed ODF numbers. @returns Linear transformation or absence. */
function linearTransform(
  operation: string,
  operands: readonly number[],
): LinearTransform | undefined {
  const [a = 0, b = 0, c = 0, d = 1] = operands;
  switch (operation) {
    case "rotate": {
      const cos = Math.cos(a);
      const sin = Math.sin(a);
      return [cos, -sin, sin, cos];
    }
    case "scale":
      return [operands[0] ?? 1, 0, 0, operands[1] ?? 1];
    case "skewX":
      return [1, 0, -Math.tan(a), 1];
    case "skewY":
      return [1, -Math.tan(a), 0, 1];
    case "matrix":
      return [operands[0] ?? 1, b, c, d];
    default:
      return undefined;
  }
}

/** Extracts the native graphic rotation from the affine list, leaving the frame's own positioning attributes authoritative. @param value - Original draw:transform. @returns Normalized tenths of degrees. */
export function importGraphicRotation(value: string | null): number {
  if (!value) return 0;
  let a = 1,
    b = 0,
    c = 0,
    d = 1;
  for (const match of value.matchAll(/([a-zA-Z]+)\s*\(([^()]*)\)/gu)) {
    const name = match[1] ?? "";
    if (name === "translate") continue;
    const parts = (match[2] ?? "").trim().split(/[\s,]+/u);
    const count = name === "matrix" ? 4 : name === "scale" ? 2 : 1;
    const operands = parts.slice(0, count).map(Number);
    if (
      operands.some(
        /** Rejects nonnumeric authored coefficients. @param operand - Parsed source coefficient. @returns Whether invalid. */
        (operand) => !Number.isFinite(operand),
      )
    )
      continue;
    const next = linearTransform(name, operands);
    if (!next) continue;
    const [e, f, g, h] = next;
    [a, b, c, d] = [e * a + g * b, f * a + h * b, e * c + g * d, f * c + h * d];
  }
  const degrees10 = (-Math.atan2(b, a) * 1800) / Math.PI;
  const rounded = Math.sign(degrees10) * Math.round(Math.abs(degrees10));
  return ((rounded % 3600) + 3600) % 3600;
}

/** Writes the original rotation list about the centre of the untransformed graphic frame. @param angle - Tenths of a degree. @param centerX - Original center in twips. @param centerY - Original center in twips. @returns Native draw:transform string. */
export function exportGraphicRotation(
  angle: number,
  centerX: number,
  centerY: number,
): string | undefined {
  const radians = ((((angle % 3600) + 3600) % 3600) * Math.PI) / 1800;
  if (radians === 0) return undefined;
  const rotation = `rotate (${radians})`;
  if (centerX === 0 && centerY === 0) return rotation;
  return `translate (${exportOdfLength(-centerX)} ${exportOdfLength(-centerY)}) ${rotation} translate (${exportOdfLength(centerX)} ${exportOdfLength(centerY)})`;
}
