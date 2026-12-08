/** @fileoverview Original geometric zoom steps from the native basegfx view tools. */
const ZOOM_FACTOR = 1.12246205;
const steps = [200, 100, 75, 50, 25];

/** Rounds the native geometric zoom to the same conventional steps. @param value - Geometric percentage. @returns Rounded zoom. */
function roundZoom(value: number): number {
  const rounded = Math.floor(value + 0.5);
  const multiple =
    rounded > 1000 ? 100 : rounded > 500 ? 50 : rounded > 100 ? 10 : rounded > 50 ? 5 : 1;
  return Math.floor((rounded + Math.floor(multiple / 2)) / multiple) * multiple;
}

/** Keeps the original milestones when stepping in either direction. @param current - Current zoom percentage. @param value - Geometric next zoom. @returns Conventional zoom. */
function zoomStep(current: number, value: number): number {
  let next = roundZoom(value);
  for (const step of steps) if ((next - step) * (current - step) < 0) next = step;
  return next;
}

/** Advances by the original basegfx increment. @param current - Current percentage. @returns Increased percentage. */
export function zoomIn(current: number): number {
  return zoomStep(current, current * ZOOM_FACTOR);
}

/** Reduces by the original basegfx increment. @param current - Current percentage. @returns Decreased percentage. */
export function zoomOut(current: number): number {
  return zoomStep(current, current / ZOOM_FACTOR);
}
