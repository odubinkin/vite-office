/** @fileoverview Browser drawing device for Writer's NewFrame edit-window mode. */

import type {
  SwDrawnFramePlacement,
  SwEditWin,
  SwFrameCreationDevice,
} from "../../source/uibase/docvw/edtwin";

/** Browser client position with no model state. */
type ClientPoint = Readonly<{ clientX: number; clientY: number }>;
/** Initial frame gesture and the native creation mode latched on mouse press. */
type FrameDrag = ClientPoint & { readonly page: HTMLElement; readonly centered: boolean };
const twipsPerPixel = 15;
const pageSelector = "[data-writer-page]";
const paragraphSelector = "[data-writer-paragraph-id][data-writer-node-index]";

/** Maps the device draw rectangle onto a preceding paragraph on the actual page. */
export class BrowserWriterFrameCreation implements SwFrameCreationDevice {
  private start: FrameDrag | undefined;
  private drawnRectangle: DOMRect | undefined;
  private preview: HTMLDivElement | undefined;
  private suppressClick = false;

  /** Binds the rendered editing surface to its original edit window. @param root - Native editing host. @param editWindow - Writer edit window. @returns Nothing. */
  public constructor(
    private readonly root: HTMLElement,
    private readonly editWindow: SwEditWin,
  ) {}

  /** Paints the current tool pointer and clears a stopped gesture. @param active - Whether frame creation mode owns input. @returns Nothing. */
  public SetActive(active: boolean): void {
    this.root.toggleAttribute("data-writer-insert-frame", active);
    this.root.style.cursor = active ? "crosshair" : "";
    if (active) return;
    this.start = undefined;
    this.drawnRectangle = undefined;
    this.preview?.remove();
    this.preview = undefined;
  }

  /** Captures the primary button on the original rendered page. @param event - Native browser mouse press. @returns Whether consumed. */
  public MouseDown(event: MouseEvent): boolean {
    this.suppressClick = false;
    if (!this.editWindow.IsInsFrame()) return false;
    const page =
      event.target instanceof Element ? event.target.closest<HTMLElement>(pageSelector) : null;
    if (event.button !== 0 || !page || !this.root.contains(page)) {
      this.editWindow.StopInsFrame();
      return event.button === 0;
    }
    this.start = {
      clientX: event.clientX,
      clientY: event.clientY,
      centered: event.altKey,
      page,
    };
    return true;
  }

  /** Paints only an inert device preview while the pointer is held. @param point - Browser pointer. @returns Whether a frame gesture owns the motion. */
  public MouseMove(point: ClientPoint & Pick<MouseEvent, "shiftKey">): boolean {
    if (!this.start) return false;
    const rect = frameRectangle(this.start, point, point.shiftKey);
    this.drawnRectangle = rect;
    if (!this.preview) {
      this.preview = this.root.ownerDocument.createElement("div");
      this.preview.dataset.writerFramePreview = "";
      this.preview.setAttribute("aria-hidden", "true");
      this.preview.style.cssText =
        "position:fixed;box-sizing:border-box;pointer-events:none;z-index:40;border:1px dashed #4f46e5;background:rgba(79,70,229,.08)";
      this.root.ownerDocument.body.append(this.preview);
    }
    Object.assign(this.preview.style, {
      left: rect.left + "px",
      top: rect.top + "px",
      width: rect.width + "px",
      height: rect.height + "px",
    });
    return true;
  }

  /** Completes an owned rectangle once on primary button release. @param event - Native browser release. @returns Whether consumed. */
  public MouseUp(event: MouseEvent): boolean {
    if (!this.start || event.button !== 0) return false;
    let rect = this.drawnRectangle ?? frameRectangle(this.start, event, event.shiftKey);
    if (rect.width === 0 || rect.height === 0) {
      // tools::Rectangle(Point, Size(1000, 1000)) uses inclusive right and bottom edges.
      const offset = 500 / twipsPerPixel;
      const extent = 999 / twipsPerPixel;
      rect = new DOMRect(event.clientX - offset, event.clientY - offset, extent, extent);
    }
    this.suppressClick = true;
    this.editWindow.EndFrameCreation(this.ResolvePlacement(this.start.page, rect));
    return true;
  }

  /** Prevents the release click from replacing the newly selected frame with a text caret. @returns Whether the device click belongs to creation. */
  public ConsumeClick(): boolean {
    const suppress = this.suppressClick;
    this.suppressClick = false;
    return suppress;
  }

  /** Creates the native default rectangle in the center of the current editing viewport. @param width - Native width in twips. @param height - Native height in twips. @returns Rectangle projected against its page anchor. */
  public CenterFrame(width: number, height: number): SwDrawnFramePlacement | undefined {
    const window = this.root.ownerDocument.defaultView;
    const bounds = this.root.getBoundingClientRect();
    if (!window || bounds.width <= 0 || bounds.height <= 0) return undefined;
    const x = (Math.max(0, bounds.left) + Math.min(window.innerWidth, bounds.right)) / 2;
    const y = (Math.max(0, bounds.top) + Math.min(window.innerHeight, bounds.bottom)) / 2;
    const page = this.root.ownerDocument.elementFromPoint(x, y)?.closest<HTMLElement>(pageSelector);
    if (!page || !this.root.contains(page)) return undefined;
    const w = width / twipsPerPixel;
    const h = height / twipsPerPixel;
    return this.ResolvePlacement(page, new DOMRect(x - w / 2, y - h / 2, w, h));
  }

  /** Resolves the original paragraph by page and preceding block position. @param page - Actual rendered page. @param rect - Device rectangle. @returns Native anchor-relative placement. */
  private ResolvePlacement(page: HTMLElement, rect: DOMRect): SwDrawnFramePlacement | undefined {
    const doc = page.ownerDocument;
    const topRight = doc.elementFromPoint(rect.right, rect.top);
    const hitPage = topRight?.closest<HTMLElement>(pageSelector);
    if (hitPage && this.root.contains(hitPage)) page = hitPage;
    const bounds = page.getBoundingClientRect();
    const pagePlacement = {
      number: Number(page.dataset.writerPage),
      x: Math.round((rect.left - bounds.left) * twipsPerPixel),
      y: Math.round((rect.top - bounds.top) * twipsPerPixel),
    };
    const size = {
      width: Math.round(rect.width * twipsPerPixel),
      height: Math.round(rect.height * twipsPerPixel),
    };
    const hit = doc.elementFromPoint(
      Math.max(bounds.left, Math.min(rect.right, bounds.right - 1)),
      Math.max(bounds.top, Math.min(rect.top, bounds.bottom - 1)),
    );
    const storySelector =
      "[data-writer-page-story], [data-writer-fly-frame], [data-writer-table-cell]";
    if (!hit || hit.closest('[aria-readonly="true"]'))
      return { page: pagePlacement, x: pagePlacement.x, y: pagePlacement.y, ...size };
    const story = hit.closest(storySelector);
    let anchor: { element: HTMLElement; bounds: DOMRect } | undefined;
    for (const element of page.querySelectorAll<HTMLElement>(paragraphSelector)) {
      if (element.closest(storySelector) !== story) continue;
      const current = element.getBoundingClientRect();
      if (current.height <= 0) continue;
      if (
        !anchor ||
        (current.top <= rect.top &&
          (anchor.bounds.top > rect.top || current.top >= anchor.bounds.top))
      )
        anchor = { element, bounds: current };
    }
    if (!anchor) return { page: pagePlacement, x: pagePlacement.x, y: pagePlacement.y, ...size };
    const rtl = doc.defaultView?.getComputedStyle(anchor.element).direction === "rtl";
    return {
      nodeIndex: Number(anchor.element.dataset.writerNodeIndex),
      page: pagePlacement,
      x: Math.round(
        (rtl ? anchor.bounds.right - rect.right : rect.left - anchor.bounds.left) * twipsPerPixel,
      ),
      y: Math.round((rect.top - anchor.bounds.top) * twipsPerPixel),
      ...size,
    };
  }
}

/**
 * Applies Sdr orthogonal and centered creation rules before normalizing the bounds.
 * @param start - Initial pointer and latched center mode.
 * @param end - Current pointer.
 * @param orthogonal - Whether the rectangle is constrained to a square.
 * @returns Normalized rectangle.
 */
function frameRectangle(start: FrameDrag, end: ClientPoint, orthogonal: boolean): DOMRect {
  let dx = end.clientX - start.clientX;
  let dy = end.clientY - start.clientY;
  if (orthogonal) {
    const side = Math.max(Math.abs(dx), Math.abs(dy));
    dx = dx < 0 ? -side : side;
    dy = dy < 0 ? -side : side;
  }
  const width = Math.abs(dx);
  const height = Math.abs(dy);
  return new DOMRect(
    start.clientX - (start.centered ? width : Math.max(0, -dx)),
    start.clientY - (start.centered ? height : Math.max(0, -dy)),
    start.centered ? 2 * width : width,
    start.centered ? 2 * height : height,
  );
}
