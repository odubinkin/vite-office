/** @fileoverview Projects Writer paragraphs through one browser implementation of SwEditWin. */
import { CropFlyGraphic, type SwFlyCropDrag } from "../../source/core/draw/dflyobj";
import { GetGraphicReplacementTarget } from "../../source/uibase/wrtsh/wrtsh1-graphic";
import { WriterGraphicCropContext } from "./writer-graphic-crop-context";
import { findWriterFlyAnchorPosition, findWriterFlyFrameAnchor } from "./writer-fly-anchor";
import { WriterPageDecoration } from "./WriterPageDecoration";
import { WriterPrintPageStyles } from "./WriterTextGrid";
import {
  Fragment,
  useContext,
  useEffect,
  useLayoutEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import type { ReactNode, RefObject } from "react";
import { createPortal } from "react-dom";
import { WriterRulerLaneContext } from "../presentation/writer-ruler-lane-context";

import type { SwEditWin } from "../../source/uibase/docvw/edtwin";
import type { WriterParagraphProjection as WriterParagraph } from "../presentation/writer-view-projection";
import { writerLeadingTabWidth } from "./writer-geometry";
import { SwTextCursor } from "../../source/core/text/itrtxt";
import { BrowserWriterEditWindow } from "./browser-writer-edit-window";
import { WriterEditableParagraph } from "./WriterEditableParagraph";
import { WriterInlineFrameDevice } from "./writer-inline-frame-renderer";
import type { BoundTextFrame } from "../../source/core/layout/flycnt";
import type { SwTextNode } from "../../source/core/txtnode/ndtxt";
import { WriterEditableFlyFrame } from "./WriterEditableFlyFrame";
import { WriterPageStories } from "./WriterPageStories";
import { CalcFlyTablePrintWidth } from "../../source/core/layout/fly";
import { PreparePageStories } from "../../source/core/layout/hffrm";
import { UsesGraphicFloatWrap } from "./writer-graphic-wrap";
import { WriterAnchoredGraphics, WriterPositionedFlies } from "./WriterFloatingGraphic";
import { WriterEditableTable } from "./WriterEditableTable";
import { WriterFormulaPreviewContext } from "./writer-formula-preview-context";
import type { WriterCursorSelection } from "./writer-selection-types";
import type { WriterPageDescriptorValue } from "../../source/core/layout/pagedesc";
import type {
  SwPageDescriptorLayout,
  SwPageFrame,
  SwTableFrame,
} from "../../source/core/layout/newfrm";
import { SwLineNumberInfo, type SwLineNumberInfoValue } from "../../inc/lineinfo";
import {
  CollectFlyAtFlyFrames,
  CollectGraphicLayoutFlyFrames,
  CollectPageFlyFrames,
  CollectSplitFlyTables,
  CollectTextLayoutFlyFrames,
  IsTextFlyAnchorFrame,
} from "../../source/core/layout/flycnt";
import { SvxFrameDirection } from "../../../editeng/inc/frmdir";
import type {
  SwTextFrame,
  SwTextFrameMeasurement,
  SwTextFrameSettings,
} from "../../source/core/text/txtfrm";
import {
  findWriterFlyElement,
  revealWriterFormula,
  useWriterEditReveal,
} from "../presentation/writer-cursor-reveal";
import { useWriterFlyLineMeasurement } from "./writer-fly-line-measurement";
import {
  createWriterLineMeasurements,
  measureWriterTableRows,
  writerPageExtent,
  sameWriterMeasurements,
} from "./writer-line-measurement";

/** Defines immutable render values plus the persistent Writer edit-window owner. */
export interface WriterPlainTextEditorProps {
  readonly onContextPopup?: (
    resourceName: string,
    position: Readonly<{ x: number; y: number }>,
  ) => void;
  readonly onNumLabelMouseDown?: (event: React.MouseEvent<HTMLElement>) => boolean;
  readonly activeParagraphId: string;
  readonly cursorSelection: WriterCursorSelection;
  readonly additionalSelections?: readonly WriterCursorSelection[];
  readonly editWindow: SwEditWin;
  readonly editingHostRef?: RefObject<HTMLElement | null>;
  readonly paragraphs: readonly WriterParagraph[];
  readonly textNodes?: readonly WriterParagraph[];
  readonly pageDescriptor: WriterPageDescriptorValue;
  readonly pageDescriptors?: SwPageDescriptorLayout["descriptors"];
  readonly paragraphSpacingSettings?: SwTextFrameSettings;
  readonly verticalRuler?: ReactNode;
  readonly showLineNumbers?: boolean;
  readonly baselineGridColor?: string;
  readonly lineNumberInfo?: SwLineNumberInfoValue;
  readonly selectedTableBoxes?: readonly number[];
}

/** Measures the active endpoint without changing a directional selection. @param host - Writer editing surface. @returns Caret rectangle when the layout is available. */
function writerFocusRect(host: HTMLElement | null): DOMRect | undefined {
  const selection = host?.ownerDocument.getSelection();
  if (!selection?.focusNode || !host?.contains(selection.focusNode)) return;
  const focus = host.ownerDocument.createRange();
  focus.setStart(selection.focusNode, selection.focusOffset);
  focus.collapse(true);
  return focus.getBoundingClientRect?.();
}

/** Mirrors GetFrameOfModify when history returns to a node with several headline copies. @param frames - Mounted occurrences of the restored point. @returns The closest painted text frame when the previous caret is measurable. */
function nearestHeadline(frames: HTMLElement[]): HTMLElement | undefined {
  if (!frames.some((frame) => frame.closest("[data-writer-repeated-headline]"))) return;
  const caret = writerFocusRect(
    frames[0]?.closest<HTMLElement>("[data-writer-editing-host]") ?? null,
  );
  if (!caret || (!caret.height && !caret.width)) return;
  const x = caret.left + caret.width / 2,
    y = caret.top + caret.height / 2;
  let nearest: HTMLElement | undefined;
  let distance = Infinity;
  for (const frame of frames) {
    const rect = frame.getBoundingClientRect();
    if (!rect.width || !rect.height) continue;
    if (x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom) return frame;
    const delta = (rect.left + rect.width / 2 - x) ** 2 + (rect.top + rect.height / 2 - y) ** 2;
    if (delta < distance) {
      nearest = frame;
      distance = delta;
    }
  }
  return nearest;
}

/** Finds the closest surviving headline when repagination detached the old caret frame. @param frames - Occurrences of one text node. @param page - Former physical page. @returns Nearest remaining occurrence. */
function survivingHeadline(frames: HTMLElement[], page: string): HTMLElement | undefined {
  if (!frames.some((frame) => frame.closest("[data-writer-repeated-headline]"))) return;
  let nearest: HTMLElement | undefined;
  let distance = Infinity;
  for (const frame of frames) {
    const number = frame.closest<HTMLElement>("[data-writer-page]")?.dataset.writerPage;
    const delta = Math.abs(Number(number) - Number(page));
    if (delta < distance) {
      nearest = frame;
      distance = delta;
    }
  }
  return nearest;
}

/** Renders one root `contenteditable` and forwards browser events to one stable controller. @param props - Immutable projection and edit-window owner. @returns Logical Writer document editing host. */
export function WriterPlainTextEditor(props: WriterPlainTextEditorProps): React.JSX.Element {
  const rulerLane = useContext(WriterRulerLaneContext);
  const localRootElement = useRef<HTMLElement | null>(null);
  const rootElement = props.editingHostRef ?? localRootElement;
  const shell = props.editWindow.GetView().GetWrtShell(),
    formula = props.editWindow.GetView().GetInputWindow();
  const projectedHistory = useRef(shell.GetHistoryRevision());
  const formulaPage = useRef<number | undefined>(undefined);
  const cropFly = shell.GetCropFly();
  const cropMode =
    cropFly && GetGraphicReplacementTarget(shell, true)
      ? {
          name: cropFly.GetName(),
          sizeProtected: cropFly.GetProtect().IsSizeProtected(),
          /** Applies a crop only to the still-active original graphic. @param drag - Native local gesture. @returns Whether applied. */
          apply: (drag: SwFlyCropDrag) => {
            const node = GetGraphicReplacementTarget(shell, true);
            return (
              !!node &&
              shell.GetCropFly() === cropFly &&
              shell.RunNotificationTransaction(
                /** Updates the actual fly and graphic item together. @returns Whether cropped. */
                () => CropFlyGraphic(cropFly, node, drag),
              )
            );
          },
        }
      : undefined;
  const formulaPreview = useSyncExternalStore(
    formula.Subscribe,
    formula.GetSnapshot,
    formula.GetSnapshot,
  );
  useLayoutEffect(
    /** SwInputWindow::ModifyHdl updates the saved target, while range picking follows the reference. @returns Nothing. */
    () => {
      if (!formulaPreview?.box || formulaPreview.fromRange || !rootElement.current) return;
      const previews = Array.from(
        rootElement.current.querySelectorAll<HTMLElement>("[data-writer-formula-preview]"),
      );
      const target =
        formulaPreview.targetPage && previews.length > 1
          ? survivingHeadline(previews, String(formulaPreview.targetPage))
          : undefined;
      const preview = target ?? previews[0];
      if (preview) revealWriterFormula(preview);
    },
    [
      rootElement,
      formulaPreview?.targetPage,
      formulaPreview?.box,
      formulaPreview?.draft,
      formulaPreview?.fromRange,
    ],
  );
  useLayoutEffect(
    /** Supplies original caret and painted object positions for native navigation. @returns Device cleanup. */
    () =>
      shell.SetFlyNavigationLayout({
        /** Measures the mounted original object. @param format - Native frame format. @returns Top-left or absent. */
        GetFramePosition: (format) => {
          const host = rootElement.current;
          const rect =
            host && findWriterFlyElement(host, format.GetName())?.getBoundingClientRect();
          return rect ? { x: Math.round(rect.left * 15), y: Math.round(rect.top * 15) } : undefined;
        },
        /** Projects the native fly top-left into the nearest mounted text position. @param format - Original fly format. @returns Native anchor destination. */
        GetAnchorPosition: (format) => {
          const host = rootElement.current;
          const object = host && findWriterFlyElement(host, format.GetName());
          return object ? findWriterFlyAnchorPosition(object, format) : undefined;
        },
        /** Finds the actual enclosing fly section at the selected object's origin. @param format - Native selected owner. @returns Parent anchor node. */
        GetFrameAnchor: (format) => {
          const host = rootElement.current;
          const object = host && findWriterFlyElement(host, format.GetName());
          return object ? findWriterFlyFrameAnchor(object, format) : undefined;
        },
        /** Reads the physical page from the original mounted object or caret. @param format - Selected fly, if any. @returns Physical page number. */
        GetPageNumber: (format) => {
          const host = rootElement.current;
          if (!host) return undefined;
          const point = host.ownerDocument.getSelection()?.focusNode;
          const element = format
            ? findWriterFlyElement(host, format.GetName())
            : point instanceof Element
              ? point
              : point?.parentElement;
          const page = element?.closest<HTMLElement>("[data-writer-page]");
          return page && host.contains(page) ? Number(page.dataset.writerPage) : undefined;
        },
        /** Measures the document caret from the existing selection surface. @returns Native caret center. */
        GetCursorPosition: () => {
          const rect = writerFocusRect(rootElement.current);
          if (!rect) return undefined;
          return {
            x: Math.round((rect.left + rect.width / 2) * 15),
            y: Math.round((rect.top + rect.height / 2) * 15),
          };
        },
      }),
    [rootElement, shell],
  );
  useLayoutEffect(
    /** Marks the actual selected object after each document paint. @returns Selection projection cleanup. */
    () => {
      const host = rootElement.current;
      const selected = shell.GetSelectedFlyFrame();
      const object = host && selected && findWriterFlyElement(host, selected.GetName());
      if (!object) return;
      object.setAttribute("data-writer-object-selected", "");
      return /** Releases the projected object selection. @returns Nothing. */ () =>
        object.removeAttribute("data-writer-object-selected");
    },
  );
  const measurementHost = useRef<HTMLDivElement | null>(null);
  const measurementRootRef = useRef<ShadowRoot | null>(null);
  const [measurementRoot, setMeasurementRoot] = useState<ShadowRoot | null>(null);
  const [measurementRevision, setMeasurementRevision] = useState(0);
  const [paragraphElements] = useState(
    /** Creates the stable paragraph projection registry. @returns Empty paragraph registry. */ () =>
      new Map<string, HTMLElement>(),
  );
  const [measurementElements] = useState(
    /** Creates the offscreen measurement registry. @returns Empty paragraph registry. */ () =>
      new Map<string, HTMLElement>(),
  );
  const [tableMeasurementElements] = useState(
    /** callback handles this value. @returns The result. */ () =>
      new Map<string, HTMLTableElement>(),
  );
  const [measuredTableRows, setMeasuredTableRows] = useState<
    ReadonlyMap<string, readonly number[]>
  >(/** callback handles this value. @returns The result. */ () => new Map());
  const controller = useMemo(
    /** Creates the only DOM-facing Writer edit-window implementation. @returns Stable browser controller. */
    () =>
      new BrowserWriterEditWindow(
        props.editWindow,
        {
          document: globalThis.document,
          getSelection:
            /** Reads the active browser selection. @returns Current browser selection. */ () =>
              globalThis.getSelection(),
        },
        /** Resolves one mounted render identity. @param paragraphId - Projection key. @param offset - Source-node offset. @param preferredPage - Previously projected physical page. @param history - Resolving a history endpoint. @returns Mounted fragment. */ (
          paragraphId,
          offset,
          preferredPage,
          history,
        ) => {
          const fragments = [...paragraphElements.values()].filter(
            /** Matches the actual source-node identity. @param element - Mounted fragment. @returns Whether it matches. */ (
              element,
            ) => element.dataset.writerParagraphId === paragraphId,
          );
          const atOffset = fragments.filter(
            /** Matches the requested model offset. @param element - Mounted fragment. @returns Whether it contains the offset. */ (
              element,
            ) =>
              Number(element.dataset.writerFragmentStart ?? 0) <= offset &&
              (element.dataset.writerFragmentEnd === undefined ||
                offset <= Number(element.dataset.writerFragmentEnd)),
          );
          // SwTextFrame::GetFrameAtPos assigns a shared boundary to the follow,
          // except when End explicitly retained the preceding line margin.
          if (atOffset.length > 1 && offset > 0) {
            const master = atOffset.find(
              /** Finds the preceding fragment. @param frame - Candidate paragraph. @returns Whether it ends at the split. */ (
                frame,
              ) =>
                Number(frame.dataset.writerFragmentEnd) === offset &&
                Number(frame.dataset.writerFragmentStart ?? 0) < offset,
            );
            const follow = atOffset.find(
              /** Finds the next physical fragment. @param frame - Candidate paragraph. @returns Whether it starts at the split. */ (
                frame,
              ) => Number(frame.dataset.writerFragmentStart) === offset,
            );
            if (master && follow) return SwTextCursor.IsRightMargin() ? master : follow;
          }
          const focusNode = globalThis.getSelection()?.focusNode;
          const restoreHeadline = history && !shell.IsTableMode();
          const allowRepeat = shell.IsInRepeatedHeadline() || restoreHeadline;
          return (
            atOffset.find(
              /** Retains the current physical occurrence. @param element - Mounted fragment. @returns Whether the caret belongs here. */ (
                element,
              ) =>
                element.contains(focusNode ?? null) &&
                // GotoTable resets the physical point even at an unchanged model offset.
                (allowRepeat || !element.closest("[data-writer-repeated-headline]")),
            ) ??
            (restoreHeadline && atOffset.length > 1 ? nearestHeadline(atOffset) : undefined) ??
            atOffset.find(
              /** Keeps page stories and repeated table headlines on the current physical page. @param element - Mounted fragment. @returns Whether it belongs to that story. */ (
                element,
              ) =>
                preferredPage !== undefined &&
                element.closest<HTMLElement>("[data-writer-page]")?.dataset.writerPage ===
                  preferredPage &&
                (element.closest("[data-writer-page-story]") !== null ||
                  (element.closest("[data-writer-repeated-headline]") !== null && allowRepeat)),
            ) ??
            (preferredPage !== undefined && allowRepeat && atOffset.length > 1
              ? survivingHeadline(atOffset, preferredPage)
              : undefined) ??
            atOffset[0] ??
            fragments.at(-1)
          );
        },
      ),
    [paragraphElements, props.editWindow, shell],
  );
  const [measuredFrames, setMeasuredFrames] = useState<ReadonlyMap<string, SwTextFrameMeasurement>>(
    /** Starts without browser line measurements. @returns Empty line map. */ () => new Map(),
  );
  const { report, measure } = useWriterFlyLineMeasurement(
    setMeasurementRevision,
    paragraphElements,
  );
  const measurements = createWriterLineMeasurements(props.paragraphs, measuredFrames);
  const document = props.editWindow.GetDoc();
  const anchored = CollectTextLayoutFlyFrames(document);
  const pageAnchored = CollectPageFlyFrames(document, true);
  const graphics = CollectGraphicLayoutFlyFrames(document);
  const flyChildren = CollectFlyAtFlyFrames(document, true);
  const modelRevision = document.GetDocumentStateManager().GetModelRevision();
  const tableWidths = new Map(
    CollectSplitFlyTables(document, anchored).map(
      /** Resolves measured fly tables within their actual print borders. @param fly - Bound fly and table. @returns Device width by original table. */
      ({ format, table }) =>
        [table.GetTable(), CalcFlyTablePrintWidth(format, props.pageDescriptor)] as const,
    ),
  );
  const tables = [...document.GetTables(), ...tableWidths.keys()];
  const tableMeasurements = Array.from(
    measuredTableRows,
    /** Include nested tables for row sizing while body tables own pagination. @param entry - Device measurements. @returns Row heights by table. */
    ([tableName, rowHeights]) => ({ tableName, rowHeights }),
  );
  const lineInfo = props.lineNumberInfo ?? new SwLineNumberInfo().QueryValue();
  const root = shell.GetLayout();
  useLayoutEffect(
    /** Connects the mounted paragraph device to the existing list command. @returns Cleanup. */ () =>
      root.SetLeadingTabMeasurement(
        /** Locates the first frame of the active text node. @param node - Model paragraph. @param offset - End of leading whitespace. @returns Inline position in twips. */
        (node, offset) => {
          for (const frame of paragraphElements.values()) {
            if (
              frame.dataset.writerNodeIndex === String(node.GetIndex()) &&
              Number(frame.dataset.writerFragmentStart) === 0
            )
              return writerLeadingTabWidth(frame, offset);
          }
          return 0;
        },
      ),
    [root, paragraphElements],
  );
  const layout = root.Format(
    measurements,
    props.pageDescriptors === undefined
      ? props.pageDescriptor
      : { descriptors: props.pageDescriptors, initialName: props.pageDescriptor.name },
    props.paragraphSpacingSettings,
    { ...lineInfo, paintLineNumbers: props.showLineNumbers ?? lineInfo.paintLineNumbers },
    measurementRevision,
    tableMeasurements,
  );
  const pages = layout.pages;
  const extent = writerPageExtent(pages);
  const placedFlies = new Set<BoundTextFrame["format"]>();
  for (const page of pages)
    for (const frame of page.tableFrames) if (frame.fly) placedFlies.add(frame.fly);
  const pageStories = pages.map(
    /** Prepares the selected variants for paint and search admission. @param page - Actual page. @param index - Physical page index. @returns Connected stories. */ (
      page,
      index,
    ) => PreparePageStories(document, page, pages[index - 1]),
  );
  const search = props.editWindow.GetView().GetSearch();
  useLayoutEffect(
    /** Publishes formatted values and represented page stories. @returns Cleanup. */ () => {
      controller.RefreshFieldPortions(props.textNodes ?? props.paragraphs);
      return search.RegisterPageStories(
        new Set(
          pageStories
            .flat()
            .map(
              /** Uses one original section identity even when a story repeats. @param story - Physical occurrence. @returns Shared model section. */ (
                story,
              ) => story.start,
            ),
        ),
      );
    },
  );
  const paragraphById = new Map(
    props.paragraphs.map(
      /** Indexes one view paragraph. @param paragraph - View paragraph. @returns Key and paragraph pair. */ (
        paragraph,
      ) => [paragraph.id, paragraph],
    ),
  );
  const paragraphByNodeIndex = new Map(
    (props.textNodes ?? props.paragraphs).map(
      /** Indexes the common immutable native-node paragraph display. @param paragraph - Current text projection. @returns Actual node coordinate and projection. */
      (paragraph) => [paragraph.nodeIndex, paragraph],
    ),
  );
  const activeNode = shell.GetActiveParagraph();
  useWriterEditReveal(
    rootElement,
    document,
    modelRevision,
    shell.GetHistoryRevision(),
    shell.GetCursorRevealRevision(),
    props.cursorSelection,
    activeNode,
    paragraphByNodeIndex.get(activeNode.GetIndex()),
    props.pageDescriptors ?? props.pageDescriptor,
  );
  const numberedFrames = layout.lineNumbers;
  const lastFrame = new Map<string, string>();
  for (const [pageIndex, page] of pages.entries())
    for (const frame of page.textFrames) lastFrame.set(frame.nodeId, `${pageIndex}:${frame.start}`);
  /** Paints a text fly in the current layout, retaining its original editable section. @param page - Physical page, or offscreen measurement device. @param fly - Original native fly. @param width - Native available width, if known. @param options - Optional paragraph and inline device geometry. @returns Text frame paint. */
  function renderTextFly(
    page: SwPageFrame | undefined,
    fly: BoundTextFrame,
    width: number | undefined,
    options: {
      marker?: string;
      readOnly?: boolean;
      node?: SwTextNode;
      fragment?: SwTextFrame;
      tableFrame?: SwTableFrame;
    } = {},
  ): ReactNode {
    const { marker, readOnly, node, fragment, tableFrame } = options;
    const start = fly.format.GetContent().GetContentIdx()?.GetNode();
    const children = start?.IsStartNode() ? flyChildren.get(start) : undefined;
    const descriptor = page?.descriptor ?? props.pageDescriptor;
    return (
      <WriterEditableFlyFrame
        key={fly.format.GetName()}
        fly={fly}
        tableFrame={tableFrame}
        lineAnchor={
          fragment || (page && fly.format.GetAnchor().GetPageNum())
            ? { fragment, report }
            : undefined
        }
        page={descriptor}
        physicalPageNumber={page?.physicalNumber ?? page?.number ?? 1}
        availableWidth={width ?? descriptor.width - descriptor.leftMargin - descriptor.rightMargin}
        paragraphLeft={node?.GetParagraphTextLeftMargin() ?? 0}
        paragraphRight={node?.GetParagraphRightMargin() ?? 0}
        rightToLeft={
          fragment?.IsRightToLeft() ??
          node?.GetSwAttrSet().GetFrameDir().GetValue() === SvxFrameDirection.Horizontal_RL_TB
        }
        paragraphs={paragraphByNodeIndex}
        activeParagraphId={page ? props.activeParagraphId : ""}
        selectedBoxes={page ? props.selectedTableBoxes : undefined}
        {...(marker === undefined ? {} : { inlineMarker: marker })}
        readOnly={(readOnly ?? false) || !page}
        measure={!page}
        retainParagraphElement={
          /** Registers actual page occurrences of editable section paragraphs. @param id - Native paragraph identity. @param element - Mounted paragraph or cleanup. @returns Nothing. */
          (id, element) => {
            if (!page) return;
            const key = `fly:${page.number}:${fly.format.GetName()}:${id}`;
            if (element === null) paragraphElements.delete(key);
            else paragraphElements.set(key, element);
          }
        }
        renderFlyChildren={
          /** Paints the original frame-bound children against this frame's own box. @param childWidth - Measured frame width in twips. @param childHeight - Resolved frame height in twips. @returns Native child paints. */
          (childWidth, childHeight) =>
            page && (
              <WriterPositionedFlies
                frames={children}
                page={page}
                width={childWidth}
                height={childHeight}
                renderTextFrame={
                  /** Paints one connected text child. @param child - Actual text fly. @returns Text frame. */ (
                    child,
                  ) =>
                    renderTextFly(page, child, childWidth, {
                      readOnly: readOnly || fly.format.GetProtect().IsContentProtected(),
                    })
                }
              />
            )
        }
        renderAnchoredFrames={
          /** Paints connected anchored descendants on the same visible page. @param nodeIndex - Native child paragraph. @param childWidth - Its available width. @param placement - Whether flow paint is before or after the paragraph. @returns Child fly elements. */
          (nodeIndex, childWidth, placement) =>
            page && renderAnchoredFrames(page, nodeIndex, childWidth, undefined, placement)
        }
      />
    );
  }
  /** Paints the actual native fly anchors in a mounted body, cell or text-box fragment. @param page - Current physical page. @param nodeIndex - Actual anchor paragraph. @param width - Current native print width. @param fragment - Native body master or follow, if one exists. @param placement - Paragraph-flow position when painting a fly section. @returns Connected fly elements. */
  function renderAnchoredFrames(
    page: SwPageFrame,
    nodeIndex: number,
    width: number,
    fragment?: SwTextFrame,
    placement?: "before" | "after",
  ): ReactNode {
    const node = document.nodes.entries()[nodeIndex]?.GetTextNode();
    if (!node) return null;
    const flies = anchored.get(node);
    const pictures = graphics.get(node);
    if (!flies?.length && !pictures?.length) return null;
    const text =
      placement !== "after" &&
      flies?.map(
        /** Resolves the actual anchor owner in this fragment. @param fly - Original native format and section. @returns Browser frame or absent. */
        (fly) =>
          placedFlies.has(fly.format) || (fragment && !IsTextFlyAnchorFrame(fly.format, fragment))
            ? null
            : renderTextFly(page, fly, width, { node, ...(fragment ? { fragment } : {}) }),
      );
    return (
      <>
        {text}
        {pictures && (
          <WriterAnchoredGraphics
            frames={pictures}
            node={node}
            page={page}
            width={width}
            fragment={fragment}
            placement={placement}
            reportLineExclusion={fragment ? report : undefined}
          />
        )}
      </>
    );
  }
  const renderTable =
    /** Renders the original table and its cell-owned fly frames. @param frame - Native table fragment. @param page - Owning page. @returns Browser table. */ (
      frame: SwTableFrame,
      page: SwPageFrame,
    ): ReactNode => {
      if (frame.fly)
        return renderTextFly(
          page,
          { format: frame.fly, content: [frame.table.GetTableNode()] },
          undefined,
          { tableFrame: frame },
        );
      const tableName = frame.table.GetName();
      return (
        <WriterEditableTable
          key={`${tableName}:${frame.firstRow}`}
          table={frame.table}
          nativeFrame={frame.nativeFrame}
          printArea={frame.printArea}
          paragraphs={paragraphByNodeIndex}
          activeParagraphId={props.activeParagraphId}
          retainParagraphElement={
            /** Registers cell paragraphs in the same selection surface as body text. @param id - Shared display identity. @param element - Mounted paragraph. @returns Nothing. */
            (id, element) => {
              const frameKey = `${tableName}:${frame.firstRow}:${id}`;
              if (element === null) paragraphElements.delete(frameKey);
              else paragraphElements.set(frameKey, element);
            }
          }
          firstRow={frame.firstRow}
          lastRow={frame.lastRow}
          repeatedHeaderRows={frame.repeatedHeaderRows ?? 0}
          selectedBoxes={props.selectedTableBoxes}
          renderAnchoredFrames={
            anchored.size === 0 && graphics.size === 0
              ? undefined
              : /** Paints cell-owned frames within their actual print extent. @param index - Native anchor node. @param width - Actual cell print width. @returns Editable frames. */
                (index, width) => renderAnchoredFrames(page, index, width)
          }
        />
      );
    };
  useLayoutEffect(
    /** Supplies Writer with browser-shaped line boundaries after the measurement projection mounts. @returns Nothing. */
    function measureParagraphs(): () => void {
      // Print CSS hides the offscreen device surface. Reusing screen measurements
      // preserves the same physical page breaks in the printed document.
      if (globalThis.matchMedia?.("print").matches)
        return /** callback handles this value. @returns The result. */ () => undefined;
      let active = true;
      const next = measure(props.paragraphs, measurementElements, measuredFrames, modelRevision);
      const nextTableRows = measureWriterTableRows(tableMeasurementElements);
      if (
        !sameWriterMeasurements(next, measuredFrames) ||
        !sameWriterMeasurements(nextTableRows, measuredTableRows)
      ) {
        globalThis.queueMicrotask(
          /** Applies measured browser geometry after this layout pass. @returns Nothing. */ (): void => {
            if (active) {
              setMeasuredFrames(next);
              setMeasuredTableRows(nextTableRows);
              setMeasurementRevision(
                /** Advances the device revision after line geometry changes. @param revision - Current revision. @returns Next revision. */ (
                  revision,
                ) => revision + 1,
              );
            }
          },
        );
      } else {
        // An edited paragraph temporarily falls back to one line. Keep the last
        // measured page extent until the replacement lines have been paginated.
        rootElement.current?.style.setProperty("min-height", extent);
      }
      return /** Cancels the pending measurement update. @returns Nothing. */ () => {
        active = false;
      };
    },
    [
      rootElement,
      extent,
      measuredFrames,
      measure,
      measuredTableRows,
      measurementElements,
      tableMeasurementElements,
      modelRevision,
      measurementRoot,
      measurementRevision,
      formulaPreview?.box,
      formulaPreview?.draft,
      props.pageDescriptor,
      props.pageDescriptors,
      props.paragraphs,
      props.textNodes,
      props.paragraphSpacingSettings,
    ],
  );
  useEffect(
    /** Re-measures on browser width and font changes. @returns Observer cleanup. */ () => {
      const invalidate = /** Schedules a new measurement pass. @returns Nothing. */ (): void =>
        setMeasurementRevision(
          /** Advances the measurement revision. @param revision - Current revision. @returns Next revision. */ (
            revision,
          ) => revision + 1,
        );
      globalThis.addEventListener("resize", invalidate);
      const printMedia = globalThis.matchMedia?.("print");
      printMedia?.addEventListener("change", invalidate);
      const observer =
        typeof ResizeObserver === "undefined" ? undefined : new ResizeObserver(invalidate);
      observer?.observe(measurementHost.current as HTMLDivElement);
      void globalThis.document.fonts?.ready.then(invalidate);
      return /** Removes geometry subscriptions. @returns Nothing. */ () => {
        globalThis.removeEventListener("resize", invalidate);
        printMedia?.removeEventListener("change", invalidate);
        observer?.disconnect();
      };
    },
    [],
  );
  useLayoutEffect(
    /** Restores the shell-owned selection after canonical paragraph projection. @returns Optional Find highlight cleanup. */
    function restoreCanonicalSelection(): undefined | (() => void) {
      const root = rootElement.current as HTMLElement;
      const focused = root.ownerDocument.activeElement;
      const outside =
        focused instanceof HTMLElement &&
        focused !== root.ownerDocument.body &&
        !root.contains(focused);
      if (
        outside &&
        (focused.closest("[data-writer-editing-host]") !== null ||
          props.editWindow.GetView().GetPostItMgr().GetActiveField() !== undefined)
      ) {
        return undefined;
      }
      // UpdateCursor resolves history endpoints against the previous physical
      // position, even when the restored model node belongs to another box.
      const history = shell.GetHistoryRevision();
      // Picking a reference can move the browser cursor onto a different page.
      // Restore the saved table occurrence when the input window pops its cursor.
      const targetPage = formulaPreview?.targetPage === undefined ? formulaPage.current : undefined;
      formulaPage.current = formulaPreview?.targetPage;
      if (
        controller.RestoreSelection(
          props.cursorSelection,
          projectedHistory.current !== history,
          targetPage,
        )
      )
        projectedHistory.current = history;
      // Selection APIs may focus the contenteditable host. Keep toolbar navigation
      // intact while still projecting commands such as Select All into the DOM.
      if (outside) focused.focus({ preventScroll: true });
      // Chrome moves the native selection to the Find input when it regains focus.
      if (outside && focused.hasAttribute("data-writer-find-entry") && props.cursorSelection.mark)
        return controller.HighlightSelections([props.cursorSelection]);
      return undefined;
    },
    [
      controller,
      formulaPreview?.targetPage,
      measuredFrames,
      props.cursorSelection,
      props.editWindow,
      props.paragraphs,
      rootElement,
      shell,
    ],
  );
  useLayoutEffect(
    /** Projects Writer's additional selection ranges after text fragments mount. @returns Optional highlight cleanup. */ () =>
      props.additionalSelections?.length
        ? controller.HighlightSelections(props.additionalSelections)
        : undefined,
    [controller, measuredFrames, props.additionalSelections, props.paragraphs],
  );
  useEffect(
    /** Installs the edit-window native event boundary. @returns Listener cleanup. */
    function subscribeEditWindow(): () => void {
      return controller.Subscribe(rootElement.current as HTMLElement);
    },
    [controller, rootElement],
  );
  return (
    <WriterFormulaPreviewContext.Provider value={formulaPreview}>
      <WriterPrintPageStyles pages={pages} />
      {props.verticalRuler && rulerLane.lane
        ? createPortal(
            <div
              className="pt-5 sm:pt-8"
              style={{ transform: `translateY(-${rulerLane.scrollTop}px)` }}
            >
              {pages.map(
                /** Mirrors each page in the fixed ruler lane. @param page - Physical page frame. @param index - Zero-based page index. @returns Ruler segment. */ (
                  page,
                  index,
                ) => (
                  <div
                    className={index < pages.length - 1 ? "mb-6" : ""}
                    data-ruler-page-index={index}
                    key={`ruler-page-${index}`}
                    style={{ height: page.descriptor.height / 15, position: "relative" }}
                  >
                    {props.verticalRuler}
                  </div>
                ),
              )}
            </div>,
            rulerLane.lane,
          )
        : null}
      <div
        ref={
          /** Isolates measurement text from document queries and selection. @param element - Measurement host. @returns Nothing. */ (
            element,
          ) => {
            measurementHost.current = element;
            if (element !== null && measurementRootRef.current === null) {
              const root = element.attachShadow({ mode: "closed" });
              measurementRootRef.current = root;
              setMeasurementRoot(root);
            }
          }
        }
        aria-hidden="true"
        contentEditable={false}
        style={{
          position: "absolute",
          visibility: "hidden",
          pointerEvents: "none",
          width:
            (props.pageDescriptor.width -
              props.pageDescriptor.leftMargin -
              props.pageDescriptor.rightMargin) /
            15,
        }}
      >
        {measurementRoot === null
          ? null
          : createPortal(
              <WriterInlineFrameDevice
                render={
                  /** Measures native inline reservations in the same offscreen paragraph projection. @param fly - Native frame. @param marker - One anchor marker. @param width - Actual cell width. @returns Measured frame. */
                  (fly, marker, width) =>
                    renderTextFly(undefined, fly, width, { marker, readOnly: true })
                }
              >
                <style>{`.flex{display:flex}.items-start{align-items:flex-start}.shrink-0{flex-shrink:0}.min-w-0{min-width:0}.flex-1{flex:1}.whitespace-pre-wrap{white-space:pre-wrap}p{margin:0}.sr-only{position:absolute;width:1px;height:1px;overflow:hidden;clip:rect(0,0,0,0)}`}</style>
                {props.paragraphs.map(
                  /** Renders a full paragraph in the browser measurement surface. @param paragraph - View paragraph. @param index - Paragraph index. @returns Measurement paragraph. */ (
                    paragraph,
                    index,
                  ) => (
                    <WriterEditableParagraph
                      index={index}
                      isActive={false}
                      key={`measure-${paragraph.id}`}
                      listMarker={paragraph.listMarker}
                      paragraph={paragraph}
                      topSpacingPt={0}
                      retainElement={
                        /** Retains the measurement paragraph. @param _id - Source node ID. @param element - Mounted element. @returns Nothing. */ (
                          _id,
                          element,
                        ) => {
                          if (element === null) measurementElements.delete(paragraph.id);
                          else measurementElements.set(paragraph.id, element);
                        }
                      }
                    />
                  ),
                )}
                {tables.map(
                  /** map handles this value. @param table - Input 1. @returns The result. */ (
                    table,
                  ) => {
                    const tableName = table.GetName();
                    return (
                      <WriterEditableTable
                        key={`measure-${tableName}`}
                        measureNaturalRows
                        table={table}
                        nativeFrame={layout.tableFrames.find(
                          /** Borrows the same original root-owned master for device measurement. @param frame - Original layout object. @returns Whether it owns this table. */
                          (frame) => frame.GetTable() === table,
                        )}
                        availableWidth={
                          tableWidths.get(table) ??
                          props.pageDescriptor.width -
                            props.pageDescriptor.leftMargin -
                            props.pageDescriptor.rightMargin
                        }
                        paragraphs={paragraphByNodeIndex}
                        retainElement={
                          /** Tracks the mounted table at each nesting level. @param element - Device table. @param name - Original table name. @returns Nothing. */
                          (element, name) => {
                            if (element === null) tableMeasurementElements.delete(name);
                            else tableMeasurementElements.set(name, element);
                          }
                        }
                      />
                    );
                  },
                )}
              </WriterInlineFrameDevice>,
              measurementRoot,
            )}
      </div>
      <WriterGraphicCropContext.Provider value={cropMode}>
        <article
          aria-label="Writer document body"
          className="grid w-max min-w-full content-start justify-center [--writer-page-gap:1.5rem] gap-(--writer-page-gap) px-8 text-slate-950 outline-none"
          contentEditable
          data-writer-editing-host="true"
          data-office-retain-editor-focus=""
          onClick={
            /** Keeps the clicked cell's focus when its native cursor position was already current. @param event - Browser click. @returns Nothing. */ (
              event,
            ) => {
              controller.HandleClick(event);
              const target = event.target as HTMLElement;
              if (formulaPreview) return;
              if (target.closest("[data-writer-covered-cell]")) return;
              target
                .closest<HTMLElement>("[data-writer-table-cell]")
                ?.focus({ preventScroll: true });
            }
          }
          onCompositionEnd={controller.HandleCompositionEnd}
          onCompositionStart={controller.HandleCompositionStart}
          onCompositionUpdate={controller.HandleCompositionUpdate}
          onCopy={controller.HandleCopy}
          onCut={controller.HandleCut}
          onDragOver={controller.HandleDragOver}
          onDragStart={controller.HandleDragStart}
          onDrop={controller.HandleDrop}
          onFocus={
            /** Restores the retained shell cursor when the owning client explicitly regains focus. @param event - Host or paragraph focus. @returns Nothing. */ (
              event,
            ) => {
              controller.HandleFocus(event, props.cursorSelection);
            }
          }
          onContextMenu={
            /** Keeps context selection in the persistent original edit-window owner. @param event - Actual context input. @returns Nothing. */
            (event) => {
              if (props.onContextPopup !== undefined)
                controller.HandleContextMenu(event, props.onContextPopup);
            }
          }
          onKeyDown={
            /** Offers keyboard popup input before ordinary native editing keys. @param event - Actual keyboard input. @returns Nothing. */
            (event) => {
              if (
                props.onContextPopup !== undefined &&
                controller.HandleContextMenuKey(event, props.onContextPopup)
              )
                return;
              controller.HandleKeyDown(event);
            }
          }
          onMouseDown={
            /** Routes admitted native label gestures before pointer text selection. @param event - Actual document mouse input. @returns Nothing. */ (
              event,
            ) => {
              props.editWindow.GetView().GetPostItMgr().ClearActiveField();
              if (event.button === 0) props.editWindow.ResetNumDown();
              if (props.onNumLabelMouseDown?.(event)) return;
              controller.HandlePointerDown(event);
            }
          }
          onMouseMove={controller.HandlePointerMove}
          onMouseUp={
            /** Finishes a formula pick on release because a cross-cell drag clicks the common table ancestor. @param event - Browser release. @returns Nothing. */ (
              event,
            ) => {
              controller.HandlePointerUp(event);
              if (
                event.button === 0 &&
                formulaPreview &&
                (event.target as HTMLElement).closest(
                  "[data-writer-table-cell], [data-writer-paragraph-id]",
                )
              )
                formula.SelectRange(true);
            }
          }
          onPaste={controller.HandlePaste}
          ref={rootElement}
          suppressContentEditableWarning
        >
          {pages.map(
            /** Renders one physical page. @param page - Page paragraphs. @param pageIndex - Zero-based page index. @returns Page element. */ (
              page,
              pageIndex,
            ) => (
              <WriterInlineFrameDevice
                key={`page-${pageIndex}`}
                physicalPageNumber={page.physicalNumber ?? page.number}
                render={
                  /** Resolves inline portions for this physical page and its section widths. @param fly - Native section. @param marker - Anchor marker. @param width - Available native width. @param readOnly - Whether the containing surface is read-only. @returns Inline frame paint. */
                  (fly, marker, width, readOnly) =>
                    renderTextFly(page, fly, width, { marker, readOnly })
                }
              >
                <div className="relative">
                  <section
                    aria-label={`Page ${pageIndex + 1}`}
                    className="box-border flex shrink-0 flex-col overflow-hidden bg-white shadow-xl shadow-slate-400/30"
                    data-writer-page={pageIndex + 1}
                    role="document"
                    style={{
                      position: "relative",
                      isolation: "isolate",
                      display: page.textFrames.some(
                        /** Chooses native-flow paint when the page contains a text anchor. @param frame - Actual page text frame. @returns Whether native float paint applies. */
                        (frame) =>
                          anchored.has(frame.GetTextNodeFirst()) ||
                          graphics.get(frame.GetTextNodeFirst())?.some(
                            /** Admits one-sided graphic exclusions in the same block flow. @param graphic - Graphics attached to this anchor. @returns Whether graphic wrapping needs flow. */
                            ({ format }) => UsesGraphicFloatWrap(format),
                          ),
                      )
                        ? "flow-root"
                        : undefined,
                      height: page.descriptor.height / 15,
                      paddingBottom: page.descriptor.bottomMargin / 15,
                      paddingLeft: page.descriptor.leftMargin / 15,
                      paddingRight: page.descriptor.rightMargin / 15,
                      paddingTop: page.descriptor.topMargin / 15,
                      width: page.descriptor.width / 15,
                    }}
                  >
                    {!page.empty && (
                      <WriterPageDecoration
                        document={document}
                        page={page}
                        previous={pages[pageIndex - 1]}
                        baselineGridColor={props.baselineGridColor}
                      />
                    )}
                    <WriterPageStories
                      document={document}
                      page={page}
                      root={root}
                      stories={pageStories[pageIndex] ?? []}
                      retainParagraphElement={
                        /** Registers the actual page occurrence for browser selection. @param id - Native paragraph ID. @param element - Mounted paragraph or removal. @returns Nothing. */ (
                          id,
                          element,
                        ) => {
                          const key = `story:${pageIndex}:${id}`;
                          if (element === null) paragraphElements.delete(key);
                          else paragraphElements.set(key, element);
                        }
                      }
                      paragraphs={paragraphByNodeIndex}
                      graphics={graphics}
                      anchored={anchored}
                      renderTextFrame={
                        /** Paints a visible read-only story fly. @param fly - Connected fly. @param node - Layout anchor. @param width - Story print width. @returns Text fly occurrence. */
                        (fly, node, width) =>
                          renderTextFly(page, fly, width, { node, readOnly: true })
                      }
                    />
                    <WriterPositionedFlies
                      frames={pageAnchored.get(pageIndex + 1)}
                      page={page}
                      report={report}
                      renderTextFrame={
                        /** Paints the text frame on its physical page. @param frame - Page-bound frame. @returns Browser frame. */ (
                          frame,
                        ) => renderTextFly(page, frame, undefined)
                      }
                    />
                    {page.tableFrames
                      .filter(
                        /** filter handles this value. @param frame - Input 1. @returns The result. */ (
                          frame,
                        ) =>
                          frame.afterParagraphIndex < 0 ||
                          !page.textFrames.some(
                            /** some handles this value. @param textFrame - Input 1. @returns The result. */ (
                              textFrame,
                            ) =>
                              props.paragraphs[frame.afterParagraphIndex]?.id === textFrame.nodeId,
                          ),
                      )
                      .map(
                        /** Paints one leading native table on this page. @param table - Actual table fragment. @returns Browser table. */
                        (table) => renderTable(table, page),
                      )}
                    {page.textFrames.map(
                      /** Renders one Writer text-frame fragment on the current page. @param frame - Writer fragment. @param frameIndex - Fragment index. @returns Browser paragraph. */ (
                        frame,
                        frameIndex,
                      ) => {
                        if (frame.IsHiddenNow()) return null;
                        const paragraph = paragraphById.get(frame.nodeId) as WriterParagraph;
                        const index = props.paragraphs.indexOf(paragraph);
                        const marks = (
                          numberedFrames[pageIndex] as (typeof numberedFrames)[number]
                        )[frameIndex] as (typeof numberedFrames)[number][number];
                        const lineNumbers = marks.map(
                          /** Converts a Writer line mark to browser points. @param mark - Core mark. @returns Visual position. */
                          (mark) => ({ number: mark.number, topPt: mark.topTwips / 20 }),
                        );
                        return (
                          <Fragment key={`${paragraph.id}:${frame.start}`}>
                            {renderAnchoredFrames(
                              page,
                              paragraph.nodeIndex,
                              page.descriptor.width -
                                page.descriptor.leftMargin -
                                page.descriptor.rightMargin,
                              frame,
                            )}
                            <WriterEditableParagraph
                              index={index}
                              isActive={paragraph.id === props.activeParagraphId}
                              listMarker={paragraph.listMarker}
                              paragraph={paragraph}
                              fragmentStart={frame.start}
                              fragmentEnd={frame.end}
                              topSpacingPt={frame.topSpacing / 20}
                              flyBottomSpacingPt={frame.flyBottomSpacing / 20}
                              isFollow={frame.IsFollow()}
                              lineNumbers={lineNumbers}
                              deviceLines={frame.GetDeviceTextLines()}
                              retainElement={
                                /** Retains the DOM identity used by SwEditWin. @param paragraphId - Projection identity. @param element - Mounted paragraph or null. @returns Nothing. */ (
                                  paragraphId,
                                  element,
                                ) => {
                                  const key = `${paragraphId}:${frame.start}`;
                                  if (element === null) paragraphElements.delete(key);
                                  else paragraphElements.set(key, element);
                                }
                              }
                            />
                            {lastFrame.get(frame.nodeId) === `${pageIndex}:${frame.start}`
                              ? page.tableFrames
                                  .filter(
                                    /** filter handles this value. @param tableFrame - Input 1. @returns The result. */ (
                                      tableFrame,
                                    ) => tableFrame.afterParagraphIndex === index,
                                  )
                                  .map(
                                    /** Paints each table on its native page. @param table - Actual table fragment. @returns Browser table. */
                                    (table) => renderTable(table, page),
                                  )
                              : null}
                          </Fragment>
                        );
                      },
                    )}
                  </section>
                </div>
              </WriterInlineFrameDevice>
            ),
          )}
        </article>
      </WriterGraphicCropContext.Provider>
    </WriterFormulaPreviewContext.Provider>
  );
}
