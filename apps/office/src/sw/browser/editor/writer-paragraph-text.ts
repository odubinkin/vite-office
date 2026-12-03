/** @fileoverview Enumerates the DOM text contributing to Writer model positions. */

/** Enumerates the DOM text nodes owned by a single Writer paragraph and its character portions. @param paragraph - Actual native paragraph projection. @returns Text nodes in model order. */
export function* getWriterParagraphTextNodes(paragraph: HTMLElement): IterableIterator<Text> {
  const walker = paragraph.ownerDocument.createTreeWalker(
    paragraph,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    {
      /** Skips visual expansions and nested fly contents while retaining model markers. @param node - DOM descendant. @returns Native tree-walker action. */
      acceptNode: (node) =>
        node instanceof Element &&
        (node.hasAttribute("data-writer-inline-fly-content") ||
          node.hasAttribute("data-writer-field-expansion"))
          ? NodeFilter.FILTER_REJECT
          : node instanceof Text
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP,
    },
  );
  for (let node = walker.nextNode(); node instanceof Text; node = walker.nextNode()) yield node;
}
