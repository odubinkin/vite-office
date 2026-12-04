/**
 * @fileoverview Imports the bounded browser HTML transfer subset at the pinned
 * LibreOffice HTML import subset through a browser-owned DOM adapter.
 */

import { WRITER_MAX_LIST_LEVEL } from "../../../source/core/doc/list";
import {
  createWriterTextRuns,
  normalizeWriterTextRuns,
  type WriterTextRun,
} from "../../../source/filter/basflt/writer-transfer";
import type { WriterCharacterAttributes } from "../../../source/core/txtnode/txatbase";
import type { WriterHyperlink } from "../../../source/core/txtnode/fmtatr2";

/** One safe paragraph imported from a transfer document. */
export interface WriterClipboardPasteParagraph {
  readonly listKind: "bullet" | "none" | "numbered";
  readonly listLevel: number;
  readonly runs: readonly WriterTextRun[];
}

/** Bounded Writer text imported from rich or plain clipboard formats. */
export interface WriterClipboardPaste {
  readonly isBlock: boolean;
  readonly paragraphs: readonly WriterClipboardPasteParagraph[];
  readonly source: "html" | "plain-text";
  readonly structuralHtml?: string;
}

const defaultPasteCharacterAttributes: WriterCharacterAttributes = {
  bold: false,
  italic: false,
  underline: false,
};

/** Imports HTML through the bounded Writer HTML filter and falls back to plain text. @param html - Rich clipboard markup. @param plainText - Plain fallback text. @param document - Detached-element owner for browser parsing. @returns Bounded paste data or undefined when empty. */
export function parseWriterClipboardPaste(
  html: string,
  plainText: string,
  document: Document,
): WriterClipboardPaste | undefined {
  let rich:
    | Readonly<{ isBlock: boolean; paragraphs: readonly WriterClipboardPasteParagraph[] }>
    | undefined;
  if (html.trim().length > 0) {
    const container = document.createElement("div");
    container.innerHTML = html;
    if (container.querySelector("table, div[id]")) {
      const structuralHtml = sanitizeStructuralHtml(container);
      if (structuralHtml) return { isBlock: true, paragraphs: [], source: "html", structuralHtml };
    }
    const parsed = parseWriterClipboardHtmlDocument(container);
    if (
      parsed.paragraphs.some(
        /** Tests one imported paragraph for visible runs. @param paragraph - Imported paragraph. @returns Whether it contains runs. */ (
          paragraph,
        ) => paragraph.runs.length > 0,
      ) ||
      container.textContent === ""
    )
      rich = parsed;
  }
  if (rich) return { ...rich, source: "html" };
  if (!plainText) return undefined;
  const lines = plainText.split(/\r\n?|\n/u);
  return {
    isBlock: lines.length > 1,
    paragraphs: lines.map(
      /** Converts one plain-text line to a Writer paragraph. @param text - Line text. @returns Imported paragraph. */ (
        text,
      ) => ({
        listKind: "none",
        listLevel: 0,
        runs: createWriterTextRuns(text),
      }),
    ),
    source: "plain-text",
  };
}

const structuralTransferElements = new Set([
  "TABLE",
  "COLGROUP",
  "COL",
  "THEAD",
  "TBODY",
  "TFOOT",
  "TR",
  "TD",
  "TH",
  "CAPTION",
  "DIV",
  "P",
  "OL",
  "UL",
  "LI",
  "BR",
  "SPAN",
  "B",
  "I",
  "U",
  "STRONG",
  "EM",
  "A",
]);

/** Passes only local formatting and document structure to the native Writer HTML importer. @param source - Detached external clipboard root. @returns Sanitized markup containing structural blocks. */
function sanitizeStructuralHtml(source: HTMLElement): string | undefined {
  const document = source.ownerDocument;
  const target = document.createElement("div");
  /** Copies safe elements and literal text using the browser's own HTML serializer. @param parent - Original DOM subtree. @param destination - Sanitized subtree. @returns Nothing. */
  function append(parent: HTMLElement, destination: HTMLElement): void {
    for (const node of parent.childNodes) {
      if (node.nodeType === 3) {
        destination.append(document.createTextNode(node.textContent ?? ""));
        continue;
      }
      if (!(node instanceof HTMLElement)) continue;
      const tag = node.tagName;
      if (!structuralTransferElements.has(tag)) {
        if (tag === "ARTICLE" || tag === "MAIN" || tag === "SECTION") append(node, destination);
        continue;
      }
      const safe = document.createElement(tag.toLowerCase());
      for (const name of ["rowspan", "colspan", "start", "width", "border"] as const) {
        const value = node.getAttribute(name);
        if (value && /^\d{1,5}%?$/u.test(value)) safe.setAttribute(name, value);
      }
      for (const name of [
        "color",
        "backgroundColor",
        "fontFamily",
        "fontSize",
        "fontWeight",
        "fontStyle",
        "textDecoration",
        "textAlign",
        "verticalAlign",
      ] as const)
        safe.style[name] = node.style[name];
      if (tag === "DIV" && node.id) safe.id = node.id;
      if (tag === "A") {
        const link = getWriterClipboardHyperlink(node);
        if (link) safe.setAttribute("href", link.url);
      }
      append(node, safe);
      destination.append(safe);
    }
  }
  append(source, target);
  return target.querySelector("table, div[id]") ? target.innerHTML : undefined;
}

/** Imports safe block and list structure from one detached HTML document. @param container - Detached parsed HTML root. @returns Imported block structure. */
function parseWriterClipboardHtmlDocument(
  container: HTMLElement,
): Readonly<{ isBlock: boolean; paragraphs: readonly WriterClipboardPasteParagraph[] }> {
  const hasBlockContent = Array.from(container.children).some(isWriterClipboardBlockElement);
  if (!hasBlockContent)
    return {
      isBlock: false,
      paragraphs: [
        {
          listKind: "none",
          listLevel: 0,
          runs: parseWriterClipboardHtml(container, defaultPasteCharacterAttributes),
        },
      ],
    };
  const paragraphs: WriterClipboardPasteParagraph[] = [];
  container.childNodes.forEach(
    /** Imports one root node. @param node - Detached root child. @returns Nothing. */ (node) => {
      if (node instanceof Text) {
        if (node.data.trim().length > 0)
          paragraphs.push({
            listKind: "none",
            listLevel: 0,
            runs: [{ attributes: defaultPasteCharacterAttributes, text: node.data }],
          });
        return;
      }
      if (!(node instanceof HTMLElement)) return;
      if (node.tagName === "OL" || node.tagName === "UL") {
        parseWriterClipboardList(node, 0, paragraphs);
        return;
      }
      if (node.tagName === "P" || node.tagName === "DIV")
        paragraphs.push({
          listKind: "none",
          listLevel: 0,
          runs: parseWriterClipboardHtml(node, defaultPasteCharacterAttributes),
        });
    },
  );
  return { isBlock: true, paragraphs };
}

/** Imports one semantic list and its nested list items in visual order. @param list - Current list element. @param level - Zero-based nesting level. @param paragraphs - Mutable import accumulator. @returns Nothing. */
function parseWriterClipboardList(
  list: HTMLElement,
  level: number,
  paragraphs: WriterClipboardPasteParagraph[],
): void {
  const listKind = list.tagName === "OL" ? "numbered" : "bullet";
  Array.from(list.children).forEach(
    /** Imports one list item. @param child - Candidate list child. @returns Nothing. */ (
      child,
    ) => {
      if (!(child instanceof HTMLElement) || child.tagName !== "LI") return;
      paragraphs.push({
        listKind,
        listLevel: Math.min(level, WRITER_MAX_LIST_LEVEL),
        runs: parseWriterClipboardHtml(child, defaultPasteCharacterAttributes, true),
      });
      Array.from(child.children).forEach(
        /** Recurses into one nested semantic list. @param nested - Candidate nested child. @returns Nothing. */ (
          nested,
        ) => {
          if (nested instanceof HTMLElement && (nested.tagName === "OL" || nested.tagName === "UL"))
            parseWriterClipboardList(nested, level + 1, paragraphs);
        },
      );
    },
  );
}

/** Reports whether one root child establishes supported block structure. @param element - Root HTML child. @returns Whether it is a supported block. */
function isWriterClipboardBlockElement(element: Element): boolean {
  return ["P", "DIV", "OL", "UL"].includes(element.tagName);
}

/** Imports safe semantic descendants as canonical direct-format runs. @param parent - Current HTML parent. @param inheritedAttributes - Attributes inherited from ancestors. @param excludeLists - Whether nested lists are imported separately. @returns Normalized Writer runs. */
function parseWriterClipboardHtml(
  parent: HTMLElement,
  inheritedAttributes: WriterCharacterAttributes,
  excludeLists = false,
): readonly WriterTextRun[] {
  const runs: WriterTextRun[] = [];
  parent.childNodes.forEach(
    /** Imports one inline node. @param node - Current child. @returns Nothing. */ (node) => {
      if (node instanceof Text) {
        runs.push({ attributes: inheritedAttributes, text: node.data });
        return;
      }
      if (!(node instanceof HTMLElement)) return;
      if (node.tagName === "SCRIPT" || node.tagName === "STYLE") return;
      if (excludeLists && (node.tagName === "OL" || node.tagName === "UL")) return;
      if (node.tagName === "BR") {
        runs.push({ attributes: inheritedAttributes, text: "\n" });
        return;
      }
      const children = parseWriterClipboardHtml(
        node,
        getWriterClipboardNodeAttributes(node, inheritedAttributes),
        excludeLists,
      );
      const hyperlink = node.tagName === "A" ? getWriterClipboardHyperlink(node) : undefined;
      runs.push(
        ...children.map(
          /** Adds the safe anchor destination to imported runs. @param run - Child run. @returns Run with optional hyperlink. */ (
            run,
          ) =>
            hyperlink === undefined || run.hyperlink !== undefined ? run : { ...run, hyperlink },
        ),
      );
    },
  );
  return normalizeWriterTextRuns(runs);
}

/** Reads an anchor destination while excluding script and data URLs from the browser transfer boundary. @param element - Imported anchor. @returns Safe bounded hyperlink or undefined. */
function getWriterClipboardHyperlink(element: HTMLElement): WriterHyperlink | undefined {
  const url = element.getAttribute("href")?.trim();
  if (url === undefined || url.length === 0) return undefined;
  const scheme = /^[a-z][a-z\d+.-]*:/iu.exec(url)?.[0].toLowerCase();
  if (scheme !== undefined && !["http:", "https:", "mailto:"].includes(scheme)) return undefined;
  if (
    url.startsWith("//") ||
    Array.from(url).some(
      /** Finds control characters forbidden in transferred destinations. @param character - One URL character. @returns Whether it is a control character. */ (
        character,
      ) => character.charCodeAt(0) < 32,
    )
  )
    return undefined;
  return { url };
}

/** Maps the allowlisted HTML inline subset to Writer direct attributes. @param element - Current inline element. @param inheritedAttributes - Parent attributes. @returns Effective Writer attributes. */
function getWriterClipboardNodeAttributes(
  element: HTMLElement,
  inheritedAttributes: WriterCharacterAttributes,
): WriterCharacterAttributes {
  const color = normalizeCssWriterColor(element.style.color, inheritedAttributes.color, false);
  const highlight = normalizeCssWriterColor(
    element.style.backgroundColor,
    inheritedAttributes.highlight,
    true,
  );
  return {
    ...(color === undefined ? {} : { color }),
    ...(element.tagName === "SPAN" && element.style.fontFamily.trim().length > 0
      ? { fontFamily: element.style.fontFamily }
      : inheritedAttributes.fontFamily === undefined
        ? {}
        : { fontFamily: inheritedAttributes.fontFamily }),
    ...(highlight === undefined ? {} : { highlight }),
    bold: inheritedAttributes.bold || element.tagName === "STRONG",
    italic: inheritedAttributes.italic || element.tagName === "EM",
    underline:
      inheritedAttributes.underline ||
      (element.tagName === "SPAN" && element.style.textDecoration === "underline"),
  };
}

/** Converts browser-normalized inline CSS colors to the bounded Writer representation. @param css - CSS declaration. @param inherited - Parent value. @param allowTransparent - Whether transparency is valid. @returns Writer color. */
function normalizeCssWriterColor(
  css: string,
  inherited: string | undefined,
  allowTransparent: boolean,
): string | undefined {
  if (css.length === 0) return inherited;
  if (allowTransparent && css === "transparent") return css;
  const rgb = /^rgb\(\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*\)$/u.exec(css);
  if (rgb === null) return inherited;
  return `#${rgb
    .slice(1)
    .map(
      /** Serializes one RGB channel. @param channel - Decimal channel. @returns Two hexadecimal digits. */ (
        channel,
      ) => Number(channel).toString(16).padStart(2, "0"),
    )
    .join("")}`;
}
