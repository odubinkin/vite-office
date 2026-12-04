/** @fileoverview Writes model-owned Writer table rows and cell sections to HTML. */
import type { SwNode } from "../../core/docnode/node";
import type { SwTable } from "../../core/table/swtable";
import { SwXMLTableLines } from "../xml/xmltble";

/** Serializes the original grid and recursively writes complete cell contents. @param table - Native table. @param writeNodes - Original cell content exporter. @returns Portable table markup. */
export function WriteHTMLTable(
  table: SwTable,
  writeNodes: (nodes: readonly SwNode[]) => string,
): string {
  const grid = new SwXMLTableLines(table);
  const columns = grid.GetColumnWidths();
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
  const lines = table.GetTabLines();
  const repeat = table.GetRowsToRepeat();
  let html = "<table>" + (cols ? `<colgroup>${cols}</colgroup>` : "");
  for (const [index, line] of lines.entries()) {
    if (index === 0 && repeat > 0) html += "<thead>";
    if (index === repeat) html += (repeat > 0 ? "</thead>" : "") + "<tbody>";
    html += "<tr>";
    for (const box of line.GetTabBoxes()) {
      const rows = box.getRowSpan();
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
