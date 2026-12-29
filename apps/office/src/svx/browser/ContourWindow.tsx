/** @fileoverview Browser pointer and drawing surface for the SVX contour editor. */
import { useEffect, useRef, useState, type PointerEvent } from "react";
import { graphicImageSource } from "../../vcl/browser/graphic-image-source";
import type { BitmapContourPoint, BitmapContourRect } from "../../vcl/source/bitmap/bitmap-contour";
import type { Graphic } from "../../vcl/source/gdi/graph";
import {
  contourBounds,
  contourShape,
  nearestContourEdge,
  openContourRing,
  replaceContourRing,
  type ContourMark,
} from "../source/dialog/contwnd";
import type { SvxContourPolygon } from "../source/dialog/contdlg";

/** Native shape drawing and polygon edit modes. */
export type ContourTool =
  "select" | "rectangle" | "ellipse" | "polygon" | "workspace" | "move" | "insert" | "pipette";
/** One drag gesture in device pixels. */
interface ContourDrag {
  readonly start: BitmapContourPoint;
  readonly end: BitmapContourPoint;
  readonly mark?: ContourMark | undefined;
}

/** Paints the original image and live contour on the native SVG device. @param props - Child editor controls and bitmap coordinates. @returns Interactive drawing surface. */
export function ContourWindow({
  graphic,
  tool,
  polygons,
  mark,
  area,
  onMark,
  onChange,
  onWorkspace,
  onPipette,
  onPointerPosition,
}: Readonly<{
  graphic: Graphic;
  tool: ContourTool;
  polygons: SvxContourPolygon;
  mark: ContourMark | undefined;
  area: BitmapContourRect | undefined;
  onMark: (mark: ContourMark | undefined) => void;
  onChange: (polygons: SvxContourPolygon) => void;
  onWorkspace: (area: BitmapContourRect) => void;
  onPipette: (point: BitmapContourPoint) => void;
  onPointerPosition: (point: BitmapContourPoint | undefined) => void;
}>): React.JSX.Element {
  const size = graphic.GetSizePixel();
  const preferred = graphic.GetPrefSize();
  const width = size.Width() || Math.max(1, Math.round(preferred.Width() / 15));
  const height = size.Height() || Math.max(1, Math.round(preferred.Height() / 15));
  const svg = useRef<SVGSVGElement>(null);
  useEffect(
    /** Focuses the native drawing area so its keyboard editing commands are available. @returns Nothing. */
    () => {
      svg.current?.focus();
    },
    [],
  );
  const [gesture, setGesture] = useState<ContourDrag>();
  const [polygon, setPolygon] = useState<readonly BitmapContourPoint[]>([]);

  /** Converts a pointer to a device pixel. @param event - Browser gesture. @returns Original image coordinates. */
  function position(event: PointerEvent<SVGSVGElement>): BitmapContourPoint {
    const rect = event.currentTarget.getBoundingClientRect();
    const [left, top, right, bottom] =
      tool === "workspace" || tool === "pipette"
        ? [0, 0, width - 1, height - 1]
        : (area ?? [0, 0, width - 1, height - 1]);
    return [
      Math.max(
        left,
        Math.min(right, Math.round(((event.clientX - rect.left) * width) / (rect.width || width))),
      ),
      Math.max(
        top,
        Math.min(
          bottom,
          Math.round(((event.clientY - rect.top) * height) / (rect.height || height)),
        ),
      ),
    ];
  }

  /** Stores the newly drawn path as the selected component of the combined contour. @param ring - Closed shape. @returns Nothing. */
  function append(ring: readonly BitmapContourPoint[]) {
    if (ring.length < 3) return;
    onChange([...polygons, ring]);
    onMark([polygons.length]);
  }

  /** Completes the polygon and resets the in-progress path. @returns Nothing. */
  function finishPolygon() {
    if (tool === "polygon") append(openContourRing(polygon));
    setPolygon([]);
  }

  /** Starts native path creation, selection, or editing. @param event - Browser pointer. @returns Nothing. */
  function pointerDown(event: PointerEvent<SVGSVGElement>) {
    if (event.button !== 0) return;
    const point = position(event);
    const target = event.target instanceof SVGElement ? event.target : undefined;
    const ring = target?.dataset.ring;
    const vertex = target?.dataset.vertex;
    const selected =
      ring === undefined
        ? undefined
        : ([Number(ring), vertex === undefined ? undefined : Number(vertex)] as const);
    if (tool === "pipette") {
      onPipette(point);
      return;
    }
    if (tool === "polygon") {
      const last = polygon.at(-1);
      if (last?.[0] !== point[0] || last[1] !== point[1]) setPolygon([...polygon, point]);
      return;
    }
    if (tool === "insert" && mark) {
      const points = openContourRing(polygons[mark[0]] ?? []);
      const index = nearestContourEdge(points, point);
      onChange(
        replaceContourRing(polygons, mark, [
          ...points.slice(0, index),
          point,
          ...points.slice(index),
        ]),
      );
      onMark([mark[0], index]);
      return;
    }
    if (tool === "select") onMark(selected && [selected[0]]);
    if (tool === "move" && selected && selected[1] !== undefined)
      onMark([selected[0], selected[1]]);
    if (tool === "move" && selected?.[1] === undefined) return;
    if (tool === "select" && !selected) return;
    event.currentTarget.setPointerCapture?.(event.pointerId);
    setGesture({
      start: point,
      end: point,
      mark: selected?.[1] === undefined ? selected && [selected[0]] : [selected[0], selected[1]],
    });
  }

  /** Moves either a marked vertex or its whole ring. @param drag - Active gesture. @returns Resulting compound path. */
  function moveRing({ start, end, mark: moving }: ContourDrag): SvxContourPolygon {
    if (!moving) return polygons;
    const [ring, vertex] = moving;
    const points = openContourRing(polygons[ring] ?? []);
    const dx = end[0] - start[0],
      dy = end[1] - start[1];
    return replaceContourRing(
      polygons,
      moving,
      points.map(
        /** Projects the marked geometry using the pointer delta. @param point - Original vertex. @param index - Vertex index. @returns Device vertex. */
        ([x, y], index) => (vertex === undefined || vertex === index ? [x + dx, y + dy] : [x, y]),
      ),
    );
  }

  /** Commits a completed pointer drag. @param event - Released pointer. @returns Nothing. */
  function pointerUp(event: PointerEvent<SVGSVGElement>) {
    if (!gesture) return;
    const drag = { ...gesture, end: position(event) };
    setGesture(undefined);
    const rect = contourBounds(drag.start, drag.end);
    if (tool === "workspace") onWorkspace(rect);
    else if ((tool === "move" || tool === "select") && (rect[0] !== rect[2] || rect[1] !== rect[3]))
      onChange(moveRing(drag));
    else if (
      (tool === "rectangle" || tool === "ellipse") &&
      rect[0] !== rect[2] &&
      rect[1] !== rect[3]
    )
      append(contourShape(rect, tool === "ellipse"));
  }

  const rect = gesture && contourBounds(gesture.start, gesture.end);
  const visible = gesture && (tool === "move" || tool === "select") ? moveRing(gesture) : polygons;
  const preview =
    rect && (tool === "rectangle" || tool === "ellipse")
      ? contourShape(rect, tool === "ellipse")
      : polygon;
  const work = tool === "workspace" && rect ? rect : area;
  return (
    <div className="mx-3 my-2 flex h-[max(14rem,46dvh)] min-h-16 [container-type:size] items-center justify-center overflow-hidden rounded border border-slate-300 bg-slate-100 p-2">
      <svg
        ref={svg}
        aria-label="Contour workspace"
        tabIndex={0}
        viewBox={`0 0 ${width} ${height}`}
        preserveAspectRatio="none"
        className="block touch-none bg-white"
        style={{
          width: `min(100%, ${(100 * width) / height}cqh)`,
          aspectRatio: width / height,
          cursor: tool === "select" ? "default" : "crosshair",
        }}
        onPointerDown={pointerDown}
        onPointerMove={
          /** Updates the pointer status and the live gesture preview. @param event - Moved pointer. @returns Nothing. */
          (event) => {
            const point = position(event);
            onPointerPosition(point);
            if (gesture) setGesture({ ...gesture, end: point });
          }
        }
        onPointerUp={pointerUp}
        onPointerCancel={
          /** Discards an interrupted gesture. @returns Nothing. */ () => setGesture(undefined)
        }
        onPointerLeave={
          /** Clears the current pointer location. @returns Nothing. */ () =>
            onPointerPosition(undefined)
        }
        onDoubleClick={finishPolygon}
        onKeyDown={
          /** Completes or abandons unfinished paths from the keyboard. @param event - Workspace key. @returns Nothing. */
          (event) => {
            if (event.key === "Enter" && tool === "polygon") {
              event.preventDefault();
              finishPolygon();
            } else if (event.key === "Escape" && (gesture || polygon.length)) {
              event.stopPropagation();
              setGesture(undefined);
              setPolygon([]);
            }
          }
        }
      >
        <image href={graphicImageSource(graphic)} width={width} height={height} />
        {visible.map(
          /** Paints an editable ring and the currently marked point handles. @param ring - Original path. @param index - Ring index. @returns Drawing primitives. */
          (ring, index) => (
            <g key={index}>
              <polygon
                data-ring={index}
                points={ring.join(" ")}
                fill="#3b82f680"
                stroke={mark?.[0] === index ? "#1d4ed8" : "#64748b"}
                vectorEffect="non-scaling-stroke"
              />
              {mark?.[0] === index &&
                (tool === "move" || tool === "insert") &&
                openContourRing(ring).map(
                  /** Paints an original editable contour vertex. @param point - Device point. @param vertex - Original vertex ordinal. @returns Edit handle. */
                  ([x, y], vertex) => (
                    <circle
                      key={vertex}
                      cx={x}
                      cy={y}
                      r={Math.max(0.35, Math.max(width, height) / 100)}
                      data-ring={index}
                      data-vertex={vertex}
                      fill={mark[1] === vertex ? "#1d4ed8" : "white"}
                      stroke="#1d4ed8"
                      vectorEffect="non-scaling-stroke"
                    />
                  ),
                )}
            </g>
          ),
        )}
        {work && (
          <rect
            x={work[0]}
            y={work[1]}
            width={work[2] - work[0]}
            height={work[3] - work[1]}
            fill="none"
            stroke="#475569"
            strokeDasharray="4 4"
            pointerEvents="none"
            vectorEffect="non-scaling-stroke"
          />
        )}
        {preview.length > 0 && (
          <polyline
            points={preview.join(" ")}
            fill="none"
            stroke="#2563eb"
            pointerEvents="none"
            vectorEffect="non-scaling-stroke"
          />
        )}
      </svg>
    </div>
  );
}
