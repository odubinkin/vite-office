/** @fileoverview Native TextRanger sweep for outer text exclusions over contour line bands. */

/** One contour vertex in the original layout metric. */
export type TextRangePoint = readonly [x: number, y: number];
/** Closed contour rings in Writer frame coordinates. */
export type TextRangePolygon = readonly (readonly TextRangePoint[])[];
/** Inclusive interval in the active writing direction. */
export type TextRange = readonly [start: number, end: number];
/** Original independently authored contour distances. */
export interface TextRangeSpacing {
  readonly left: number;
  readonly right: number;
  readonly upper: number;
  readonly lower: number;
}

const beyondBand = 12;

/** Owns the bounded FIFO for a native outer polygon and one writing direction. */
export class TextRanger {
  private readonly cache = new Map<string, readonly TextRange[]>();

  /** Captures the original contour range controls. @param polygons - Native closed contours. @param spacing - Left, right, upper and lower distances. @param simple - Use the outside interval only. @param vertical - Use the vertical writing axes. @param cacheSize - Original bounded cache length. @returns Range owner. */
  constructor(
    private readonly polygons: TextRangePolygon,
    private readonly spacing: TextRangeSpacing,
    private readonly simple: boolean,
    private readonly vertical = false,
    private readonly cacheSize = 20,
  ) {}

  /** Resolves the native interval set for one text line band. @param band - Perpendicular line span. @returns Ordered exclusion intervals in writing direction. */
  GetTextRanges([first, last]: TextRange): readonly TextRange[] {
    const top = Math.min(first, last);
    const bottom = Math.max(first, last);
    const key = `${top}:${bottom}`;
    const existing = this.cache.get(key);
    if (existing) return existing;
    const sweep = new SvxBoundArgs(this.spacing, !this.simple, this.vertical, top, bottom);
    const result = sweep.Calc(this.polygons);
    this.cache.set(key, result);
    if (this.cache.size > this.cacheSize) {
      const oldest = this.cache.keys().next();
      if (!oldest.done) this.cache.delete(oldest.value);
    }
    return result;
  }
}

/** Accumulates boundary pieces and their parity for one native line band. */
class SvxBoundArgs {
  private readonly start: number;
  private readonly end: number;
  private readonly up: number;
  private readonly low: number;
  private readonly upper: number;
  private readonly lower: number;
  private readonly endpoints: number[] = [];
  private readonly toggles: boolean[] = [];
  private min = 0;
  private max = 0;
  private active = 0;
  private first = 0;

  /** Resolves distances along and across the writing direction. @param spacing - Native contour's four distances. @param multiple - Whether the complete interval set is required. @param rotate - Whether writing is vertical. @param top - Start of the line band. @param bottom - End of the line band. @returns Sweep state. */
  constructor(
    spacing: TextRangeSpacing,
    private readonly multiple: boolean,
    private readonly rotate: boolean,
    private readonly top: number,
    private readonly bottom: number,
  ) {
    this.start = rotate ? spacing.upper : spacing.left;
    this.end = rotate ? spacing.lower : spacing.right;
    this.up = rotate ? spacing.right : spacing.lower;
    this.low = rotate ? spacing.left : spacing.upper;
    this.upper = top - this.up;
    this.lower = bottom + this.low;
  }

  /** Reads the coordinate in the writing direction. @param point - Original contour vertex. @returns Along-line coordinate. */
  private A(point: TextRangePoint): number {
    return point[this.rotate ? 1 : 0];
  }
  /** Reads the coordinate perpendicular to the writing direction. @param point - Original contour vertex. @returns Cross-line coordinate. */
  private B(point: TextRangePoint): number {
    return point[this.rotate ? 0 : 1];
  }
  /** Classifies a point relative to the line band and the two distance bands. @param point - Original device point. @returns Native area bits. */
  private Area(point: TextRangePoint): number {
    const b = this.B(point);
    if (b >= this.bottom) return b >= this.lower ? 5 : 1;
    if (b <= this.top) return b <= this.upper ? 10 : 2;
    return 0;
  }
  /** Intersects a polygon edge with a fixed line coordinate. @param band - Cross-line intersection. @param from - Original first vertex. @param to - Original following vertex. @returns Truncated along-line coordinate. */
  private Cut(band: number, from: TextRangePoint, to: TextRangePoint): number {
    const fraction = (band - this.B(from)) / (this.B(to) - this.B(from));
    return Math.trunc(this.A(from) + fraction * (this.A(to) - this.A(from)));
  }
  /** Tracks the extreme start and end coordinates of a contiguous boundary piece. @param start - Candidate start. @param end - Candidate end. @returns Nothing. */
  private NoteMargin(start: number, end: number): void {
    this.min = Math.min(this.min, start);
    this.max = Math.max(this.max, end);
  }
  /** Records a vertex on the line using its full directional margin. @param at - Vertex along the line. @returns Nothing. */
  private NotePoint(at: number): void {
    this.NoteMargin(at - this.start, at + this.end);
  }
  /** Records the elliptical reach of a vertex in an adjacent distance band. @param at - Vertex along the line. @param fromOuterEdge - Distance from the outside edge. @param depth - Full distance-band thickness. @returns Nothing. */
  private NoteFarPoint(at: number, fromOuterEdge: number, depth: number): void {
    if (!depth) return;
    const fraction = Math.sqrt((2 * depth - fromOuterEdge) * fromOuterEdge) / depth;
    this.NoteMargin(at - Math.trunc(this.start * fraction), at + Math.trunc(this.end * fraction));
  }
  /** Finds the native elliptical maximum of a diagonal edge. @param from - First vertex. @param to - Next vertex. @param band - Inner edge of distance band. @param far - Outer edge of distance band. @returns Truncated band position or native zero sentinel. */
  private CalcMax(from: TextRangePoint, to: TextRangePoint, band: number, far: number): number {
    const delta = this.Cut(band, from, to) - this.Cut(far, from, to);
    const length = Math.hypot(delta < 0 ? this.end : this.start, delta);
    if (!length) return 0;
    const pos = band + (Math.abs(delta) * (far - band)) / length;
    return (pos < this.B(to) ? pos > this.B(from) : pos < this.B(from)) ? Math.trunc(pos) : 0;
  }
  /** Records intersections with the line and diagonal maxima in adjoining bands. @param from - First vertex. @param to - Next vertex. @param before - Area before the edge. @param after - Area after the edge. @returns Nothing. */
  private CheckCut(from: TextRangePoint, to: TextRangePoint, before: number, after: number): void {
    const cut = before ^ after;
    if (cut & 1) this.NotePoint(this.Cut(this.bottom, from, to));
    if (cut & 2) this.NotePoint(this.Cut(this.top, from, to));
    if (from[0] === to[0] || from[1] === to[1]) return;
    if (this.low && (cut & 1 || before === 1 || after === 1)) {
      const pos = this.CalcMax(from, to, this.bottom, this.lower);
      if (pos) this.NoteFarPoint(this.Cut(pos, from, to), this.lower - pos, this.low);
    }
    if (this.up && (cut & 2 || before === 2 || after === 2)) {
      const pos = this.CalcMax(from, to, this.top, this.upper);
      if (pos) this.NoteFarPoint(this.Cut(pos, from, to), pos - this.upper, this.up);
    }
  }

  /** Adds or expands a projected boundary interval, XORing every merged crossing. @param toggle - Whether this boundary piece crosses the complete strip. @returns Nothing. */
  private NoteRange(toggle: boolean): void {
    const { min, max, endpoints, toggles } = this;
    if (max < min) return;
    let index = 0;
    while (index < endpoints.length && (endpoints[index] ?? 0) < min) index++;
    if (index === endpoints.length || (!(index % 2) && max < (endpoints[index] ?? 0))) {
      endpoints.splice(index, 0, min, max);
      toggles.splice(index / 2, 0, toggle);
      return;
    }
    let last = index;
    if (index % 2) index--;
    else endpoints[index] = min;
    while (last < endpoints.length && (endpoints[last] ?? 0) < max) last++;
    last = Math.max(index, last - 1);
    if (last % 2) endpoints[last--] = max;
    const removed = last - index;
    const first = index / 2;
    if (removed) {
      endpoints.splice(index + 1, removed);
      for (const crossed of toggles.splice(first, removed / 2)) toggle = toggle !== crossed;
    }
    toggles[first] = toggles[first] !== toggle;
  }

  /** Updates boundary state when an edge enters or leaves the outer distance. @param at - Along-line intersection. @param area - Upper or lower side. @returns Nothing. */
  private NoteUpLow(at: number, area: number): void {
    if (this.active) {
      this.NoteMargin(at, at);
      if (this.multiple) {
        this.NoteRange(area !== this.active);
        this.active = 0;
      }
      if (!this.first) this.first = area;
    } else {
      this.active = area;
      this.min = at;
      this.max = at;
    }
  }

  /** Continues the sweep around one closed ring, retaining native starting region state. @param ring - Original contour ring. @returns Nothing. */
  private CalcRing(ring: readonly TextRangePoint[]): void {
    const start = ring[0];
    if (!start) return;
    let previous = start;
    let before = this.Area(start);
    if (before & beyondBand) {
      this.first = 3;
      if (this.multiple) this.active = 0;
    } else {
      const coordinate = this.A(start);
      if (before) {
        if (this.multiple || !this.active) {
          this.min = 65535;
          this.max = 0;
        }
        if (before & 1) this.NoteFarPoint(coordinate, this.lower - this.B(start), this.low);
        else this.NoteFarPoint(coordinate, this.B(start) - this.upper, this.up);
      } else if (this.multiple || !this.active) {
        this.min = coordinate - this.start;
        this.max = coordinate + this.end;
      } else this.NotePoint(coordinate);
      this.first = 0;
      this.active = 3;
    }

    if (ring.length < 2) return;
    for (let index = 1; index <= ring.length; index++) {
      const next = ring[index] ?? start;
      const after = this.Area(next);
      const cut = before ^ after;
      let old = this.active;
      if (this.active) this.CheckCut(previous, next, before, after);
      if (cut & 4) {
        this.NoteUpLow(this.Cut(this.lower, previous, next), 2);
        if (this.active && this.active !== old) {
          old = this.active;
          this.CheckCut(previous, next, before, after);
        }
      }
      if (cut & 8) {
        this.NoteUpLow(this.Cut(this.upper, previous, next), 1);
        if (this.active && this.active !== old) this.CheckCut(previous, next, before, after);
      }
      if (index === ring.length) {
        if (!(after & beyondBand) && this.multiple) this.NoteRange(this.active === this.first);
      } else if (!(after & beyondBand)) {
        if (!after) this.NotePoint(this.A(next));
        else if (after & 1) this.NoteFarPoint(this.A(next), this.lower - this.B(next), this.low);
        else this.NoteFarPoint(this.A(next), this.B(next) - this.upper, this.up);
      }
      previous = next;
      before = after;
    }
  }

  /** Calculates the full interval set or collapses it to its exterior limits. @param polygons - Original closed rings. @returns Outer text-exclusion intervals. */
  Calc(polygons: TextRangePolygon): readonly TextRange[] {
    for (const ring of polygons) this.CalcRing(ring);
    if (!this.multiple) return this.active ? [[this.min, this.max]] : [];
    const result: [number, number][] = [];
    let inside = false;
    for (let index = 0; index < this.toggles.length; index++) {
      const min = this.endpoints[2 * index] ?? 0;
      const max = this.endpoints[2 * index + 1] ?? 0;
      const last = result.at(-1);
      if (inside && last) last[1] = max;
      else result.push([min, max]);
      if (this.toggles[index]) inside = !inside;
    }
    return result;
  }
}
