/** @fileoverview Native draw:frame and draw:text-box import for the represented Writer text frame. */
import {
  importBitmapFillProperties,
  importFillProperties,
  type OdfBitmapFillProperties,
  type OdfFillProperties,
} from "../draw/fill-properties";
import { importGraphicClip } from "../style/XMLClipPropertyHandler";
import type { GraphicCrop } from "../../../offapi/com/sun/star/text/GraphicCrop";
import { importGraphicContour, type XMLGraphicContour } from "./XMLTextFrameContourContext";
import { importGraphicRotation } from "../draw/xexptran";
import type { ShadowFormat } from "../../../offapi/com/sun/star/table/ShadowFormat";
import { XMLShadowPropHdl } from "../style/shadwhdl";
import type { OdfBoxProperties } from "../style/bordrhdl";
import { Converter } from "../../../sax/source/tools/converter";
import { FillStyle } from "../../../offapi/com/sun/star/drawing/FillStyle";
import type { XMLTextCursor } from "../../inc/txtimp";
import { FastAttributeList, needFixPositionAfterZ, SvXMLImportContext } from "../core/xmlimp";
import { XMLToken as T } from "../core/xmltoken";
import { SvXMLUnitConverter } from "../core/xmluconv";
import type { XMLTextImportHelper } from "./txtimp";
import { XMLBase64ImportContext } from "../core/XMLBase64ImportContext";
import type { XMLGraphicSource } from "../core/xmlgrhlp";
import {
  importBackgroundColor,
  type OdfBackgroundColor,
  type OdfBackgroundImage,
} from "../style/XMLBackgroundImageContext";
import { XMLTextPropertySetContext } from "./XMLTextPropertySetContext";
import { importStyleHidden } from "../style/xmlstyle";
import { importWritingDirection } from "../style/prhdlfac";
import { importGraphicMirror, importTextConstant, type OdfGraphicMirror } from "./txtprhdl";

/** Represented ODF automatic graphic style values shared with text-frame export. */
export interface XMLTextFrameStyle
  extends OdfFillProperties, OdfBitmapFillProperties, OdfBoxProperties, OdfBackgroundColor {
  readonly autoUpdate?: boolean;
  readonly crop?: GraphicCrop | undefined;
  readonly mirror?: OdfGraphicMirror | undefined;
  readonly anchor?: XMLTextFrameAttributes["anchor"] | undefined;
  readonly frameSize?:
    | Pick<
        XMLTextFrameAttributes,
        "width" | "height" | "minimumWidth" | "minimumHeight" | "relativeWidth" | "relativeHeight"
      >
    | undefined;
  readonly backgroundImage?: OdfBackgroundImage | null;
  readonly fillOpacityName?: string;
  readonly x?: number | undefined;
  readonly y?: number | undefined;
  readonly horizontal?: number | undefined;
  readonly horizontalRelation?: number | undefined;
  readonly toggle?: boolean | undefined;
  readonly vertical?: number | undefined;
  readonly print?: boolean | undefined;
  readonly contentAlignment?: number | undefined;
  readonly verticalRelation?: number | undefined;
  readonly wrap?: number | undefined;
  readonly opaque?: boolean | undefined;
  readonly followTextFlow?: boolean | undefined;
  readonly allowOverlap?: boolean | undefined;
  readonly wrapInfluence?: number | undefined;
  readonly contour?: boolean | undefined;
  readonly contourOutside?: boolean | undefined;
  readonly anchorOnly?: boolean | undefined;
  readonly writingMode?: number | undefined;
  readonly relativeWidthRelation?: number | undefined;
  readonly relativeHeightRelation?: number | undefined;
  readonly protection?:
    Readonly<{ content: boolean; size: boolean; position: boolean }> | undefined;
  readonly shadow?: ShadowFormat | undefined;
  readonly marginLeft?: number | undefined;
  readonly marginRight?: number | undefined;
  readonly marginTop?: number | undefined;
  readonly marginBottom?: number | undefined;
}

/** Original draw:frame attributes with dimensions read from the text box when present. */
export interface XMLTextFrameAttributes {
  readonly rotation?: number;
  readonly name: string;
  readonly anchor: "paragraph" | "char" | "as-char" | "frame" | "page";
  readonly pageNumber?: number | undefined;
  readonly styleName: string;
  readonly x?: number | undefined;
  readonly y?: number | undefined;
  readonly width?: number | undefined;
  readonly height?: number | undefined;
  readonly minimumWidth?: number | undefined;
  readonly minimumHeight?: number | undefined;
  readonly relativeWidth?: number | undefined;
  readonly relativeHeight?: number | undefined;
  readonly splitAllowed?: boolean | undefined;
}

/** Shared SAX calls into the native Writer frame and text ownership. */
export interface XMLTextFrameImportTarget {
  readonly buildId?: string;
  insertGraphicFrame?(
    value: XMLTextFrameAttributes,
    source: XMLGraphicSource,
  ): ((contour: XMLGraphicContour) => void) | undefined;
  beginTextFrame(value: XMLTextFrameAttributes): XMLTextCursor;
  endTextFrame(cursor: XMLTextCursor): void;
}

const converter = new SvXMLUnitConverter("twip");

/** Converts an optional frame measure in the original core unit. @param attrs - Owning attributes. @param token - Original property. @returns Parsed measure. */
function length(attrs: FastAttributeList, token: T): number | undefined {
  const value = attrs.get(token);
  return value === null ? undefined : (converter.convertMeasureToCore(value) ?? undefined);
}

/** Reads the last valid native boolean among the admitted lexical aliases. @param attrs - Source attribute list. @param tokens - Original names. @returns Boolean or absence. */
function boolean(attrs: FastAttributeList, ...tokens: readonly T[]): boolean | undefined {
  let result: boolean | undefined;
  for (const [token, value] of attrs) {
    const output: [boolean] = [false];
    if (tokens.includes(token) && Converter.convertBool(output, value)) result = output[0];
  }
  return result;
}

/** Reads the original relative-size attribute, including scale. @param text - Optional ODF value. @returns Percentage or synced sentinel. */
function percent(text: string | null): number | undefined {
  if (text === "scale" || text === "scale-min") return 255;
  const value = text === null ? null : /^([0-9]+)%$/u.exec(text);
  const number = value === null ? 0 : Number(value[1]);
  return number > 0 && number < 255 ? number : undefined;
}

/** Imports one automatic or named graphic style's represented text-frame properties. */
export class XMLTextFrameStyleContext extends SvXMLImportContext {
  private style: XMLTextFrameStyle = {};
  private readonly name: string;
  private readonly parent: string | undefined;
  private readonly displayName: string | undefined;
  private readonly hidden: boolean;
  private readonly autoUpdate: boolean;

  /** Captures source style identity and its parent. @param attrs - Style header. @param publish - Imports into the Writer style catalogue. @param automatic - Style container kind. @returns Context. */
  constructor(
    attrs: FastAttributeList,
    private readonly publish: (
      name: string,
      style: XMLTextFrameStyle,
      parent?: string,
      displayName?: string,
      hidden?: boolean,
    ) => void,
    automatic = true,
  ) {
    super();
    this.name = attrs.require(T.STYLE_NAME, "graphic style");
    this.parent = attrs.get(T.STYLE_PARENT_STYLE_NAME) ?? undefined;
    this.displayName = automatic ? undefined : (attrs.get(T.STYLE_DISPLAY_NAME) ?? this.name);
    this.hidden = !automatic && importStyleHidden(attrs);
    this.autoUpdate = !automatic && attrs.get(T.STYLE_AUTO_UPDATE) === "true";
  }

  /** Reads scalar graphic properties and delegates element-valued properties. @param element - Original token. @param attrs - Property attributes. @returns Property context. */
  public override createFastChildContext(
    element: T,
    attrs: FastAttributeList,
  ): SvXMLImportContext | null {
    if (element !== T.STYLE_GRAPHIC_PROPERTIES) return null;
    const horizontal = attrs.get(T.STYLE_HORIZONTAL_POS);
    const horizontalMode = importTextConstant("horizontal", horizontal);
    const wrapped = attrs.get(T.STYLE_NUMBER_WRAPPED_PARAGRAPHS);
    const count: [number] = [0];
    const anchorOnly =
      wrapped === "no-limit"
        ? false
        : wrapped !== null && Converter.convertNumber(count, wrapped)
          ? count[0] === 1
          : undefined;
    let writingMode: number | undefined;
    for (const [token, value] of attrs)
      if (token === T.STYLE_WRITING_MODE || token === T.LOEXT_WRITING_MODE)
        writingMode = importWritingDirection(value) ?? writingMode;
    const { fillStyle, ...fill } = importFillProperties(attrs);
    const background = importBackgroundColor(attrs);
    const protection = attrs.get(T.STYLE_PROTECT)?.trim().split(/\s+/u);
    const rawShadow = attrs.get(T.STYLE_SHADOW);
    const opacityName = attrs.get(T.DRAW_OPACITY_NAME);
    const skipSolid =
      fillStyle === FillStyle.SOLID &&
      fill.fillColor === undefined &&
      background.backgroundColor === "transparent";
    const anchor = attrs.get(T.TEXT_ANCHOR_TYPE);
    const frameSize = {
      width: length(attrs, T.SVG_WIDTH),
      height: length(attrs, T.SVG_HEIGHT),
      minimumWidth: length(attrs, T.FO_MIN_WIDTH),
      minimumHeight: length(attrs, T.FO_MIN_HEIGHT),
      relativeWidth: percent(attrs.get(T.STYLE_REL_WIDTH) ?? attrs.get(T.FO_MIN_WIDTH)),
      relativeHeight: percent(attrs.get(T.STYLE_REL_HEIGHT) ?? attrs.get(T.FO_MIN_HEIGHT)),
    };
    this.style = {
      anchor:
        anchor === "paragraph" ||
        anchor === "char" ||
        anchor === "as-char" ||
        anchor === "frame" ||
        anchor === "page"
          ? anchor
          : undefined,
      frameSize: Object.values(frameSize).some(
        /** Tests whether the style authors a size field. @param value - Parsed field. @returns Whether present. */ (
          value,
        ) => value !== undefined,
      )
        ? frameSize
        : undefined,
      ...fill,
      ...(fillStyle === undefined || skipSolid ? {} : { fillStyle }),
      ...importBitmapFillProperties(attrs),
      crop: importGraphicClip(attrs.get(T.FO_CLIP)),
      mirror: importGraphicMirror(attrs.get(T.STYLE_MIRROR)),
      ...background,
      protection: protection?.[0]
        ? {
            content: protection.includes("content"),
            size: protection.includes("size"),
            position: protection.includes("position"),
          }
        : undefined,
      shadow: rawShadow === null ? undefined : new XMLShadowPropHdl().importXML(rawShadow),
      ...(opacityName === null ? {} : { fillOpacityName: opacityName }),
      padding: length(attrs, T.FO_PADDING),
      paddingTop: length(attrs, T.FO_PADDING_TOP),
      paddingBottom: length(attrs, T.FO_PADDING_BOTTOM),
      paddingLeft: length(attrs, T.FO_PADDING_LEFT),
      paddingRight: length(attrs, T.FO_PADDING_RIGHT),
      border: attrs.get(T.FO_BORDER) ?? undefined,
      borderTop: attrs.get(T.FO_BORDER_TOP) ?? undefined,
      borderBottom: attrs.get(T.FO_BORDER_BOTTOM) ?? undefined,
      borderLeft: attrs.get(T.FO_BORDER_LEFT) ?? undefined,
      borderRight: attrs.get(T.FO_BORDER_RIGHT) ?? undefined,
      borderLineWidth: attrs.get(T.STYLE_BORDER_LINE_WIDTH) ?? undefined,
      borderLineWidthTop: attrs.get(T.STYLE_BORDER_LINE_WIDTH_TOP) ?? undefined,
      borderLineWidthBottom: attrs.get(T.STYLE_BORDER_LINE_WIDTH_BOTTOM) ?? undefined,
      borderLineWidthLeft: attrs.get(T.STYLE_BORDER_LINE_WIDTH_LEFT) ?? undefined,
      borderLineWidthRight: attrs.get(T.STYLE_BORDER_LINE_WIDTH_RIGHT) ?? undefined,
      x: length(attrs, T.SVG_X),
      y: length(attrs, T.SVG_Y),
      horizontal: horizontalMode,
      horizontalRelation: importTextConstant(
        "horizontalRelation",
        attrs.get(T.STYLE_HORIZONTAL_REL),
      ),
      toggle:
        horizontalMode === undefined || horizontal === null
          ? undefined
          : ["from-inside", "inside", "outside"].includes(horizontal),
      vertical: importTextConstant("vertical", attrs.get(T.STYLE_VERTICAL_POS)),
      print: boolean(attrs, T.STYLE_PRINT_CONTENT),
      contentAlignment: importTextConstant(
        "textVerticalAdjust",
        attrs.get(T.DRAW_TEXTAREA_VERTICAL_ALIGN),
      ),
      verticalRelation: importTextConstant("verticalRelation", attrs.get(T.STYLE_VERTICAL_REL)),
      wrap: importTextConstant("wrap", attrs.get(T.STYLE_WRAP)),
      contour: boolean(attrs, T.STYLE_WRAP_CONTOUR),
      contourOutside:
        attrs.get(T.STYLE_WRAP_CONTOUR_MODE) === "outside"
          ? true
          : attrs.get(T.STYLE_WRAP_CONTOUR_MODE) === "full"
            ? false
            : undefined,
      opaque: opaque(attrs.get(T.STYLE_RUN_THROUGH)),
      anchorOnly,
      writingMode,
      relativeWidthRelation: importTextConstant(
        "horizontalRelation",
        attrs.get(T.LOEXT_REL_WIDTH_REL),
      ),
      relativeHeightRelation: importTextConstant(
        "verticalRelation",
        attrs.get(T.LOEXT_REL_HEIGHT_REL),
      ),
      followTextFlow: boolean(attrs, T.STYLE_FLOW_WITH_TEXT, T.DRAW_FLOW_WITH_TEXT),
      allowOverlap: boolean(attrs, T.LOEXT_ALLOW_OVERLAP),
      wrapInfluence: importTextConstant(
        "wrapInfluence",
        attrs.get(T.DRAW_WRAP_INFLUENCE_ON_POSITION),
      ),
      marginLeft: length(attrs, T.FO_MARGIN_LEFT),
      marginRight: length(attrs, T.FO_MARGIN_RIGHT),
      marginTop: length(attrs, T.FO_MARGIN_TOP),
      marginBottom: length(attrs, T.FO_MARGIN_BOTTOM),
    };
    return new XMLTextPropertySetContext(
      undefined,
      undefined,
      /** Captures the legacy graphic separately from the modern fill properties. @param image - Legacy image state. @returns Nothing. */
      (image) => {
        this.style = { ...this.style, backgroundImage: image ?? null };
      },
    );
  }

  /** Publishes the represented frame style. @returns Nothing. */
  public override endFastElement(): void {
    const style = this.autoUpdate ? { ...this.style, autoUpdate: true } : this.style;
    this.publish(this.name, style, this.parent, this.displayName, this.hidden);
  }
}

/** Implements the native opaque property lexical conversion. @param value - Graphic run-through style. @returns Whether in front of text, or absence. */
function opaque(value: string | null): boolean | undefined {
  return value === "foreground" ? true : value === "background" ? false : undefined;
}

/** Owns draw:frame until the original text-box child creates the native frame. */
export class XMLTextFrameContext extends SvXMLImportContext {
  private graphicTarget: ((contour: XMLGraphicContour) => void) | undefined;
  private contour: XMLGraphicContour | undefined;

  /** Keeps the frame header and active native text owner. @param target - Writer frame owner. @param helper - Shared text importer. @param attrs - Original outer frame attributes. @returns Context. */
  constructor(
    private readonly target: XMLTextFrameImportTarget,
    private readonly helper: XMLTextImportHelper,
    private readonly attrs: FastAttributeList,
  ) {
    super();
  }

  /** Switches to the original text-box cursor when the frame is a represented text object. @param element - Original child token. @param attrs - Text-box dimensions. @returns Text-box context or native inert fallback. */
  public override createFastChildContext(
    element: T,
    attrs: FastAttributeList,
  ): SvXMLImportContext | null {
    if (element === T.DRAW_CONTOUR_POLYGON || element === T.DRAW_CONTOUR_PATH) {
      this.contour = importGraphicContour(
        attrs,
        element === T.DRAW_CONTOUR_PATH,
        needFixPositionAfterZ(this.target.buildId ?? ""),
      );
      if (this.contour) this.graphicTarget?.(this.contour);
      return null;
    }
    if (element !== T.DRAW_TEXT_BOX && element !== T.DRAW_IMAGE) return null;
    const frame = this.attrs;
    const anchor =
      frame.get(T.TEXT_ANCHOR_TYPE) ?? (element === T.DRAW_IMAGE ? "as-char" : "paragraph");
    if (
      anchor !== "paragraph" &&
      anchor !== "char" &&
      anchor !== "as-char" &&
      anchor !== "frame" &&
      anchor !== "page"
    )
      return null;
    const rawPage = frame.get(T.TEXT_ANCHOR_PAGE_NUMBER) ?? "";
    const number = /^\+?\d+$/.test(rawPage.trim()) ? Number(rawPage) : 0;
    const pageNumber = number >= 1 && number <= 32767 ? number : undefined;
    if (anchor === "page" && (pageNumber === undefined || element === T.DRAW_IMAGE)) return null;
    const value: XMLTextFrameAttributes = {
      name: frame.get(T.DRAW_NAME) ?? "",
      ...(element === T.DRAW_IMAGE
        ? { rotation: importGraphicRotation(frame.get(T.DRAW_TRANSFORM)) }
        : {}),
      styleName: frame.get(T.DRAW_STYLE_NAME) ?? "",
      anchor,
      pageNumber,
      x: length(frame, T.SVG_X),
      y: length(frame, T.SVG_Y),
      width: length(frame, T.SVG_WIDTH),
      height: length(frame, T.SVG_HEIGHT),
      minimumWidth: length(frame, T.FO_MIN_WIDTH) ?? length(attrs, T.FO_MIN_WIDTH),
      minimumHeight: length(frame, T.FO_MIN_HEIGHT) ?? length(attrs, T.FO_MIN_HEIGHT),
      relativeWidth: percent(frame.get(T.STYLE_REL_WIDTH) ?? attrs.get(T.FO_MIN_WIDTH)),
      relativeHeight: percent(frame.get(T.STYLE_REL_HEIGHT) ?? attrs.get(T.FO_MIN_HEIGHT)),
      splitAllowed:
        boolean(frame, T.LOEXT_MAY_BREAK_BETWEEN_PAGES, T.DRAW_MAY_BREAK_BETWEEN_PAGES) ??
        boolean(attrs, T.LOEXT_MAY_BREAK_BETWEEN_PAGES, T.DRAW_MAY_BREAK_BETWEEN_PAGES),
    };
    if (element === T.DRAW_IMAGE) {
      if (this.graphicTarget || !this.target.insertGraphicFrame) return null;
      return new XMLTextFrameGraphicContext(
        attrs.get(T.XLINK_HREF) ?? "",
        /** Inserts the first successfully resolved graphic at the current cursor. @param source - Graphic source. @returns Nothing. */
        (source) => {
          this.graphicTarget = this.target.insertGraphicFrame?.(value, source);
          if (this.contour) this.graphicTarget?.(this.contour);
        },
      );
    }
    const cursor = this.target.beginTextFrame(value);
    this.helper.PushTextFrameCursor(cursor);
    return new XMLTextBoxContext(this.target, this.helper, cursor);
  }
}

/** Owns a graphic frame child until its linked or inline image is available. */
class XMLTextFrameGraphicContext extends SvXMLImportContext {
  private binary: XMLBase64ImportContext | undefined;
  private direct: XMLBase64ImportContext | undefined;
  private inline: Uint8Array | undefined;

  /** Binds the original draw:image source. @param href - Authored link. @param publish - Frame insertion callback. @returns Context. */
  constructor(
    private readonly href: string,
    private readonly publish: (source: XMLGraphicSource) => void,
  ) {
    super();
  }

  /** Gets one output stream for an unlinked graphic. @param element - Child token. @returns Binary context or absence. */
  override createFastChildContext(element: T): SvXMLImportContext | null {
    if (element !== T.OFFICE_BINARY_DATA || this.href || this.binary) return null;
    this.binary = this.createBinaryContext();
    return this.binary;
  }

  /** Buffers the older graphic representation with direct text. @param value - SAX characters. @returns Nothing. */
  override characters(value: string): void {
    if (this.href || this.binary) return;
    this.direct ??= this.createBinaryContext();
    this.direct.characters(value);
  }

  /** Inserts the graphic after the original source is complete. @returns Nothing. */
  override endFastElement(): void {
    if (!this.binary) this.direct?.endFastElement();
    if (this.href) this.publish({ href: this.href });
    else if (this.inline !== undefined) this.publish({ href: "", inline: this.inline });
  }

  /** Opens the image's decoded output sink. @returns Binary context. */
  private createBinaryContext(): XMLBase64ImportContext {
    return new XMLBase64ImportContext(
      /** Retains the decoded image for frame insertion. @param bytes - Encoded graphic bytes. @returns Nothing. */
      (bytes) => {
        this.inline = bytes;
      },
    );
  }
}

/** Delegates text-box content to the same native paragraph/list/table contexts as other text owners. */
class XMLTextBoxContext extends SvXMLImportContext {
  /** Captures the active frame text cursor. @param target - Writer frame owner. @param helper - Shared text importer. @param cursor - Native frame text cursor. @returns Context. */
  constructor(
    private readonly target: XMLTextFrameImportTarget,
    private readonly helper: XMLTextImportHelper,
    private readonly cursor: XMLTextCursor,
  ) {
    super();
  }

  /** Dispatches one native text-box child. @param element - Child token. @param attrs - Child attributes. @returns Native child context. */
  public override createFastChildContext(
    element: T,
    attrs: FastAttributeList,
  ): SvXMLImportContext | null {
    return element === T.DRAW_FRAME
      ? this.helper.CreateTextFrameContext(attrs)
      : this.helper.CreateTextChildContext(element, attrs, "TextBox");
  }

  /** Removes the trailing import paragraph and restores the original parent cursor. @returns Nothing. */
  public override endFastElement(): void {
    try {
      this.target.endTextFrame(this.cursor);
    } finally {
      this.helper.PopTextFrameCursor();
    }
  }
}
