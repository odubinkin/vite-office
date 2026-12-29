/** @fileoverview Writes model-owned Writer table rows and cell sections to HTML. */
import type { SwNode } from "../../core/docnode/node";
import type { SwTable, SwTableBox } from "../../core/table/swtable";
import { SwXMLTableLines } from "../xml/xmltble";

/** Serializes the original grid and recursively writes complete cell contents. @param table - Native table. @param writeNodes - Original cell content exporter. @param selection - Selected box rows in document order. @returns Portable table markup. */
export function WriteHTMLTable(
  table: SwTable,
  writeNodes: (nodes: readonly SwNode[]) => string,
  selection?: readonly (readonly SwTableBox[])[],
): string {
  const grid = new SwXMLTableLines(table);
  const lines =
    selection ??
    table.GetTabLines().map(
      /** Keeps all boxes when writing a complete table. @param line - Table row. @returns Its boxes. */
      (line) => line.GetTabBoxes(),
    );
  let columns = grid.GetColumnWidths();
  if (selection) {
    const selected = new Set(selection.flat());
    const used = new Set<number>();
    for (const line of table.GetTabLines()) {
      let column = 0;
      for (const box of line.GetTabBoxes()) {
        const end = column + grid.GetColumnSpan(box);
        if (selected.has(box)) for (let i = column; i < end; i++) used.add(i);
        column = end;
      }
    }
    columns = columns.filter(
      /** Renormalizes widths across only the exported grid. @param _width - Column width. @param index - Source column. @returns Whether exported. */
      (_width, index) => used.has(index),
    );
  }
  const total = columns.reduce(
    /** Sums the model's union-grid widths. @param sum - Accumulated width. @param width - Original column width. @returns New sum. */
    (sum, width) => sum + width,
    0,
  );
  const cols =
    total > 0
      ? columns
          .map(
            /** Writes a proportional native column width. @param width - Column width. @returns HTML column markup. */
            (width) => `<col width="${Math.max(1, Math.round((width * 100) / total))}%">`,
          )
          .join("")
      : "";
  const repeat = table.GetRowsToRepeat();
  let html = "<table>" + (cols ? `<colgroup>${cols}</colgroup>` : "");
  let skipUntil = 0;
  for (const [index, line] of lines.entries()) {
    if (index === 0 && repeat > 0) html += "<thead>";
    if (index === repeat) html += (repeat > 0 ? "</thead>" : "") + "<tbody>";
    if (index < skipUntil) continue;
    // SwHTMLWrtTable::OutTableCells folds a uniform vertical merge into
    // one row. A partial selection can widen below it, so keep any live cells.
    const span = line[0]?.getRowSpan() ?? 1;
    const end = Math.min(index + span, lines.length);
    if (
      span > 1 &&
      line.every(
        /** Checks the common span. @param box - Selected cell. @returns Whether aligned. */
        (box) => box.getRowSpan() === span,
      ) &&
      lines.slice(index + 1, end).every(
        /** Checks the rows to omit. @param row - Following row. @returns Whether entirely covered. */
        (row) =>
          row.every(
            /** Checks a continuation. @param box - Selected cell. @returns Whether covered. */
            (box) => box.getRowSpan() < 1,
          ),
      )
    )
      skipUntil = end;
    html += "<tr>";
    for (const box of line) {
      const rows = skipUntil > index ? 1 : Math.min(box.getRowSpan(), lines.length - index);
      if (rows < 1) continue;
      const cols = grid.GetColumnSpan(box);
      const start = box.GetStartNode();
      const nodes = start
        .GetNodes()
        .entries()
        .slice(start.GetIndex() + 1, start.EndOfSectionIndex());
      const attrs = (cols > 1 ? ` colspan="${cols}"` : "") + (rows > 1 ? ` rowspan="${rows}"` : "");
      html += `<td${attrs}>${writeNodes(nodes)}</td>`;
    }
    html += "</tr>";
  }
  return (
    html + (lines.length > 0 ? (repeat >= lines.length ? "</thead>" : "</tbody>") : "") + "</table>"
  );
}
