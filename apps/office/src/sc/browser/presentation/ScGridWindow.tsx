/** @fileoverview Controlled browser rendering of ScGridWindow headers, visible cells and inline input; canonical cell/selection/input state stays with the view controller. */
import { ScInputTips } from "./ScInputTips";
import { useWindowTracking } from "../../../vcl/browser/use-window-tracking";
import {
  createCalcGridFrames,
  calcGridBorderStyle,
  calcCellEdgeStyle,
  calcMergedBorderStyle,
} from "./calc-grid-borders";
import { CanSelectStructuralHeader } from "../../source/ui/view/viewfunc.structural";
import { ScHeaderResizeHandle } from "./ScHeaderResizeHandle";
import { ScOutlineWindow } from "./ScOutlineWindow";
import { ScCellDiagonalBorders } from "./ScCellDiagonalBorders";
import { ScCellDataBar } from "./ScCellDataBar";
import { ScCellIconSet } from "./ScCellIconSet";
import { handleConditionalFormat } from "../../source/core/data/fillinfo";
import { ScIndentItem, type ScProtectionAttr } from "../../inc/attrib";
import type { SvxBoxItem } from "../../../editeng/source/items/frmitems";
import { SvxMarginItem } from "../../../svx/source/items/algitem";
import { SvxAdjust, SvxCellHorJustify } from "../../../editeng/inc/svxenum";
import { SpecialText } from "../../../vcl/browser/special-text";
import type { SvxShadowItem } from "../../../editeng/source/items/frmitems.shadow";
import type { SvxHorJustifyItem } from "../../../editeng/inc/justifyitem";
import type { ScTable } from "../../inc/table";
import {
  calcGridInsets,
  columnLabel,
  cellInsets,
  firstVisible,
  getMergedCellRange,
  getReferencePaintRange,
  referenceEdges,
  getGridHeaderMark,
  paneClip,
  CalcGridAxis,
  type CalcPaintBand,
} from "./calc-grid-axis";
import { ScViewData as NativeViewData } from "../../source/ui/inc/viewdata";
import type { ScPatternAttr } from "../../inc/patattr";
import { useLayoutEffect, useRef, type CSSProperties, type PointerEvent } from "react";
import { ViewOption } from "../../inc/viewopti";
import { CellType, CRFlags, ScInputMode } from "../../inc/global";
import { FontLineStyle } from "../../../tools/inc/fontenum";
import { SvxFrameDirection as D } from "../../../editeng/inc/frmdir";
import type { SvxFrameDirectionItem } from "../../../editeng/source/items/frmitems.direction";
import type { SfxBoolItem } from "../../../svl/source/items/cenumitm";
import {
  ATTR_BORDER,
  ATTR_PROTECTION,
  ATTR_WRITINGDIR,
  ATTR_STACKED,
  ATTR_VERTICAL_ASIAN,
  ATTR_LINEBREAK,
  ATTR_HOR_JUSTIFY,
} from "../../inc/scitems";
import { ScCellCornerMarks } from "./ScCellCornerMarks";
import { readFormulaHint, useScNoteOverlay } from "./ScNoteOverlay";
import { ScGridPaneRules } from "./ScGridPaneRules";
import { ScGridOverlays } from "./ScGridOverlays";
import { ScGridRangeHighlight } from "./ScGridVisualAids";
import { ScDetectiveCircle } from "./ScDetectiveCircle";
import { ScValidationOverlay } from "./ScValidationOverlay";
import { hasCellRunEffects } from "../editor/cell-text-runs";
import { beginCalcGridHyperlink } from "./calc-grid-hyperlink";
import { ScCellText } from "./ScCellText";
import { ScCellInput, ScCellInputMirror } from "./ScCellInput";
import { getCellTextLayout, setSyntaxColor } from "../../source/ui/view/output2";
import { calcCellTextLayoutStyle, cellTypography } from "./calc-cell-text-layout";
import type { SvxBrushItem } from "../../../editeng/inc/brushitem";
import { COL_LIGHTGRAY, type Color } from "../../../tools/inc/color";
import { browserColor } from "../../../vcl/browser/color";
import { ScAddress } from "../../inc/address";
import type { ScSplitPos } from "../../source/ui/inc/viewdata";
import type { ScGridWindowProps } from "./ScGridWindow.types";
import {
  calcGridBodyPoint,
  calcSelectionWatchdog,
  measureCalcGridPointer,
  measureCalcHeaderPointer,
} from "./calc-grid-pointer";
import { ScDragRectOverlay } from "./ScDragRectOverlay";
import { useScBlockDrag } from "./use-sc-block-drag";
import { ScRangeFinderOverlay } from "./ScRangeFinderOverlay";
import { useScRangeFinder } from "./use-sc-range-finder";
import { ScAutoFillOverlay } from "./ScAutoFillOverlay";
import { useScPageBreakDrag } from "./use-sc-page-break-drag";
export type { ScGridWindowProps } from "./ScGridWindow.types";
/** Paints a bounded window of actual view-owned cells and emits platform input intents. @param props - Read-only view and controller bindings. @returns Accessible Calc grid. */
export function ScGridWindow(props: ScGridWindowProps): React.JSX.Element {
  const { viewData, viewport, inputMode } = props;
  const headerMark = getGridHeaderMark(viewData, props.highlightHeaders ?? true);
  const tracking = useWindowTracking(true, viewData);
  const hyperlinkPress = useRef(false);
  const editing =
    inputMode === ScInputMode.SC_INPUT_TYPE || inputMode === ScInputMode.SC_INPUT_TABLE;
  const showDraft = editing || inputMode === ScInputMode.SC_INPUT_TOP;
  const grid = useRef<HTMLDivElement>(null);
  const column = viewData.GetCurX(),
    row = viewData.GetCurY(),
    tab = viewData.GetTabNumber();
  const document = viewData.GetDocument();
  const table = document.FetchTable(tab) as ScTable;
  const factor = viewData.GetZoomedPixelsPerTwip();
  const zoom = viewData.GetZoomPercent() / 100;
  const xAxis = new CalcGridAxis(table, viewport, true, document.MaxCol(), factor);
  const yAxis = new CalcGridAxis(table, viewport, false, document.MaxRow(), factor);
  const headings = xAxis.bands.flatMap(
    /** Pairs column headers with their pane. @param band - Horizontal pane. @returns Headings. */
    (band) =>
      band.cells.map(
        /** Pairs one heading with its position owner. @param col - Column. @returns Heading. */
        (col) => ({ col, band }),
      ),
  );
  const paintRows = yAxis.bands.flatMap(
    /** Computes frame adjacency separately in each native pane. @param band - Vertical pane. @returns Painted rows. */
    (band) => {
      const cells = xAxis.bands.flatMap(
        /** Includes borders from the same pane as its column. @param x - Horizontal pane. @returns Cells. */
        (x) => {
          const frames = createCalcGridFrames(viewData, x.cells, band.cells);
          return x.cells.map(
            /** Associates real cells with the paint frame. @param col - Native column. @returns Cell column and frame. */
            (col) => ({ col, x, frames }),
          );
        },
      );
      return band.cells.map(
        /** Pairs a row with its pane borders. @param r - Native row. @returns Grid row metadata. */
        (r) => ({ r, band, cells }),
      );
    },
  );
  const options = viewData.GetOptions();
  const showGrid = options.GetOption(ViewOption.GRID) && viewData.GetShowGrid();
  const gridOnTop = options.GetOption(ViewOption.GRID_ONTOP);
  const gridColor = browserColor(options.GetGridColor());
  const hscroll = options.GetOption(ViewOption.HSCROLL);
  const vscroll = options.GetOption(ViewOption.VSCROLL);
  const themedCursor = options.GetOption(ViewOption.THEMEDCURSOR);
  const showFormulaMarks = options.GetOption(ViewOption.FORMULAS_MARKS);
  const showNoteMarks = options.GetOption(ViewOption.NOTES);
  const syntaxMode = viewData.IsSyntaxMode();
  const sheetRtl = document.IsLayoutRTL(tab);
  const reference = props.referenceRange
    ? referenceEdges(table, getReferencePaintRange(viewData, props.referenceRange))
    : null;
  const inline = sheetRtl ? "right" : "left";
  const headers = viewData.IsHeaderMode();
  const {
    left: headerWidth,
    top: headerHeight,
    headerWidth: rowHeader,
    headerHeight: columnHeader,
    rowGutter,
    columnGutter,
    rowOutline,
    columnOutline,
  } = calcGridInsets(viewData, viewport.rowHeight);
  const noteOverlay = useScNoteOverlay(tab, editing, props.noteEditor, {
    headerWidth,
    headerHeight,
    zoom,
    width: (xAxis.bands.at(-1)?.clipStart ?? 0) + (viewport.bodyWidth ?? 0),
    height: (yAxis.bands.at(-1)?.clipStart ?? 0) + (viewport.bodyHeight ?? 0),
  });
  const geometry = { xAxis, yAxis, headerWidth, headerHeight };
  const currentGeometry = useRef(geometry);
  useLayoutEffect(
    /** Keeps the window capture synchronized after pane scrolling. @returns Nothing. */ () => {
      currentGeometry.current = geometry;
    },
  );
  const rangeFinder = useScRangeFinder(grid, viewData, geometry, props.rangeFinder);
  const pageBreakDrag = useScPageBreakDrag(
    grid,
    viewData,
    props.pageBreakData,
    geometry,
    props.pageBreakDrag,
    !editing && !props.referenceMode && !props.paintbrush && !props.auditCell,
  );
  const dragHandlers = props.rangeFinder ? rangeFinder.handlers : pageBreakDrag.handlers;
  const blockDrag = useScBlockDrag(
    grid,
    viewData,
    geometry,
    props.blockDrag,
    inputMode === ScInputMode.SC_INPUT_NONE &&
      !props.referenceMode &&
      !props.paintbrush &&
      !props.auditCell,
  );
  const columnLayout = viewport.frozenColumns ? "grid grid-cols-1 grid-rows-1" : "";
  const activePart = viewData.GetActivePart();
  /** Combines left/right and top/bottom view identities. @param x - Horizontal band. @param y - Vertical band. @returns Native pane. */
  function part(x: CalcPaintBand, y: CalcPaintBand): ScSplitPos {
    return ((xAxis.bands.length > 1 && !x.leading ? 1 : 0) | (!y.leading ? 2 : 0)) as ScSplitPos;
  }
  /** Produces distinct ARIA IDs when a normal split can show the same cell twice. @param col - Column. @param rowIndex - Row. @param pane - Pane. @param merged - Whether this ID covers a merged range. @returns Cell ID. */
  function idFor(col: number, rowIndex: number, pane: ScSplitPos, merged = false): string {
    return `${props.idPrefix}-${tab}-${col}-${rowIndex}${viewport.splitColumns || viewport.splitRows || (merged && xAxis.bands.length * yAxis.bands.length > 1) ? `-${pane}` : ""}`;
  }
  const cursor = new ScAddress(column, row, tab);
  const activeMerge = getMergedCellRange(
    document,
    cursor,
    document.GetPattern(cursor) as ScPatternAttr,
  );
  const startColumn = activeMerge?.aStart.Col() ?? column,
    startRow = activeMerge?.aStart.Row() ?? row,
    endColumn = activeMerge?.aEnd.Col() ?? column,
    endRow = activeMerge?.aEnd.Row() ?? row;
  const columnBand = xAxis.bands.find(
    /** Locates the cursor only in the active normal pane. @param band - Candidate. @returns Whether the cell is in this pane. */
    (band) =>
      firstVisible(band, startColumn, endColumn) !== undefined &&
      (!viewport.splitColumns || band.leading === !(activePart & 1)),
  );
  const rowBand = yAxis.bands.find(
    /** Locates the cursor only in the active normal pane. @param band - Candidate. @returns Whether the cell is in this pane. */
    (band) =>
      firstVisible(band, startRow, endRow) !== undefined &&
      (!viewport.splitRows || band.leading === !(activePart & 2)),
  );
  const activeId =
    columnBand && rowBand
      ? idFor(startColumn, startRow, part(columnBand, rowBand), !!activeMerge)
      : undefined;
  const editorPattern = showDraft
    ? document.GetPattern(new ScAddress(startColumn, startRow, tab))
    : undefined;
  /** Measures one EditView against its own pane edges. @param columnBand - Pane columns. @param rowBand - Pane rows. @returns Draft geometry and text settings. */
  function editLayout(columnBand: CalcPaintBand, rowBand: CalcPaintBand) {
    let editorRuns = props.inputRuns;
    let growWidth: ((editor: HTMLElement) => void) | undefined;
    const x = xAxis.Position(columnBand, startColumn) + 2;
    const y = yAxis.Position(rowBand, startRow) + 2;
    const width = Math.max(0, xAxis.Extent(startColumn, endColumn) - 4);
    const height = Math.max(0, yAxis.Extent(startRow, endRow) - 4);
    const [left, right] = activeMerge
      ? xAxis.ClipSpan(columnBand, x, width)
      : cellInsets(columnBand, x, width);
    const [top, bottom] = activeMerge
      ? yAxis.ClipSpan(rowBand, y, height)
      : cellInsets(rowBand, y, height);
    const address = new ScAddress(startColumn, startRow, tab);
    // EditGrowX uses the cell attributes directly. The display-only
    // suppression of line breaking for ordinary numbers does not apply.
    const vertical =
      (editorPattern?.GetItem(ATTR_STACKED) as SfxBoolItem | undefined)?.GetValue() &&
      (editorPattern?.GetItem(ATTR_VERTICAL_ASIAN) as SfxBoolItem | undefined)?.GetValue();
    const align = vertical
      ? SvxCellHorJustify.Left
      : ((editorPattern?.GetItem(ATTR_HOR_JUSTIFY) as SvxHorJustifyItem | undefined)?.GetValue() ??
        SvxCellHorJustify.Standard);
    const wrap =
      !vertical &&
      (align === SvxCellHorJustify.Block ||
        (editorPattern?.GetItem(ATTR_LINEBREAK) as SfxBoolItem | undefined)?.GetValue());
    const standard = align === SvxCellHorJustify.Standard;
    const adjust = standard ? viewData.GetEditAdjust() : undefined;
    const rightAdjusted =
      standard &&
      (adjust === undefined
        ? document.GetCellType(address) === CellType.CELLTYPE_VALUE
        : adjust === SvxAdjust.Right);
    const writing = (
      editorPattern?.GetItem(ATTR_WRITINGDIR) as SvxFrameDirectionItem | undefined
    )?.GetValue();
    const editDirection =
      writing === D.Horizontal_RL_TB ? "rtl" : writing === D.Horizontal_LR_TB ? "ltr" : "auto";
    if (!wrap) {
      /** Measures the active surface and expands across cells without changing sheet geometry. @param editor - Draft control. @returns Nothing. */
      growWidth = (editor) => {
        const dynamic = standard && !rightAdjusted && adjust !== SvxAdjust.Left;
        if (dynamic) editor.style.minWidth = "";
        const toLeft =
          align === SvxCellHorJustify.Right ||
          (adjust === SvxAdjust.Right && !viewData.GetEditAdjustIsForNumber()) ||
          (dynamic && getComputedStyle(editor).direction === "rtl");
        const direction = vertical
          ? "after"
          : align === SvxCellHorJustify.Center
            ? "both"
            : toLeft !== sheetRtl
              ? "before"
              : "after";
        const [before, after] = xAxis.EditGrowX(
          columnBand,
          startColumn,
          endColumn,
          x,
          width,
          editor.scrollWidth,
          direction,
        );
        editor.style.minWidth = `${width + before + after}px`;
        editor.style.marginRight = sheetRtl ? `${-before}px` : "";
        editor.style.marginLeft = sheetRtl ? "" : `${-before}px`;
      };
    }
    // Use the EditEngine surface for vertical writing and wrapped lines.
    if (wrap || vertical) editorRuns ??= [];
    // ScViewData::EditGrowY expands by whole rows up to the edge of this pane.
    const limit = Math.max(height, yAxis.PaneEnd(rowBand) - y);
    const formula =
      startRow === endRow &&
      !(table.GetRowFlagsRange(startRow).maValue & CRFlags.ManualSize) &&
      !props.inputText.includes("\n") &&
      (props.inputText.startsWith("=") || !props.inputText);
    /** Extends the edit area using the native hundredth-millimetre clipping allowance. @param required - Text height in CSS pixels. @returns Visible height. */
    const growEditor = (required: number) => {
      let extent = height;
      const extra = (96 * zoom) / 25.4;
      for (const next of rowBand.cells) {
        if (extent >= limit || extent + extra * (formula && extent === height ? 2 : 1) >= required)
          break;
        if (next > endRow) extent += yAxis.Extent(next, next);
      }
      return Math.min(limit, extent);
    };
    const style: CSSProperties = {
      ...(vertical
        ? { writingMode: "vertical-rl", textOrientation: "mixed", direction: "ltr" }
        : {}),
      textAlign: rightAdjusted
        ? "right"
        : adjust === SvxAdjust.Left
          ? "left"
          : (["start", "left", "center", "right", "justify", "left"] as const)[align],
      ...(wrap ? { whiteSpace: "pre-wrap", overflowWrap: "anywhere" } : {}),
      ...(editorPattern ? cellTypography(editorPattern, undefined, zoom).style : {}),
      [inline]: headerWidth + x,
      top: headerHeight + y,
      // Both the editor and its input-line mirror must paint above sticky rows (4).
      zIndex: viewport.frozenRows && rowBand.leading ? 5 : undefined,
      clipPath: paneClip(top, right, bottom, left, sheetRtl),
      width,
      height,
    };
    return { style, runs: editorRuns, direction: editDirection, growWidth, growEditor } as const;
  }
  const layout = editing && columnBand && rowBand ? editLayout(columnBand, rowBand) : undefined;
  const editorStyle = layout?.style;
  useLayoutEffect(
    /** Restores the worksheet client when editing ends. @returns Nothing. */ () => {
      if (inputMode === ScInputMode.SC_INPUT_NONE) grid.current?.focus();
    },
    [inputMode],
  );
  /** Maps the actual browser pointer through native visible row/column geometry. @param target - Browser hit target. @param body - Coordinates relative to the worksheet. @returns Native cell. */
  function pointerCell(
    target: EventTarget | null,
    body: ReturnType<typeof calcGridBodyPoint>,
  ): ScAddress {
    if (target instanceof Element) {
      const cell = target.closest<HTMLElement>("[data-calc-column][data-calc-row]");
      if (cell)
        return new ScAddress(Number(cell.dataset.calcColumn), Number(cell.dataset.calcRow), tab);
    }
    const current = currentGeometry.current;
    const { x, y } = body;
    return new ScAddress(current.xAxis.Hit(x), current.yAxis.Hit(y), tab);
  }
  /** Captures one cell/header gesture and repeats out-of-client motion at the native selection-engine interval. @param event - Actual left-button press. @param kind - Hit-tested surface. @param start - Native selection admission. @param pane - Capturing cell window. @returns Nothing. */
  function track(
    event: PointerEvent<HTMLElement>,
    kind: "cell" | "column" | "row",
    start: () => void,
    pane?: ScSplitPos,
  ): void {
    let switchPoint: { x: number; y: number } | undefined;
    const watchdog = calcSelectionWatchdog(
      grid,
      /** Returns the gesture insets. @returns Worksheet geometry. */ () => currentGeometry.current,
      kind,
      /** Applies a sampled selection point. @param pointer - Captured coordinates. @param body - Worksheet position. @returns Nothing. */
      (pointer, body) => {
        const client = grid.current;
        if (!client) return;
        const { x, y } = body;
        if (switchPoint?.x === x && switchPoint.y === y) return;
        switchPoint = undefined;
        const current = currentGeometry.current;
        if (
          pane !== undefined &&
          kind !== "cell" &&
          client.clientWidth > 0 &&
          client.clientHeight > 0
        ) {
          const hit = measureCalcHeaderPointer(body, current, pane, kind);
          if (hit.switchTo !== undefined) {
            pane = hit.switchTo;
            props.onActivatePane?.(pane);
            switchPoint = { x, y };
            return;
          }
          const endpoint =
            kind === "column"
              ? new ScAddress(hit.index, viewData.GetPosY((pane & 2) >> 1), tab)
              : new ScAddress(viewData.GetPosX(pane & 1), hit.index, tab);
          props.onDrag?.(endpoint, kind);
          if (hit.outside) props.onReveal?.(endpoint, kind, pane);
          return;
        }
        let position: ScAddress;
        if (
          kind === "cell" &&
          pane !== undefined &&
          (current.xAxis.bands.length > 1 || current.yAxis.bands.length > 1)
        ) {
          const { point: cell, switchTo } = measureCalcGridPointer(
            client,
            pointer,
            current,
            viewData,
            false,
            pane,
          );
          position = new ScAddress(cell.column, cell.row, tab);
          if (switchTo !== undefined) {
            pane = switchTo;
            props.onActivatePane?.(pane);
            switchPoint = { x, y };
            watchdog.resetInterval();
          }
        } else {
          const edge =
            kind === "cell" &&
            (x === 0 || y === 0) &&
            client.clientWidth > 0 &&
            client.clientHeight > 0;
          position = pointerCell(
            edge ? null : (pointer.target ?? null),
            edge ? calcGridBodyPoint(client, pointer, current, true) : body,
          );
        }
        props.onDrag?.(position, kind);
        if (!switchPoint) props.onReveal?.(position, kind, pane);
      },
      /** Reads the pane after frozen window promotion. @returns Current capture. */ () => pane,
    );
    tracking.StartTracking(event, {
      /** A header press also starts a selection move in ScHeaderControl. @returns Nothing. */
      onStart: () => {
        start();
        if (kind !== "cell") watchdog.resetInterval();
      },
      onMove: watchdog.move,
      /** SelMouseButtonUp stops the timer without advancing the endpoint again. @param cancelled - Whether tracking was cancelled. @returns Nothing. */
      onEnd: (cancelled) => {
        watchdog.stop();
        props.onPointerEnd?.(cancelled);
      },
    });
  }
  /** Uses the shared Writer/VCL window tracking owner for actual cell selection and formula pointing. @param position - Initial cell. @param pane - Hit pane. @param event - Initial pointer. @returns Nothing. */
  function point(position: ScAddress, pane: ScSplitPos, event: PointerEvent<HTMLDivElement>): void {
    if (event.button !== 0) return;
    if (props.auditCell) {
      grid.current?.focus();
      if (!(event.altKey || event.ctrlKey || event.metaKey || event.shiftKey))
        props.auditCell(position);
      return;
    }
    if (event.altKey) return;
    if (!props.referenceMode) {
      props.onActivatePane?.(pane);
      grid.current?.focus();
    }
    if (
      blockDrag.begin(
        event,
        position,
        /** Completes an ordinary click inside the mark. @returns Nothing. */ () => {
          props.onSelect(position, event);
          props.onPointerEnd?.(false);
        },
      )
    )
      return;
    track(
      event,
      "cell",
      /** Admits the actual native cell gesture without committing a formula. @returns Nothing. */ () =>
        props.onSelect(position, event),
      pane,
    );
  }
  /** Locates the header while retaining the other pane axis. @param columnHeader - Column or row. @param band - Pressed band. @returns Capture pane. */
  function headerPane(columnHeader: boolean, band: CalcPaintBand): ScSplitPos {
    const pane = columnHeader
      ? (activePart & 2) | (xAxis.bands.length > 1 && !band.leading ? 1 : 0)
      : (activePart & 1) | (band.leading ? 0 : 2);
    return pane as ScSplitPos;
  }
  /** Applies ScHeaderControl selection permissions at the time of the gesture, before selecting or sizing.
   * @param columnHeader - Whether this is a column.
   * @param index - Hit header.
   * @param band - Physical header band.
   * @returns Capture handlers for the header and its resize boundary.
   */
  function headerEvents(columnHeader: boolean, index: number, band: CalcPaintBand) {
    /** Activates the pressed pane while retaining the orthogonal split and formula editor.
     * @param event - Header or boundary gesture.
     * @returns Nothing.
     */
    function activate(event: React.MouseEvent<HTMLDivElement>): void {
      if (event.button !== 0 || (event.type === "click" && event.detail !== 0)) return;
      // Formula presses check protection on the border-adjusted target in pointHeader.
      if (event.type === "pointerdown" && props.referenceMode && showDraft) return;
      if (!CanSelectStructuralHeader(viewData, index, columnHeader)) {
        event.preventDefault();
        event.stopPropagation();
        return;
      }
      if (event.altKey || props.referenceMode) return;
      const pane = headerPane(columnHeader, band);
      if (pane !== activePart) props.onActivatePane?.(pane);
      grid.current?.focus({ preventScroll: true });
    }
    return {
      onPointerDownCapture: activate,
      onDoubleClickCapture: activate,
      onClickCapture: activate,
    };
  }
  /** Tracks whole-axis references and selections through the same pointer lifetime. @param kind - Header axis. @param index - Header entry. @param band - Pressed band. @param event - Header press. @returns Nothing. */
  function pointHeader(
    kind: "column" | "row",
    index: number,
    band: CalcPaintBand,
    event: PointerEvent<HTMLButtonElement>,
  ): void {
    if (event.altKey) return;
    const client = grid.current;
    if (props.referenceMode && showDraft) {
      // Formula headers use GetMousePos directly, without the selection
      // engine timer, pane promotion or automatic scrolling.
      const columns = kind === "column";
      /** Maps a reference sample inside the original header window. @param pointer - Client point. @returns Header index. */
      const hit = (pointer: Pick<globalThis.PointerEvent, "clientX" | "clientY">): number => {
        if (!client?.clientWidth || !client.clientHeight) return index;
        const current = currentGeometry.current;
        const axis = columns ? current.xAxis : current.yAxis;
        const body = calcGridBodyPoint(client, pointer, current);
        const captured = band.leading ? axis.bands[0] : axis.bands.at(-1);
        return axis.HeaderHit(columns ? body.x : body.y, captured ?? band);
      };
      const first = hit(event);
      if (!CanSelectStructuralHeader(viewData, first, columns)) {
        event.preventDefault();
        return;
      }
      tracking.StartTracking(event, {
        /** Starts the whole-axis reference. @returns Nothing. */
        onStart: () => props.onHeader(kind, first, event),
        /** Updates only the moving reference endpoint. @param pointer - Captured move. @returns Nothing. */
        onMove: (pointer) => {
          const next = hit(pointer);
          props.onDrag?.(new ScAddress(columns ? next : 0, columns ? 0 : next, tab), kind);
        },
        /** Ends header reference tracking. @param cancelled - Whether capture was cancelled. @returns Nothing. */
        onEnd: (cancelled) => props.onPointerEnd?.(cancelled),
      });
      return;
    }
    track(
      event,
      kind,
      /** Admits the actual native header gesture with source modifiers. @returns Nothing. */ () =>
        props.onHeader(kind, index, event),
      headerPane(kind === "column", band),
    );
  }
  /** Resolves the far half of a border to the last coincident hidden entry. @param width - Column axis. @param index - Visible header. @returns Admitted hit or undefined for a protected entry. */
  function trailingEntry(width: boolean, index: number): number | undefined {
    const next = index + 1;
    if (next > (width ? document.MaxCol() : document.MaxRow())) return index;
    const last: [number] = [next];
    if (!(width ? table.ColHidden(next, undefined, last) : table.RowHidden(next, undefined, last)))
      return index;
    return CanSelectStructuralHeader(viewData, last[0], width) ? last[0] : undefined;
  }
  /** Clips one header at its pane divider. @param axis - Header axis. @param band - Pane band. @param index - Header position. @returns CSS clipping rectangle. */
  function headerClip(axis: CalcGridAxis, band: CalcPaintBand, index: number): string | undefined {
    const column = axis === xAxis;
    const size = column ? table.GetColWidth(index) : table.GetRowHeight(index);
    const [start, end] = cellInsets(
      band,
      axis.Position(band, index),
      NativeViewData.ToPixel(size, factor),
    );
    return column ? paneClip(0, end, 0, start, sheetRtl) : paneClip(start, 0, end, 0);
  }
  const formats = table.GetCondFormList();
  formats.startRendering();
  const captions: React.JSX.Element[] = [];
  const content = (
    <div
      dir={sheetRtl ? "rtl" : "ltr"}
      className="relative flex min-h-0 flex-1 overflow-hidden text-[13px] text-slate-900"
    >
      <div
        ref={grid}
        dir={sheetRtl ? "rtl" : "ltr"}
        role="grid"
        data-office-retain-editor-focus=""
        data-calc-paintbrush={props.paintbrush || undefined}
        aria-label="Spreadsheet"
        aria-rowcount={document.MaxRow() + 1 + Number(headers)}
        aria-colcount={document.MaxCol() + 1 + Number(headers)}
        aria-activedescendant={activeId}
        data-horizontal-scrollbar={hscroll}
        data-vertical-scrollbar={vscroll}
        style={
          {
            "--calc-grid-color": gridColor,
            cursor: props.paintbrush
              ? "copy"
              : (blockDrag.preview?.cursor ??
                rangeFinder.cursor ??
                pageBreakDrag.cursor ??
                (props.auditCell || themedCursor ? "crosshair" : undefined)),
          } as CSSProperties
        }
        tabIndex={0}
        onPointerMove={dragHandlers.onPointerMove}
        onPointerLeave={dragHandlers.onPointerLeave}
        onPointerDownCapture={
          /** Dismisses notes before the active overlay claims the press. @param event - Grid pointer. @returns Nothing. */ (
            event,
          ) => {
            noteOverlay.hide();
            dragHandlers.onPointerDownCapture(event);
          }
        }
        onWheelCapture={noteOverlay.hide}
        onScroll={(event) => {
          noteOverlay.hide();
          props.onScroll(event);
        }}
        onKeyDown={
          /** Leaves nested editor and header keys with their owners. @param event - Platform key. @returns Nothing. */ (
            event,
          ) => {
            if (
              event.target !== event.currentTarget ||
              noteOverlay.handleKey(event, activeId, document.GetNote(cursor))
            )
              return;
            props.onKeyDown(event);
          }
        }
        className="calc-sheet-grid min-h-0 flex-1 select-none overflow-auto bg-white text-[13px] text-slate-900 outline-none"
      >
        <div
          className="relative"
          style={{
            width: viewport.scrollWidth,
            height: viewport.scrollHeight,
          }}
        >
          {headers && (
            <div
              role="row"
              aria-rowindex={1}
              className={`sticky top-0 z-10 bg-slate-50 ${columnLayout}`}
              style={{
                height: columnHeader,
                top: columnGutter,
              }}
            >
              <div
                role="columnheader"
                aria-label="Select all cells"
                className="sticky z-[11] col-start-1 row-start-1 border-b border-e border-slate-300 bg-slate-50"
                style={{ [inline]: rowGutter, width: rowHeader, height: columnHeader }}
              >
                <button
                  type="button"
                  aria-label="Select all cells"
                  onPointerDown={
                    /** ScCornerButton selects on press and never takes focus from a formula editor. @param event - Header press. @returns Nothing. */
                    (event) => {
                      event.preventDefault();
                      if (props.referenceMode) return;
                      grid.current?.focus();
                      props.onHeader("all", 0, event);
                    }
                  }
                  onClick={
                    /** Handles keyboard activation without repeating pointer selection. @param event - Platform click. @returns Nothing. */
                    (event) => {
                      if (event.detail !== 0) return;
                      if (props.referenceMode) return;
                      grid.current?.focus();
                      props.onHeader("all", 0, event);
                    }
                  }
                  className="block h-full w-full"
                >
                  <span className="sr-only">Select all cells</span>
                </button>
              </div>
              {headings.map(
                /** Renders the native column header in its own pane. @param heading - Column and band. @returns Heading. */
                ({ col, band }) => {
                  const fixedColumn = viewport.frozenColumns && band.leading;
                  return (
                    <div
                      key={`${col}:${band.leading}`}
                      {...headerEvents(true, col, band)}
                      role="columnheader"
                      aria-colindex={col + 1 + Number(headers)}
                      data-highlighted={
                        headerMark && col >= headerMark.aStart.Col() && col <= headerMark.aEnd.Col()
                      }
                      aria-label={`Column ${columnLabel(col)}`}
                      style={{
                        [inline]:
                          headerWidth +
                          (fixedColumn ? 0 : viewport.scrollLeft) +
                          xAxis.Position(band, col),
                        clipPath: headerClip(xAxis, band, col),
                        width: NativeViewData.ToPixel(table.GetColWidth(col), factor),
                        height: viewport.rowHeight,
                      }}
                      className={`${fixedColumn ? "sticky z-[1] col-start-1 row-start-1 self-start" : "absolute top-0"} border-b border-e border-slate-300 bg-slate-50 text-center font-normal data-[highlighted=true]:bg-sky-100`}
                    >
                      <button
                        type="button"
                        aria-label={`Column ${columnLabel(col)}`}
                        onPointerDown={
                          /** Starts native whole-column reference tracking. @param event - Header press. @returns Nothing. */ (
                            event,
                          ) => pointHeader("column", col, band, event)
                        }
                        onClick={
                          /** Routes column selection with native modifiers intact. @param event - Platform click. @returns Nothing. */ (
                            event,
                          ) => {
                            if (event.detail === 0) props.onHeader("column", col, event);
                          }
                        }
                        className="block h-full w-full"
                      >
                        {columnLabel(col)}
                      </button>
                      {props.headerSizing && (
                        <ScHeaderResizeHandle
                          owner={viewData}
                          width={true}
                          index={col}
                          label={`column ${columnLabel(col)}`}
                          disabled={inputMode !== ScInputMode.SC_INPUT_NONE}
                          sizing={props.headerSizing}
                          trailingEntry={trailingEntry}
                        />
                      )}
                    </div>
                  );
                },
              )}
            </div>
          )}
          {paintRows.map(
            /** Renders a visible row with pane-specific cells and borders. @param entry - Row and paint bands. @returns Grid row. */
            ({ r, band, cells }) => (
              <div
                key={`${r}:${band.leading}`}
                role="row"
                aria-rowindex={r + 1 + Number(headers)}
                // Cells paint their own backgrounds. An opaque sticky row hides merges from above.
                className={`${viewport.frozenRows && band.leading ? "sticky z-[4]" : "absolute start-0"} pointer-events-none w-full ${columnLayout}`}
                style={{
                  top:
                    (viewport.frozenRows && band.leading ? 0 : viewport.scrollTop) +
                    headerHeight +
                    yAxis.Position(band, r),
                  height: NativeViewData.ToPixel(table.GetRowHeight(r), factor),
                }}
              >
                {headers && (
                  <div
                    {...headerEvents(false, r, band)}
                    role="rowheader"
                    aria-colindex={1}
                    aria-label={`Row ${r + 1}`}
                    data-highlighted={
                      headerMark && r >= headerMark.aStart.Row() && r <= headerMark.aEnd.Row()
                    }
                    style={{
                      [inline]: rowGutter,
                      clipPath: headerClip(yAxis, band, r),
                      width: rowHeader,
                      height: NativeViewData.ToPixel(table.GetRowHeight(r), factor),
                    }}
                    className="pointer-events-none sticky z-[3] col-start-1 row-start-1 border-b border-e border-slate-300 bg-slate-50 text-center font-normal data-[highlighted=true]:bg-sky-100"
                  >
                    <button
                      type="button"
                      aria-label={`Row ${r + 1}`}
                      onPointerDown={
                        /** Starts native whole-row reference tracking. @param event - Header press. @returns Nothing. */ (
                          event,
                        ) => pointHeader("row", r, band, event)
                      }
                      onClick={
                        /** Routes row selection. @param event - Platform click. @returns Nothing. */ (
                          event,
                        ) => {
                          if (event.detail === 0) props.onHeader("row", r, event);
                        }
                      }
                      className={
                        // Sticky row headers stack above the previous resize handle. Leave its
                        // five trailing pixels available without clipping the row number.
                        props.headerSizing &&
                        inputMode === ScInputMode.SC_INPUT_NONE &&
                        band.cells[0] !== r
                          ? "block h-full w-full before:pointer-events-auto before:absolute before:inset-x-0 before:bottom-0 before:top-[5px]"
                          : "pointer-events-auto block h-full w-full"
                      }
                    >
                      {r + 1}
                    </button>
                    {props.headerSizing && (
                      <ScHeaderResizeHandle
                        owner={viewData}
                        width={false}
                        index={r}
                        label={`row ${r + 1}`}
                        disabled={inputMode !== ScInputMode.SC_INPUT_NONE}
                        sizing={props.headerSizing}
                        trailingEntry={trailingEntry}
                      />
                    )}
                  </div>
                )}
                {cells.map(
                  /** Paints a cell using its native value and pane-specific borders. @param entry - Column and pane border data. @returns Cell. */
                  ({ col, x, frames }) => {
                    const fixedColumn = viewport.frozenColumns && x.leading;
                    const visible = new ScAddress(col, r, tab);
                    const visiblePattern = document.GetPattern(visible) as ScPatternAttr;
                    const merge = getMergedCellRange(document, visible, visiblePattern);
                    const position = merge?.aStart ?? visible;
                    const firstCol = position.Col(),
                      firstRow = position.Row(),
                      lastCol = merge?.aEnd.Col() ?? col,
                      lastRow = merge?.aEnd.Row() ?? r;
                    if (
                      merge &&
                      (firstVisible(x, firstCol, lastCol) !== col ||
                        firstVisible(band, firstRow, lastRow) !== r)
                    )
                      return null;
                    const cell = props.getCell(position);
                    const note = document.GetNote(position);
                    const pattern = (merge && document.GetPattern(position)) || visiblePattern;
                    const conditionalInfo = handleConditionalFormat(document, position);
                    const conditional = conditionalInfo?.pConditionSet;
                    const dataBar = conditionalInfo?.pDataBar;
                    const iconSet = conditionalInfo?.pIconSet;
                    const hideValue =
                      dataBar?.mbShowValue === false || iconSet?.mbShowValue === false;
                    let background: Readonly<Color> | undefined;
                    if (syntaxMode && document.IsTabProtected(tab)) {
                      const protection = pattern.GetItem(ATTR_PROTECTION) as ScProtectionAttr;
                      if (protection.GetProtection() || protection.GetHideCell())
                        background = COL_LIGHTGRAY;
                    } else if (!syntaxMode) {
                      background =
                        conditionalInfo?.mxColorScale ??
                        (pattern.GetItem(148, conditional) as SvxBrushItem).GetColor();
                    }
                    if (props.pageBreakData && !props.pageBreakData.Contains(visible))
                      background = COL_LIGHTGRAY;
                    const type =
                      syntaxMode || showFormulaMarks
                        ? document.GetCellType(position)
                        : CellType.CELLTYPE_NONE;
                    const formulaHint =
                      showFormulaMarks && type === CellType.CELLTYPE_FORMULA
                        ? readFormulaHint(document, position)
                        : undefined;
                    const {
                      style: fontStyle,
                      outlined,
                      shadowed,
                      relief,
                      underline,
                      lineColor,
                      fontColor,
                    } = cellTypography(pattern, conditional, zoom);
                    const color = syntaxMode
                      ? (setSyntaxColor(type) ?? fontColor.getFinalColor())
                      : (cell.color ?? fontColor.getFinalColor());
                    const pane = part(x, band);
                    const cellId = idFor(firstCol, firstRow, pane, !!merge);
                    // ShowAllCursors paints the same address in each visible pane.
                    // Only the active copy owns focus, the input and cell controls.
                    const active = cellId === activeId;
                    const atCursor = firstCol === startColumn && firstRow === startRow;
                    const draftHere =
                      showDraft && atCursor && (active || (col === firstCol && r === firstRow));
                    if (draftHere && !(editing && active))
                      captions.push(
                        <ScCellInputMirror
                          key={`draft-${cellId}`}
                          pane={pane}
                          {...editLayout(x, band)}
                          selection={active ? props.inputSelection : undefined}
                          zoom={zoom}
                          value={props.inputText}
                          pattern={editorPattern ?? undefined}
                        />,
                      );
                    const cursorStyle =
                      !atCursor || draftHere
                        ? ""
                        : active
                          ? "outline-indigo-700"
                          : "outline-sky-500";
                    const marks = viewData.GetMarkData();
                    const selected =
                      (!(marks.IsMarked() || marks.IsMultiMarked()) && atCursor) ||
                      (marks.IsCellMarked(firstCol, firstRow) &&
                        !(
                          marks.IsMarked() &&
                          marks.IsMarkNegative() &&
                          marks.GetMarkArea().Contains(position)
                        ));
                    const writing = (
                      pattern.GetItem(ATTR_WRITINGDIR, conditional) as SvxFrameDirectionItem
                    ).GetValue();
                    const textDirection =
                      writing === D.Horizontal_RL_TB
                        ? "rtl"
                        : writing === D.Horizontal_LR_TB
                          ? "ltr"
                          : undefined;
                    const left = xAxis.Position(x, firstCol),
                      top = yAxis.Position(band, firstRow),
                      width = xAxis.Extent(firstCol, lastCol),
                      height = yAxis.Extent(firstRow, lastRow);
                    const [clipLeft, clipRight] = merge
                      ? xAxis.ClipSpan(x, left, width)
                      : cellInsets(x, left, width);
                    const [clipTop, clipBottom] = merge
                      ? yAxis.ClipSpan(band, top, height)
                      : cellInsets(band, top, height);
                    const mergeOffset = merge ? top - yAxis.Position(band, r) : 0;
                    const comment = noteOverlay.cell(
                      note,
                      active ? position : undefined,
                      cellId,
                      props.showNoteAuthor ?? true,
                      left + clipLeft,
                      top + clipTop,
                      left + width - clipRight,
                      top + height - clipBottom,
                    );
                    if (comment?.caption) captions.push(comment.caption);
                    if (table.drawPage.HasValidationCircle(position.Col(), position.Row()))
                      captions.push(
                        <ScDetectiveCircle
                          key={`invalid-${cellId}`}
                          rect={[headerWidth + left, headerHeight + top, width, height]}
                          clip={[clipTop, clipRight, clipBottom, clipLeft]}
                          rtl={sheetRtl}
                        />,
                      );
                    if (active && !showDraft && !props.referenceMode)
                      captions.push(
                        <ScValidationOverlay
                          key={`validation-${cellId}`}
                          lastColumn={lastCol}
                          firstRowBounds={{
                            x: headerWidth + left,
                            y: headerHeight + top,
                            width,
                            height: merge ? yAxis.Extent(firstRow, firstRow) : height,
                          }}
                          paneBounds={{
                            start: headerWidth + x.clipStart,
                            end: headerWidth + xAxis.PaneEnd(x),
                            top: headerHeight + band.clipStart,
                            bottom: headerHeight + yAxis.PaneEnd(band),
                          }}
                          cellId={cellId}
                          data={viewData}
                          rtl={sheetRtl}
                          cell={{
                            x: headerWidth + left + clipLeft,
                            y: headerHeight + top + clipTop,
                            width: width - clipLeft - clipRight,
                            height: height - clipTop - clipBottom,
                          }}
                        />,
                      );
                    const textLayout = getCellTextLayout(document, position, pattern, conditional);
                    const textAlign =
                      ([undefined, "left", "center", "right", "justify", "left"] as const)[
                        textLayout.horizontal
                      ] ?? cell.alignment;
                    const backgroundColor =
                      background && background.GetAlpha() !== 0
                        ? browserColor(background)
                        : undefined;
                    const showCellGrid = showGrid && (gridOnTop || backgroundColor === undefined);
                    const runUnderline = cell.textRuns?.some(
                      /** Checks whether an explicit run can replace the cell underline. @param run - Source text portion. @returns Whether to paint underline per run. */
                      (run) => run.underline !== undefined || run.wordMode !== undefined,
                    );
                    const runEffects = cell.textRuns?.some(hasCellRunEffects);
                    const cellStyle: CSSProperties = {
                      ...fontStyle,
                      ...(runUnderline || runEffects ? { textDecorationLine: "none" } : {}),
                      color: browserColor(color),
                      whiteSpace: textLayout.lineBreak ? "pre-wrap" : "nowrap",
                      ...(merge
                        ? calcMergedBorderStyle(
                            pattern.GetItem(ATTR_BORDER, conditional) as SvxBoxItem,
                            showCellGrid,
                            sheetRtl,
                          )
                        : calcGridBorderStyle(
                            frames,
                            col,
                            r,
                            col === x.cells.at(-1),
                            r === band.cells.at(-1),
                            showCellGrid,
                            sheetRtl,
                          )),
                      ...calcCellEdgeStyle(
                        pattern.GetItem(143, conditional) as SvxMarginItem,
                        pattern.GetItem(152, conditional) as SvxShadowItem,
                        (pattern.GetItem(129) as SvxHorJustifyItem).GetValue() ===
                          SvxCellHorJustify.Left
                          ? (pattern.GetItem(131) as ScIndentItem).GetValue()
                          : 0,
                        (pattern.GetItem(129) as SvxHorJustifyItem).GetValue() ===
                          SvxCellHorJustify.Right
                          ? (pattern.GetItem(131) as ScIndentItem).GetValue()
                          : 0,
                      ),
                      backgroundColor,
                      textAlign,
                      display: "flex",
                      flexDirection: "column",
                      justifyContent: [
                        "safe flex-end",
                        "flex-start",
                        "center",
                        "flex-end",
                        "flex-start",
                      ][textLayout.vertical],
                      [inline]:
                        headerWidth +
                        (fixedColumn ? Math.max(0, left) : viewport.scrollLeft + left),
                      // A merged cell can start before the first frozen column.
                      translate:
                        fixedColumn && left < 0 ? `${sheetRtl ? -left : left}px` : undefined,
                      top: fixedColumn ? undefined : mergeOffset,
                      marginTop: fixedColumn ? mergeOffset : undefined,
                      clipPath: paneClip(clipTop, clipRight, clipBottom, clipLeft, sheetRtl),
                      width,
                      height,
                    };
                    return (
                      <div
                        key={cellId}
                        id={cellId}
                        data-calc-column={firstCol}
                        data-calc-row={firstRow}
                        data-calc-pane={pane}
                        role="gridcell"
                        aria-colindex={firstCol + 1 + Number(headers)}
                        aria-rowindex={merge ? firstRow + 1 + Number(headers) : undefined}
                        aria-colspan={merge ? lastCol - firstCol + 1 : undefined}
                        aria-rowspan={merge ? lastRow - firstRow + 1 : undefined}
                        title={formulaHint}
                        {...comment?.attributes}
                        aria-selected={selected}
                        aria-label={`${columnLabel(firstCol)}${firstRow + 1}`}
                        // ARIA combines the cell address with its displayed text.
                        aria-labelledby={draftHere ? cellId : `${cellId} ${cellId}-text`}
                        onPointerDown={
                          /** Focuses the grid and routes selection with button/modifiers intact. @param event - Platform pointer. @returns Nothing. */ (
                            event,
                          ) => {
                            noteOverlay.finish();
                            hyperlinkPress.current = beginCalcGridHyperlink(props, event, tracking);
                            if (hyperlinkPress.current) return;
                            point(position, pane, event);
                          }
                        }
                        onDoubleClick={
                          /** Passes the release point to the newly opened edit view. @param event - Grid double click. @returns Nothing. */ (
                            event,
                          ) => {
                            if (!props.auditCell && !props.referenceMode && !hyperlinkPress.current)
                              props.onEdit(position, [event.clientX, event.clientY]);
                          }
                        }
                        className={`${fixedColumn ? "sticky z-[2] col-start-1 row-start-1 self-start" : "absolute"} pointer-events-auto min-w-0 overflow-hidden whitespace-nowrap border-b border-e border-[var(--calc-grid-color)] ${cursorStyle ? "outline outline-2 -outline-offset-2" : ""} ${cursorStyle} ${atCursor && !fixedColumn ? "z-[1]" : ""} ${selected ? "bg-indigo-50" : "bg-white"}`}
                        style={cellStyle}
                      >
                        {dataBar && <ScCellDataBar info={dataBar} width={width} height={height} />}
                        {iconSet && <ScCellIconSet info={iconSet} pixelsPerTwip={factor} />}
                        <ScCellDiagonalBorders pattern={pattern} width={width} height={height} />
                        <ScCellCornerMarks
                          workflow={props.autoFilter}
                          width={width}
                          rowHeight={merge ? yAxis.Extent(firstRow, firstRow) : height}
                          zoom={zoom}
                          pane={pane}
                          pattern={pattern}
                          position={position}
                          rtl={sheetRtl}
                          note={showNoteMarks && !!note && firstCol === col && firstRow === r}
                          formula={Boolean(formulaHint && !document.ColHidden(firstCol, tab))}
                        />
                        <ScGridRangeHighlight
                          sort={props.sortHighlight}
                          reference={reference}
                          {...{
                            position,
                            firstCol,
                            firstRow,
                            lastCol,
                            lastRow,
                            sheetRtl,
                            xAxis,
                            yAxis,
                          }}
                        />
                        {draftHere ? null : hideValue ? (
                          <span id={`${cellId}-text`} className="sr-only">
                            {cell.text}
                          </span>
                        ) : (
                          <div
                            id={`${cellId}-text`}
                            className={
                              dataBar || iconSet ? "relative w-full shrink-0" : "w-full shrink-0"
                            }
                            dir={textDirection}
                            style={calcCellTextLayoutStyle(textLayout, textAlign)}
                          >
                            <SpecialText
                              enabled={outlined && !runEffects}
                              shadow={shadowed && !runEffects}
                              relief={runEffects ? 0 : relief}
                              color={color}
                              lineColor={lineColor}
                              paintStyle={{
                                textDecorationColor:
                                  lineColor.GetAlpha() === 255
                                    ? `rgb(${lineColor.GetRed()}, ${lineColor.GetGreen()}, ${lineColor.GetBlue()})`
                                    : "currentColor",
                                textDecorationStyle:
                                  underline === FontLineStyle.LINESTYLE_DOUBLE ? "double" : "solid",
                                textDecorationLine:
                                  runUnderline || underline === FontLineStyle.LINESTYLE_NONE
                                    ? "none"
                                    : "underline",
                              }}
                            >
                              <ScCellText
                                zoom={zoom}
                                layout={textLayout}
                                text={cell.text}
                                textRuns={cell.textRuns}
                                paintUnderline={runUnderline || runEffects}
                                paintEffects={
                                  runEffects
                                    ? { color, contour: outlined, shadow: shadowed, relief }
                                    : undefined
                                }
                                pattern={pattern}
                                conditional={conditional}
                              />
                            </SpecialText>
                          </div>
                        )}
                      </div>
                    );
                  },
                )}
              </div>
            ),
          )}
        </div>
      </div>
      <ScGridOverlays
        view={viewData}
        table={table}
        axes={[xAxis, yAxis]}
        inset={[headerWidth, headerHeight]}
        inactive={editing || props.referenceMode === true}
        copySource={props.copySource}
        visualAids={props.visualAids}
      />
      {captions}
      {rowGutter > 0 && rowOutline && props.onOutline && (
        <ScOutlineWindow
          grid={grid}
          columns={false}
          table={table}
          tree={rowOutline}
          axis={yAxis}
          extent={rowGutter}
          crossInset={columnGutter}
          header={columnHeader}
          formatEntry={
            /** Formats the visible row number. @param index - Native row. @returns Label. */ (
              index,
            ) => String(index + 1)
          }
          activate={props.onOutline}
        />
      )}
      {columnGutter > 0 && columnOutline && props.onOutline && (
        <ScOutlineWindow
          grid={grid}
          columns
          table={table}
          tree={columnOutline}
          axis={xAxis}
          extent={columnGutter}
          crossInset={rowGutter}
          header={rowHeader}
          formatEntry={columnLabel}
          activate={props.onOutline}
        />
      )}
      {rowGutter > 0 && columnGutter > 0 && (
        <div
          aria-hidden="true"
          className="pointer-events-none absolute start-0 top-0 z-20 bg-slate-100"
          style={{ width: rowGutter, height: columnGutter }}
        />
      )}
      {blockDrag.preview?.drop && (
        <ScDragRectOverlay drop={blockDrag.preview.drop} geometry={geometry} rtl={sheetRtl} />
      )}
      {props.rangeFinder && (
        <ScRangeFinderOverlay list={props.rangeFinder.list} view={viewData} geometry={geometry} />
      )}
      <ScAutoFillOverlay
        grid={grid}
        view={viewData}
        geometry={geometry}
        bindings={props.autoFill}
        enabled={!showDraft && !props.referenceMode && !props.auditCell && !props.paintbrush}
      />
      <ScGridPaneRules
        table={table}
        xAxis={xAxis}
        yAxis={yAxis}
        viewport={viewport}
        headerWidth={headerWidth}
        headerHeight={headerHeight}
        rtl={sheetRtl}
        showBreaks={viewData.GetOptions().GetOption(ViewOption.PAGEBREAKS)}
        pageBreakData={props.pageBreakData}
        drag={pageBreakDrag.drag}
      />
      {editing && editorStyle && props.inputTips?.length ? (
        <ScInputTips
          tips={props.inputTips}
          style={{ [inline]: editorStyle[inline], top: editorStyle.top }}
          height={Number(editorStyle.height)}
        />
      ) : null}
      {editing && (
        <ScCellInput
          growEditor={layout?.growEditor}
          growWidth={layout?.growWidth}
          direction={layout?.direction ?? "auto"}
          zoom={zoom}
          label={`Edit cell ${columnLabel(column)}${row + 1}`}
          value={props.inputText}
          selection={props.inputSelection}
          runs={layout?.runs ?? props.inputRuns}
          pattern={editorPattern ?? undefined}
          onInput={props.onInput}
          onInputPointerDown={props.onInputPointerDown}
          onInputCommand={props.onInputCommand}
          onInputSelection={props.onInputSelection}
          onInputKeyDown={props.onInputKeyDown}
          style={editorStyle}
          className={
            activeId
              ? "absolute z-[2] select-text border-0 bg-white px-[2px] text-left outline-none"
              : "sr-only"
          }
        />
      )}
    </div>
  );
  formats.endRendering();
  return content;
}
