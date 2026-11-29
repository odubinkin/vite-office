/** @fileoverview Keeps the surrounding paragraph's one fly marker separate from text inside the fly. */

/** Enumerates the DOM text nodes owned by a single Writer paragraph and its character portions. @param paragraph - Actual native paragraph projection. @returns Text nodes in model order. */
export function* getWriterParagraphTextNodes(paragraph: HTMLElement): IterableIterator<Text> {
  const walker = paragraph.ownerDocument.createTreeWalker(
    paragraph,
    NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT,
    {
      /** Rejects nested editable fly contents while retaining their inline marker. @param node - DOM descendant. @returns Native tree-walker action. */
      acceptNode: (node) =>
        node instanceof Element && node.hasAttribute("data-writer-inline-fly-content")
          ? NodeFilter.FILTER_REJECT
          : node instanceof Text
            ? NodeFilter.FILTER_ACCEPT
            : NodeFilter.FILTER_SKIP,
    },
  );
  for (let node = walker.nextNode(); node instanceof Text; node = walker.nextNode()) yield node;
}
