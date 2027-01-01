/** @fileoverview Browser table frame over canonical SwTable rows and SwTextNode cell paragraphs. */
import { RedlineType } from "../../../svx/inc/ctredlin";
import { SwFrameSize } from "../../inc/fmtfsize";
import { SwXMLTableLines } from "../../source/filter/xml/xmltble";

import { VertOrientation } from "../../../offapi/com/sun/star/text/VertOrientation";

import { SwRowFrame, SwCellFrame } from "../../source/core/layout/tabfrm";

import { useContext } from "react";
import { WriterFormulaPreviewContext } from "./writer-formula-preview-context";
import type { SwTable } from "../../source/core/table/swtable";
import { isInProtectedTable } from "../../source/core/crsr/trvltbl";
import { SwTableNode } from "../../source/core/docnode/node";
import { SwTabFrame, type SwTablePrintArea } from "../../source/core/layout/tabfrm";
import type { WriterParagraphProjection } from "../presentation/writer-view-projection";
import { WriterTableSelectionOutline } from "./WriterTableSelectionOutline";
import { WriterEditableParagraph } from "./WriterEditableParagraph";
import type { SvxBoxItem } from "../../../editeng/source/items/frmitems";
import { browserBorderLine } from "../../../svx/browser/dialog/border-line";
import { Style } from "../../../svx/source/dialog/framelink";
import { SwTabFramePainter } from "../../source/core/layout/paintfrm";

import type { SvxBrushItem } from "../../../editeng/source/items/frmitems.brush";
import { RES_BACKGROUND } from "../../inc/hintids";
import { writerColorValue } from "../../source/core/attr/swatrset";
import type { SwFrameFormat } from "../../source/core/layout/atrfrm";

import { browserFrameWritingMode } from "./frame-decoration";

/** Reads the native Standard redline colors used for table backgrounds. @param type - Model redline kind. @returns Native fill, if a structural deletion or insertion exists. */
function redlineBackground(type: RedlineType): string | undefined {
  if (type === RedlineType.Delete) return "#fce6f4";
  if (type === RedlineType.Insert) return "#e1f2fa";
  return undefined;
}

/** Projects an authored frame brush at the browser paint boundary. @param format - Native frame owner. @returns Browser color or absent. */
function browserFrameBackground(format: SwFrameFormat): string | undefined {
  const brush = format.GetAttrSet().GetItemIfSet(RES_BACKGROUND, false) as SvxBrushItem | undefined;
  return brush === undefined ? undefined : writerColorValue(brush.GetColor(), "transparent");
}

/** Projects the four independent native edges and distances directly. @param item - Actual box item. @param fixedGuide - Use isolated fixed-row guides. @returns Browser geometry. */
function browserCellBoxStyle(item: SvxBoxItem, fixedGuide: boolean): React.CSSProperties {
  return {
    borderTop: browserBorderLine(item.GetTop(), fixedGuide),
    borderBottom: browserBorderLine(item.GetBottom(), fixedGuide),
    borderLeft: browserBorderLine(item.GetLeft(), fixedGuide),
    borderRight: browserBorderLine(item.GetRight(), fixedGuide),
    paddingTop: item.GetDistance(0) / 15,
    paddingBottom: item.GetDistance(1) / 15,
    paddingLeft: item.GetDistance(2) / 15,
    paddingRight: item.GetDistance(3) / 15,
  };
}

/** Paints native frames anchored to a text node within its enclosing print width. */
export type RenderAnchoredFrames = (nodeIndex: number, availableWidth: number) => React.ReactNode;

/** Renders one visible, editable Writer table with row selection. */
/** Handles the browser table interaction. @param argument1 - Callback input. @returns Callback result. */ export function WriterEditableTable({
  table,
  nativeFrame,
  printArea,
  availableWidth,
  selectedBoxes,
  firstRow = 0,
  lastRow = table.GetTabLines().length - 1,
  repeatedHeaderRows = 0,
  measureNaturalRows = false,
  readOnly = false,
  retainElement,
  paragraphs,
  activeParagraphId,
  retainParagraphElement,
  renderAnchoredFrames,
}: Readonly<{
  table: SwTable;
  nativeFrame?: SwTabFrame | undefined;
  printArea?: SwTablePrintArea;
  availableWidth?: number;
  selectedBoxes?: readonly number[] | undefined;
  firstRow?: number;
  lastRow?: number;
  repeatedHeaderRows?: number;
  /** Device measurement consumes natural content before authored row-size constraints. */
  measureNaturalRows?: boolean;
  readOnly?: boolean;
  retainElement?: ((element: HTMLTableElement | null, name: string) => void) | undefined;
  paragraphs: ReadonlyMap<number, WriterParagraphProjection>;
  activeParagraphId?: string;
  retainParagraphElement?: (id: string, element: HTMLElement | null) => void;
  renderAnchoredFrames?: RenderAnchoredFrames | undefined;
}>): React.JSX.Element | null {
  const formula = useContext(WriterFormulaPreviewContext);
  const nativeTable = nativeFrame ?? new SwTabFrame(table);
  try {
    const firstFrame = nativeTable.Lower() as SwRowFrame | undefined;
    if (!firstFrame) return null;
    const lines = table.GetTabLines();
    const visibleRows: number[] = [];
    for (
      let frame: SwRowFrame | undefined = firstFrame;
      frame;
      frame = frame.GetNext() as SwRowFrame | undefined
    )
      visibleRows.push(lines.indexOf(frame.GetTabLine()));
    const firstVisible = visibleRows[0] as number;
    const lastVisible = visibleRows.at(-1) as number;
    const showRedlines = !table
      .GetFrameFormat()
      .GetDoc()
      .GetIDocumentRedlineAccess()
      .IsHideRedlines();
    const format = table.GetFormat();
    const spacing = nativeTable.GetFormat().GetULSpace();
    const collapsing = nativeTable.IsCollapsingBorders();
    const resolved = new Map<string, Style>();
    if (collapsing)
      new SwTabFramePainter(nativeTable).PaintLines(
        /** Projects resolved native line ownership onto the existing flat cell paint device. @param line - Native interval. @param horizontal - Native family. @returns Nothing. */
        (line, horizontal) => {
          resolved.set(`${horizontal}:${line.mnKey}:${line.mnStartPos}`, line.maAttribute);
        },
      );
    const grid = new SwXMLTableLines(table);
    const columnWidth = grid.GetColumnWidths().reduce(
      /** Adds native column reference widths. @param sum - Previous extent. @param width - Column width. @returns Total. */
      (sum, width) => sum + width,
      0,
    );
    const tableName = table.GetName();
    let hasSelectedCells = false;
    const area = printArea ?? nativeTable.Format(availableWidth ?? format.width ?? columnWidth);
    return (
      <div className="relative max-w-full" data-writer-table={tableName}>
        <table
          aria-label={tableName}
          data-writer-table-node={table.GetTableNode().GetIndex()}
          className="table-fixed"
          ref={
            retainElement &&
            /** Registers this table independently of the containing cell. @param element - Mounted measurement table. @returns Nothing. */ ((
              element,
            ) => retainElement(element, tableName))
          }
          style={{
            ...browserFrameWritingMode(table.GetFrameFormat()),
            backgroundColor: browserFrameBackground(table.GetFrameFormat()),
            tableLayout: "fixed",
            borderCollapse: collapsing ? "collapse" : "separate",
            borderSpacing: 0,
            width: area.width / 15,
            marginLeft: area.left / 15,
            marginRight: area.right / 15,
            marginTop: firstRow <= firstVisible ? spacing.GetUpper() / 15 : 0,
            marginBottom: lastRow >= lastVisible ? spacing.GetLower() / 15 : 0,
          }}
        >
          <colgroup>
            {grid.GetColumnWidths().map(
              /** Handles the browser table interaction. @param argument1 - Callback input. @param argument2 - Callback input. @returns Callback result. */ (
                width,
                index,
              ) => (
                <col
                  key={index}
                  style={{
                    width: `${columnWidth === 0 ? 100 / grid.GetColumnWidths().length : (width * 100) / columnWidth}%`,
                  }}
                />
              ),
            )}
          </colgroup>
          <tbody>
            {[
              ...Array.from(
                { length: repeatedHeaderRows },
                /** Addresses original rows in repeated headlines. @param _slot - Array slot. @param index - Original row index. @returns Index. */
                (_slot, index) => index,
              ),
              ...Array.from(
                { length: lastRow - firstRow + 1 },
                /** Addresses the source rows of this table fragment. @param _slot - Array slot. @param index - Fragment offset. @returns Original index. */
                (_slot, index) => firstRow + index,
              ),
            ].map(
              /** Handles the browser table interaction. @param argument1 - Callback input. @param argument2 - Callback input. @returns Callback result. */ (
                rowIndex,
                frameRowIndex,
              ) => {
                const row = table.GetTabLines()[rowIndex] as ReturnType<
                  SwTable["GetTabLines"]
                >[number];
                let rowFrame: SwRowFrame | undefined = firstFrame;
                let paintRow = 0;
                while (rowFrame !== undefined && rowFrame.GetTabLine() !== row) {
                  rowFrame = rowFrame.GetNext() as SwRowFrame | undefined;
                  paintRow++;
                }
                if (rowFrame === undefined) return null;
                const nativeRow = rowFrame;
                const rowChange = showRedlines ? row.GetRedlineType() : RedlineType.None;
                const rowSize = nativeRow.GetFormat().GetFrameSize();
                const fixed = !measureNaturalRows && nativeRow.HasFixSize();
                const isRepeatedHeadline = frameRowIndex < repeatedHeaderRows;
                let nativeCell = nativeRow.Lower();
                let paintCell = 0;
                return (
                  <tr
                    aria-selected={
                      !isRepeatedHeadline &&
                      row
                        .GetTabBoxes()
                        .every(
                          /** Projects actual native table ownership. @param box - Current owner. @returns Operation result. */ (
                            box,
                          ) => selectedBoxes?.includes(box.GetStartNode().GetIndex()) === true,
                        )
                    }
                    data-writer-table-row={rowIndex}
                    data-writer-repeated-headline={isRepeatedHeadline ? "true" : undefined}
                    key={rowIndex}
                    style={{
                      backgroundColor:
                        redlineBackground(rowChange) ??
                        browserFrameBackground(row.GetFrameFormat()),
                      height:
                        measureNaturalRows || rowSize.GetHeightSizeType() === SwFrameSize.Variable
                          ? undefined
                          : rowSize.GetHeight() / 15,
                    }}
                  >
                    {row.GetTabBoxes().map(
                      /** Handles the browser table interaction. @param argument1 - Callback input. @param argument2 - Callback input. @returns Callback result. */ (
                        cell,
                        cellIndex,
                      ) => {
                        const frame = nativeCell as SwCellFrame | undefined;
                        if (frame?.GetTabBox() !== cell) return null;
                        nativeCell = frame.GetNext();
                        const paintColumn = paintCell++;
                        const signedSpan = frame.GetTabBox().getRowSpan();
                        // The browser uses the original row frames for each displayed follow fragment.
                        const startsFollow =
                          !isRepeatedHeadline && firstRow > firstVisible && rowIndex === firstRow;
                        const layoutSpan =
                          startsFollow && signedSpan < 0 ? -signedSpan : signedSpan;
                        if (layoutSpan < 1) return null;
                        const spanEnd = Math.min(
                          rowIndex + layoutSpan,
                          isRepeatedHeadline ? repeatedHeaderRows : lastRow + 1,
                        );
                        let rowSpan = 1;
                        while ((visibleRows[paintRow + rowSpan] ?? Infinity) < spanEnd) rowSpan++;
                        const cellFormat = frame.GetFormat(),
                          boxItem = cellFormat.GetBox(),
                          boxStyle = browserCellBoxStyle(boxItem, fixed);
                        if (collapsing) {
                          boxStyle.borderTop = browserBorderLine(
                            resolved.get(`true:${paintRow}:${paintColumn}`),
                            fixed,
                          );
                          boxStyle.borderBottom = browserBorderLine(
                            resolved.get(`true:${paintRow + 1}:${paintColumn}`),
                            fixed,
                          );
                          boxStyle.borderLeft = browserBorderLine(
                            resolved.get(`false:${paintColumn}:${paintRow}`),
                            fixed,
                          );
                          boxStyle.borderRight = browserBorderLine(
                            resolved.get(`false:${paintColumn + 1}:${paintRow}`),
                            fixed,
                          );
                        }
                        const contentNodes = cell.GetContentNodes();
                        const hasChildren =
                          renderAnchoredFrames !== undefined ||
                          contentNodes.some(
                            /** Checks whether child sections need the native cell print width. @param node - Direct native content. @returns Whether this is a nested table. */
                            (node) => node instanceof SwTableNode,
                          );
                        const cellPrintWidth = hasChildren
                          ? Math.max(
                              0,
                              nativeTable.GetBoxPrintWidth(
                                cell,
                                availableWidth ?? area.left + area.width + area.right,
                              ) -
                                boxItem.GetDistance(2) -
                                boxItem.GetDistance(3),
                            )
                          : 0;
                        let paragraphIndex = 0;
                        const content = contentNodes.map(
                          /** Renders the actual child table or direct paragraph in cell order. @param paragraph - Direct content node. @returns Connected browser content. */ (
                            paragraph,
                          ) => {
                            if (paragraph instanceof SwTableNode) {
                              return (
                                <WriterEditableTable
                                  key={paragraph.GetIndex()}
                                  table={paragraph.GetTable()}
                                  availableWidth={cellPrintWidth}
                                  renderAnchoredFrames={renderAnchoredFrames}
                                  paragraphs={paragraphs}
                                  selectedBoxes={isRepeatedHeadline ? undefined : selectedBoxes}
                                  {...(activeParagraphId === undefined
                                    ? {}
                                    : { activeParagraphId })}
                                  {...(retainParagraphElement === undefined
                                    ? {}
                                    : { retainParagraphElement })}
                                  retainElement={retainElement}
                                />
                              );
                            }
                            const projection = paragraphs.get(paragraph.GetIndex());
                            if (projection === undefined)
                              throw new Error(
                                "Writer table cell has no connected paragraph projection.",
                              );
                            if (projection.mergedContinuation) return null;
                            const index = paragraphIndex++;
                            if (projection.hiddenByParaField) return null;
                            const paragraphElement = (
                              <WriterEditableParagraph
                                cellPosition={{ rowIndex, cellIndex, paragraphIndex: index }}
                                index={index}
                                isActive={activeParagraphId === projection.id}
                                inlineFrameWidth={cellPrintWidth}
                                key={projection.id}
                                listMarker={projection.listMarker}
                                paragraph={projection}
                                readOnly={readOnly}
                                protectedContent={isInProtectedTable(paragraph)}
                                retainElement={
                                  /** Registers visible paragraphs;measurement uses the same render without a live selection surface. @param id - Stable display ID. @param element - Paragraph mount or cleanup. @returns Nothing. */ (
                                    id,
                                    element,
                                  ) => retainParagraphElement?.(id, element)
                                }
                              />
                            );
                            const flies = renderAnchoredFrames?.(
                              paragraph.GetIndex(),
                              cellPrintWidth,
                            );
                            return flies ? (
                              <div key={projection.id} style={{ display: "flow-root" }}>
                                {flies}
                                {paragraphElement}
                              </div>
                            ) : (
                              paragraphElement
                            );
                          },
                        );
                        const displayedContent =
                          formula?.box === cell ? (
                            <bdi
                              dir="ltr"
                              contentEditable={false}
                              data-writer-formula-preview
                              className="whitespace-pre-wrap"
                            >
                              {formula.draft ?? "\u00a0"}
                            </bdi>
                          ) : formula?.clearedBoxes?.has(cell) ? (
                            "\u00a0"
                          ) : (
                            content
                          );
                        const CellTag = rowIndex < table.GetRowsToRepeat() ? "th" : "td";
                        const selected =
                          !isRepeatedHeadline &&
                          selectedBoxes?.includes(cell.GetStartNode().GetIndex()) === true;
                        if (selected) hasSelectedCells = true;
                        return (
                          <CellTag
                            data-writer-table-box={cell.GetStartNode().GetIndex()}
                            data-writer-covered-cell={signedSpan < 1 ? "true" : undefined}
                            data-writer-editor-selected={selected ? "true" : undefined}
                            data-writer-border-guide={
                              [0, 1, 2, 3].every(
                                /** Checks native painted border absence. @param edge - Side. @returns Whether empty. */ (
                                  edge,
                                ) => boxItem.GetLine(edge)?.isEmpty() ?? true,
                              )
                                ? "true"
                                : undefined
                            }
                            className="relative"
                            colSpan={grid.GetColumnSpan(cell)}
                            rowSpan={rowSpan > 1 ? rowSpan : undefined}
                            key={cellIndex}
                            style={{
                              ...browserFrameWritingMode(cellFormat),
                              backgroundColor:
                                rowChange !== RedlineType.None
                                  ? "transparent"
                                  : ((showRedlines
                                      ? redlineBackground(cell.GetRedlineType())
                                      : undefined) ?? browserFrameBackground(cellFormat)),
                              ...(fixed ? { border: "none", padding: 0 } : boxStyle),
                              outline: [0, 1, 2, 3].every(
                                /** Keeps borderless table guides outside native column geometry. @param edge - Native side. @returns Whether unpainted. */
                                (edge) => boxItem.GetLine(edge)?.isEmpty() ?? true,
                              )
                                ? "1px dashed #cbd5e1"
                                : undefined,
                              outlineOffset: -1,
                              verticalAlign:
                                cellFormat.GetVertOrient().GetVertOrient() ===
                                VertOrientation.CENTER
                                  ? "middle"
                                  : cellFormat.GetVertOrient().GetVertOrient() ===
                                      VertOrientation.BOTTOM
                                    ? "bottom"
                                    : "top",
                            }}
                          >
                            {fixed ? (
                              <div
                                data-writer-fixed-row-content="true"
                                style={{
                                  position: "absolute",
                                  top: 0,
                                  left: 0,
                                  right: 0,
                                  height: rowSize.GetHeight() / 15,
                                  boxSizing: "border-box",
                                  overflow: "hidden",
                                  display: "flex",
                                  flexDirection: "column",
                                  justifyContent:
                                    cellFormat.GetVertOrient().GetVertOrient() ===
                                    VertOrientation.CENTER
                                      ? "safe center"
                                      : cellFormat.GetVertOrient().GetVertOrient() ===
                                          VertOrientation.BOTTOM
                                        ? "safe flex-end"
                                        : "flex-start",
                                  ...boxStyle,
                                }}
                              >
                                {displayedContent}
                              </div>
                            ) : (
                              displayedContent
                            )}
                          </CellTag>
                        );
                      },
                    )}
                  </tr>
                );
              },
            )}
          </tbody>
        </table>
        {hasSelectedCells && <WriterTableSelectionOutline />}
      </div>
    );
  } finally {
    if (nativeFrame === undefined) nativeTable.DestroyImpl();
  }
}
