/** @fileoverview Real browser host for SvxStyleBox source font/script/bounds/draw decisions over actual pool preview sets. Canvas supplies metrics and background;browser SVG supplies native text decoration. */
import type { SvxColorItem } from "../../../editeng/inc/colritem";
import { SID_ATTR_BRUSH_CHAR, SID_ATTR_CHAR_COLOR } from "../../../editeng/inc/editids";
import { useCallback, useLayoutEffect, useRef, useState } from "react";
import { Font } from "../../../vcl/source/font/font";
import { Rectangle } from "../../../tools/inc/gen";
import { FontLineStyle, FontStrikeout, TextAlign } from "../../../tools/inc/fontenum";
import {
  BrowserStylePreviewDevice,
  BrowserStylePreviewUnavailable,
  type BrowserStylePreviewText,
  stylePreviewLogicToCssPixel,
} from "../../../vcl/browser/style-preview-device";
import { browserColor, browserComputedColor } from "../../../vcl/browser/color";
import {
  checkStylePreviewScripts,
  calcStylePreviewBounds,
  drawStylePreviewEntry,
  drawCommonStylePreviewEntry,
} from "../../source/tbxctrls/tbcontrl.stylerender";
import { applyStylePreviewColors } from "../../source/tbxctrls/tbcontrl.stylecolor";
import {
  initPlainParagraphScriptTypes,
  getSingleParagraphItemScriptType,
} from "../../../editeng/source/editeng/impedit2.script";
import { LANGUAGE_DONTKNOW } from "../../../i18nlangtag/inc/lang";
import { setupStylePreviewFonts } from "../../source/tbxctrls/tbcontrl.stylepreview";
import {
  COL_AUTO,
  COL_BLACK,
  COL_TRANSPARENT,
  COL_WHITE,
  type Color,
} from "../../../tools/inc/color";
import { FillStyle } from "../../../offapi/com/sun/star/drawing/FillStyle";
import { XATTR_FILLCOLOR, XATTR_FILLSTYLE } from "../../inc/xdef";
import type { XFillStyleItem } from "../../inc/xfillit0";
import type { XFillColorItem } from "../../inc/xflclit";
import type { SvxBrushItem } from "../../../editeng/source/items/frmitems.brush";
import type { SfxItemSet } from "../../../svl/source/items/itemset";
import type { CommonStylePreviewSource, StylePreviewSource } from "./style-preview-state";
import { OUString } from "../../../sal/inc/rtl/ustring";

/** Native current row label/selection and owning pool adapter. */
interface Props {
  readonly id: string;
  readonly name: string;
  readonly selected: boolean;
  readonly source: StylePreviewSource | CommonStylePreviewSource;
}

/** Creates real SVG text at the already resolved source pen and font. Native SVGAttributeWriter decoration semantics are used; no case conversion or script guessing occurs here. @param svg - Actual SVG layer. @param output - Actual source device text operation. @param rtl - Actual host text direction. @param common - Original common preview text fill. @returns Nothing. */
function appendText(
  svg: SVGSVGElement,
  output: BrowserStylePreviewText,
  rtl: boolean,
  common?: { readonly highlight: Readonly<Color> | undefined },
): void {
  const node = document.createElementNS("http://www.w3.org/2000/svg", "text");
  node.textContent = output.text;
  node.setAttribute("x", String(output.x));
  node.setAttribute("y", String(output.y));
  node.setAttribute("fill", output.color);
  node.setAttribute("text-anchor", rtl ? "end" : "start");
  node.style.font = output.cssFont;
  const decorations: string[] = [];
  if (output.font.GetUnderline() !== FontLineStyle.LINESTYLE_NONE) decorations.push("underline");
  if (output.font.GetStrikeout() !== FontStrikeout.STRIKEOUT_NONE) decorations.push("line-through");
  if (common && output.font.GetOverline() !== FontLineStyle.LINESTYLE_NONE)
    decorations.push("overline");
  node.style.textDecorationLine = decorations.length === 0 ? "none" : decorations.join(" ");
  svg.append(node);
  if (common?.highlight) {
    const bounds = node.getBBox();
    const fill = document.createElementNS("http://www.w3.org/2000/svg", "rect");
    fill.setAttribute("x", String(bounds.x));
    fill.setAttribute("y", String(bounds.y));
    fill.setAttribute("width", String(bounds.width));
    fill.setAttribute("height", String(bounds.height));
    fill.setAttribute("fill", browserColor(common.highlight));
    svg.insertBefore(fill, node);
  }
}
/** Keeps the common renderer's paragraph fill and style foreground precedence separate from the toolbar. @param device - Browser paint device. @param row - Target area. @param set - Flattened native attributes. @param source - Common style input. @returns Original optional character fill. */
function paintCommonStyleColors(
  device: BrowserStylePreviewDevice,
  row: Rectangle,
  set: SfxItemSet,
  source: CommonStylePreviewSource,
): Readonly<Color> | undefined {
  const fill = set.GetItem(XATTR_FILLSTYLE) as XFillStyleItem | undefined;
  const color = set.GetItem(XATTR_FILLCOLOR) as XFillColorItem | undefined;
  const fillColor =
    source.paragraph && fill?.GetValue() === FillStyle.SOLID ? color?.GetColorValue() : undefined;
  const background = fillColor && !fillColor.equals(COL_AUTO) ? fillColor : undefined;
  const brush = set.GetItem(SID_ATTR_BRUSH_CHAR) as SvxBrushItem | undefined;
  const highlightColor = brush?.GetColor();
  const highlight =
    highlightColor && !highlightColor.equals(COL_AUTO) && highlightColor.GetAlpha() > 0
      ? highlightColor
      : undefined;
  const foreground = (set.GetItem(SID_ATTR_CHAR_COLOR) as SvxColorItem | undefined)?.GetValue();
  if (background) {
    device.SetFillColor(background);
    device.DrawRect(row);
  }
  if (!source.hidden) {
    if (foreground && !foreground.equals(COL_AUTO)) device.SetTextColor(foreground);
    else {
      const backdrop = background ?? highlight;
      if (backdrop) device.SetTextColor(backdrop.IsDark() ? COL_WHITE : COL_BLACK);
    }
  }
  return highlight;
}

/** Renders one actual source style preview without changing document state or taking focus. Unknown host metrics retain the accessible ordinary label. @param props - Actual row and pool ports. @returns Row host. */
export function StylePreviewRow({ id, name, selected, source }: Props): React.JSX.Element {
  const wrapper = useRef<HTMLSpanElement | null>(null),
    canvas = useRef<HTMLCanvasElement | null>(null),
    svg = useRef<SVGSVGElement | null>(null),
    context = useRef<CanvasRenderingContext2D | null>(null);
  const [canPaint, setCanPaint] = useState(false);
  const common = "kind" in source ? source : undefined;
  const height = common ? 32 : 30;
  const attachCanvas = useCallback(
    /** Binds only a real host context. @param element - Mounted canvas or no node. @returns Nothing. */ (
      element: HTMLCanvasElement | null,
    ) => {
      canvas.current = element;
      context.current = element === null ? null : element.getContext("2d");
      setCanPaint(context.current !== null);
    },
    [],
  );
  useLayoutEffect(
    /** Executes actual source preview paint and releases browser observers when this row/owner changes. @returns Cleanup or nothing without a host device. */ () => {
      const currentContext = context.current;
      if (currentContext === null) return;
      const paintContext = currentContext;
      const box = wrapper.current as HTMLSpanElement,
        element = canvas.current as HTMLCanvasElement,
        layer = svg.current as SVGSVGElement,
        host = common ? box : (box.closest("button") as HTMLButtonElement);
      let active = true;
      let visible = !common || typeof IntersectionObserver === "undefined";
      /** Leaves an ordinary label only for unavailable host font/device metrics;model failures remain visible to the owner. @returns Nothing. */
      function paint(): void {
        if (!active || !visible) return;
        try {
          paintKnown();
        } catch (error) {
          if (!(error instanceof BrowserStylePreviewUnavailable)) throw error;
          layer.replaceChildren();
        }
      }
      /** Measures and draws current host values through native source algorithms. @returns Nothing. */
      function paintKnown(): void {
        box.dataset.previewReady = "false";
        layer.replaceChildren();
        const style = getComputedStyle(host),
          fontHeight = Math.round(Number.parseFloat(style.fontSize));
        // The common renderer leaves the device transparent except for explicit paragraph fills.
        // Its color resolution never consults the host background, which can be non-sRGB CSS.
        let background: Readonly<Color> | undefined = common
          ? COL_TRANSPARENT
          : browserComputedColor(style.backgroundColor);
        let ancestor: HTMLElement | null = host;
        while (!common && background?.GetAlpha() === 0 && ancestor.parentElement !== null) {
          ancestor = ancestor.parentElement;
          background = browserComputedColor(getComputedStyle(ancestor).backgroundColor);
        }
        if (background === undefined || !Number.isFinite(fontHeight) || fontHeight <= 0) return;
        const width = Math.max(
            1,
            host.clientWidth -
              Number.parseFloat(style.paddingLeft) -
              Number.parseFloat(style.paddingRight),
          ),
          ratio = window.devicePixelRatio;
        element.style.width = `${width}px`;
        element.style.height = `${height}px`;
        element.width = Math.ceil(width * ratio);
        element.height = Math.ceil(height * ratio);
        paintContext.setTransform(ratio, 0, 0, ratio, 0, 0);
        layer.setAttribute("width", String(width));
        layer.setAttribute("height", String(height));
        layer.setAttribute("viewBox", `0 0 ${width} ${height}`);
        layer.style.direction = style.direction;
        const ui = new Font();
        ui.SetFamilyName(style.fontFamily);
        ui.SetFontHeight(fontHeight);
        if (common) ui.SetAlignment(TextAlign.ALIGN_BASELINE);
        let highlight: Readonly<Color> | undefined;
        const device = new BrowserStylePreviewDevice(
          paintContext,
          ui,
          style.color,
          { background, fillColor: background, lineColor: undefined },
          /** Emits actual native text operations to browser SVG. @param output - Resolved source text operation. @returns Nothing. */ (
            output,
          ) =>
            appendText(
              layer,
              output,
              style.direction === "rtl",
              common ? { highlight } : undefined,
            ),
        );
        const row = new Rectangle(0, 0, width - 1, height - 1);
        const set = source.getItemSet();
        if (common && !set) return;
        try {
          const toolbar = "controller" in source ? source.controller : undefined;
          const fonts =
            common && set
              ? setupStylePreviewFonts(
                  set,
                  {},
                  common.mapUnit,
                  stylePreviewLogicToCssPixel,
                  TextAlign.ALIGN_BASELINE,
                )
              : (toolbar?.Prepare(set, source.mapUnit) ?? {});
          if (common && set) highlight = paintCommonStyleColors(device, row, set, common);
          const normal = device.GetTextBoundRect(name, 0, name.length)?.GetWidth() ?? 0;
          const foreground = set?.GetItem(SID_ATTR_CHAR_COLOR) as SvxColorItem | undefined;
          if (set !== undefined && !common)
            applyStylePreviewColors(device, row, selected || host.matches(":hover"), {
              ...("colors" in source ? source.colors : undefined),
              ...(foreground === undefined ? {} : { foreground: foreground.GetValue() }),
            });
          const units = new Uint16Array(name.length);
          for (let index = 0; index < name.length; ++index) units[index] = name.charCodeAt(index);
          const text = new OUString(units, units.length);
          try {
            // Native fresh EditEngine defaults are LANGUAGE_DONTKNOW and pool horizontal LTR.
            const types = initPlainParagraphScriptTypes(text, LANGUAGE_DONTKNOW, false);
            const changes = checkStylePreviewScripts(
              text,
              /** Queries the actual initialized paragraph values. @param selection - Original collapsed selection. @returns Native script flags. */ (
                selection,
              ) => getSingleParagraphItemScriptType(types, selection, LANGUAGE_DONTKNOW),
            );
            const bounds = calcStylePreviewBounds(device, name, changes, fonts);
            if (common) {
              drawCommonStylePreviewEntry(device, row, bounds, name, changes, fonts);
              box.dataset.previewReady = "true";
              return;
            }
            const fitted =
              bounds.Bottom() > height
                ? calcStylePreviewBounds(
                    device,
                    name,
                    changes.map(
                      /** Keeps native optimal-size advance measurements separate from the drawing pass. @param change - Actual source run. @returns Independent measurement record. */ (
                        change,
                      ) => ({ ...change }),
                    ),
                    fonts,
                    height / bounds.Bottom(),
                  )
                : bounds;
            toolbar?.ReportWidth(
              id,
              Math.max(normal, fitted.GetWidth() + 10) +
                Number.parseFloat(style.paddingLeft) +
                Number.parseFloat(style.paddingRight),
            );
            drawStylePreviewEntry(device, row, bounds, name, changes, fonts);
            box.dataset.previewReady = "true";
          } finally {
            text.dispose();
          }
        } finally {
          if (common) set?.Dispose();
        }
      }
      const intersection =
        common && typeof IntersectionObserver !== "undefined"
          ? new IntersectionObserver(
              /** Restricts common preview paint to rows in the viewport. @param entries - Visibility changes. @returns Nothing. */
              (entries) => {
                visible = entries[0]?.isIntersecting ?? false;
                paint();
              },
            )
          : undefined;
      intersection?.observe(box);
      paint();
      const observer = new ResizeObserver(paint);
      observer.observe(host);
      host.addEventListener("pointerenter", paint);
      host.addEventListener("pointerleave", paint);
      window.addEventListener("resize", paint);
      document.fonts.addEventListener("loadingdone", paint);
      void document.fonts.ready.then(paint);
      return /** Releases only this row's resources;the document/style/font-state owner stays with the controller. @returns Nothing. */ () => {
        active = false;
        observer.disconnect();
        intersection?.disconnect();
        host.removeEventListener("pointerenter", paint);
        host.removeEventListener("pointerleave", paint);
        window.removeEventListener("resize", paint);
        document.fonts.removeEventListener("loadingdone", paint);
      };
    },
    [id, name, selected, source, canPaint, common, height],
  );
  return (
    <span
      ref={wrapper}
      data-office-style-preview={name}
      data-preview-ready="false"
      className="group/style-preview relative block"
      style={{ width: "100%", maxWidth: "100%", height }}
    >
      <span
        className={`group-data-[preview-ready=true]/style-preview:sr-only ${common ? "flex h-full items-center truncate" : ""}`}
      >
        {name}
      </span>
      <canvas
        ref={attachCanvas}
        aria-hidden="true"
        className="pointer-events-none absolute left-0 top-0 hidden group-data-[preview-ready=true]/style-preview:block"
      />
      <svg
        ref={svg}
        aria-hidden="true"
        className={`pointer-events-none absolute left-0 top-0 ${common ? "block opacity-0 group-data-[preview-ready=true]/style-preview:opacity-100" : "hidden group-data-[preview-ready=true]/style-preview:block"}`}
      />
    </span>
  );
}
