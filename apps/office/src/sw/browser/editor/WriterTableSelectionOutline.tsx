/** @fileoverview Writer table selection perimeter for one mounted table fragment. */
import { useLayoutEffect, useRef } from "react";

/** Interval endpoints grouped by their shared horizontal or vertical coordinate. */
type Edges = Map<number, Set<number>>;

/** Toggles the endpoints of a collinear interval. Shared edges cancel even when
 * a single spanning cell meets several shorter cells.
 * @param lines - Parallel edges grouped by their fixed coordinate.
 * @param fixed - Common axis position.
 * @param start - First endpoint.
 * @param end - Second endpoint.
 * @returns Nothing.
 */
function addEdge(lines: Edges, fixed: number, start: number, end: number) {
  let ends = lines.get(fixed);
  if (!ends) {
    ends = new Set();
    lines.set(fixed, ends);
  }
  for (const point of [start, end]) if (!ends.delete(point)) ends.add(point);
}

/** Emits the uncovered intervals in pairs. @param lines - Remaining edge ends. @param horizontal - Draw horizontal strokes. @returns SVG path segments. */
function segments(lines: Edges, horizontal: boolean) {
  let path = "";
  for (const [fixed, ends] of lines) {
    const points = [...ends].sort(
      /** Orders the boundaries. @param a - First position. @param b - Second position. @returns Signed distance. */
      (a, b) => a - b,
    );
    for (let i = 1; i < points.length; i += 2)
      path += horizontal
        ? `M${points[i - 1]} ${fixed}H${points[i]}`
        : `M${fixed} ${points[i - 1]}V${points[i]}`;
  }
  return path;
}

/** Draws the outside edges of the selected layout boxes without changing their borders. @returns Noninteractive screen decoration. */
export function WriterTableSelectionOutline() {
  const ref = useRef<SVGPathElement>(null);
  useLayoutEffect(
    /** Measures this fragment after layout and whenever its cells resize. @returns Observer cleanup. */
    () => {
      const path = ref.current;
      const svg = path?.ownerSVGElement;
      const cells = svg?.previousElementSibling?.querySelectorAll(
        ":scope > tbody > tr > [data-writer-editor-selected]",
      );
      if (!path || !svg || !cells?.length) return;
      const view = svg.ownerDocument.defaultView;
      let resolution: MediaQueryList | undefined;
      /** Projects viewport coordinates into local SVG units including zoom. @returns Nothing. */
      const paint = () => {
        const matrix = svg.getScreenCTM?.();
        if (!matrix || !matrix.a || !matrix.d) return;
        // DrawingLayer uses a hairline in device space, even when a window
        // moves between screens without resizing the table.
        const scale = Math.hypot(matrix.a, matrix.b) * (view?.devicePixelRatio || 1);
        path.setAttribute("stroke-width", String(1 / scale));
        const horizontal: Edges = new Map(),
          vertical: Edges = new Map();
        for (const cell of cells) {
          const rect = cell.getBoundingClientRect();
          const left = (rect.left - matrix.e) / matrix.a,
            right = (rect.right - matrix.e) / matrix.a;
          const top = (rect.top - matrix.f) / matrix.d,
            bottom = (rect.bottom - matrix.f) / matrix.d;
          addEdge(horizontal, top, left, right);
          addEdge(horizontal, bottom, left, right);
          addEdge(vertical, left, top, bottom);
          addEdge(vertical, right, top, bottom);
        }
        path.setAttribute("d", segments(horizontal, true) + segments(vertical, false));
      };
      /** Re-arm at the new density so subsequent screen changes also repaint. @returns Nothing. */
      function watchResolution() {
        resolution = view?.matchMedia?.(`(resolution: ${view.devicePixelRatio}dppx)`);
        resolution?.addEventListener("change", watchResolution, { once: true });
        paint();
      }
      watchResolution();
      const observer =
        typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(paint);
      for (const cell of cells) observer?.observe(cell);
      return () => {
        observer?.disconnect();
        resolution?.removeEventListener("change", watchResolution);
      };
    },
  );
  return (
    <svg
      aria-hidden="true"
      data-writer-selection-outline=""
      className="pointer-events-none absolute inset-0 h-full w-full overflow-visible"
      fill="none"
      stroke="Highlight"
      shapeRendering="crispEdges"
    >
      <path ref={ref} />
    </svg>
  );
}
