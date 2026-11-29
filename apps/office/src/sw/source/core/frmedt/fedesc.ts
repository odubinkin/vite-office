/** @fileoverview Native physical-page and body-flow page-style resolution from fedesc.cxx. */
import { FindPageDescByName } from "../doc/poolfmt-page";
import type { SwDoc } from "../doc/doc";
import { SwTableNode } from "../docnode/node";
import type { SwTextNode } from "../txtnode/ndtxt";
import type { SwPageFrame } from "../layout/newfrm";
import { SwFormatPageDesc } from "../attr/fmtpdsc";
import { RES_PAGEDESC } from "../../../inc/hintids";
import type { SwFEShell } from "./fetab";
import type { SwTable } from "../table/swtable";
import { SwUndoParagraphItem } from "../undo/unattr";

/** Original body flow owners that carry a page format in the represented layout. */
type SwPageFlowNode = SwTextNode | SwTableNode;

/** Reads the first text or top-level table flow on the physical page. @param page - Actual page. @returns Original body owner. */
function FindFirstBodyContent(page: SwPageFrame): SwPageFlowNode | undefined {
  const text = page.textFrames
    .find(
      /** Skips hidden text frames when choosing the first body flow. @param frame - Physical text occurrence. @returns Whether it participates. */
      (frame) => !frame.IsHiddenNow(),
    )
    ?.GetTextNodeFirst();
  const table = page.tableFrames
    .find(
      /** Excludes floating table content. @param frame - Physical table occurrence. @returns Whether it is in body flow. */
      (frame) => !frame.fly,
    )
    ?.table.GetTableNode();
  if (table && (!text || table.GetIndex() < text.GetIndex())) return table;
  return text;
}

/** Reads the effective original page item from a first body flow, including inherited items. @param node - Native flow owner. @returns Original assignment. */
export function GetPageDescItem(node: SwPageFlowNode): SwFormatPageDesc {
  return (
    node instanceof SwTableNode
      ? node.GetTable().GetFrameFormat().GetAttrSet().Get(RES_PAGEDESC)
      : node.GetAttr(RES_PAGEDESC)
  ) as SwFormatPageDesc;
}

/** Walks back from the current physical page to the original assignment, or uses the first body flow. @param doc - Active document. @param pages - Current formatted pages. @param physicalPage - One-based physical page. @returns Owner and any original page restart. */
export function FindCurrentPageDescAssignment(
  doc: SwDoc,
  pages: readonly SwPageFrame[],
  physicalPage: number,
): { node: SwPageFlowNode; offset?: number | undefined } | undefined {
  for (let index = Math.min(physicalPage, pages.length) - 1; index >= 0; --index) {
    const page = pages[index];
    const node = page && FindFirstBodyContent(page);
    if (!node) continue;
    const item = GetPageDescItem(node);
    if (item.GetPageDescName()) return { node, offset: item.GetNumOffset() };
  }
  for (const page of pages) {
    const node = FindFirstBodyContent(page);
    if (node) return { node };
  }
  const node = doc.GetNodes().getBodyContent()[0];
  return node ? { node } : undefined;
}

/** Applies the named style using the original page-assignment owner and native history. @param shell - Active shell. @param name - Page style UI name. @param applyTableItem - Table frame mutation using native history. @returns Whether the page assignment changed. */
export function SetPageStyle(
  shell: SwFEShell,
  name: string,
  applyTableItem: (table: SwTable, item: SwFormatPageDesc) => boolean,
): boolean {
  const cursor = shell.GetCursor();
  if (
    cursor.GetPoint().compare(cursor.GetMark()) !== 0 ||
    shell.IsTableMode() ||
    shell.GetSelectedFlyFrame()
  )
    return false;
  const doc = shell.GetDoc();
  const match = FindPageDescByName(doc, name);
  if (match === undefined) return false;
  const owner = FindCurrentPageDescAssignment(
    doc,
    shell.GetLayout().GetFormattedPages(),
    shell.GetPhyPageNum(),
  );
  if (!owner) return false;
  return doc.RunModelTransaction(
    /** Materializes the descriptor and changes one body item in the same model transaction. @returns Whether the item changed. */ () => {
      const style =
        typeof match === "number"
          ? doc.getIDocumentStylePoolAccess().GetPageDescFromPool(match)
          : match;
      const item = new SwFormatPageDesc(style.GetName(), owner.offset);
      const node = owner.node;
      try {
        if (item.equals(GetPageDescItem(node))) return false;
        if (node instanceof SwTableNode) return applyTableItem(node.GetTable(), item);
        const state = shell.CaptureCursorState();
        try {
          return shell.ApplyAction(
            new SwUndoParagraphItem(
              node,
              node.GetpSwAttrSet()?.GetItemIfSet(item.Which(), false),
              item,
              state,
              state,
            ),
          );
        } finally {
          state.pendingCharacterItems.Dispose();
        }
      } finally {
        item.Dispose();
      }
    },
  );
}
