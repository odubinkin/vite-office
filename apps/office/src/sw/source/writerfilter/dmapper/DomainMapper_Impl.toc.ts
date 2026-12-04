/** @fileoverview Native Word TOC command conversion and cached index section attachment. */
import { toInt32 } from "../../../../o3tl/inc/string_view";
import { SwPaM, SwPosition } from "../../core/crsr/pam";
import type { SwSectionNode } from "../../core/docnode/ndsect";
import { SectionType, SwSectionData } from "../../core/docnode/section";
import {
  FormTokenType,
  MAXLEVEL,
  SwFormToken,
  SwTOXElement,
  TOX_STYLE_DELIMITER,
} from "../../core/tox/tox";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import { SwXTextRange } from "../../core/unocore/unoobj2";
import { SwXDocumentIndex } from "../../core/unocore/unoidx";
import type { SwXText } from "../../core/unocore/unotext";
import type { StyleSheetTable } from "./StyleSheetTable";

const wordOutlineMax = 9;
const sourceFlags: readonly [string, SwTOXElement][] = [
  ["f", SwTOXElement.Mark],
  ["o", SwTOXElement.OutlineLevel],
  ["u", SwTOXElement.OutlineLevel | SwTOXElement.ParagraphOutlineLevel],
  ["w", SwTOXElement.TableInToc],
  ["x", SwTOXElement.Newline],
  ["z", SwTOXElement.TableLeader],
];

/** Finds the next Word switch outside a quoted argument. @param command - Field instruction. @param start - Scan offset. @returns Offset of the switch character, or the command length. */
function nextCode(command: string, start: number): number {
  let inQuotes = false;
  for (let offset = start; offset < command.length; offset++) {
    if (command[offset] === '"') inQuotes = !inQuotes;
    else if (command[offset] === "\\") {
      offset++;
      if (!inQuotes) return offset;
    }
  }
  return command.length;
}

/** Converts Word's contents command to the native index descriptor. @param input - Field instruction. @param text - Destination text. @param styles - Imported Word styles. @returns Native document index for a contents field. */
export function HandleToc(
  input: string,
  text: SwXText,
  styles: StyleSheetTable,
): SwXDocumentIndex | undefined {
  if (!/^\s*TOC(?:\s|\\|$)/iu.test(input)) return undefined;
  const switches = new Map<string, string>();
  for (let offset = nextCode(input, 0); offset < input.length;) {
    const key = input.charAt(offset);
    const next = nextCode(input, offset + 1);
    if (!switches.has(key))
      switches.set(
        key,
        input
          .slice(offset + 1, next < input.length ? next - 1 : next)
          .trim()
          .replaceAll('"', ""),
      );
    offset = next;
  }
  if (switches.has("a") || switches.has("c")) return undefined;
  const index = new SwXDocumentIndex(text.GetDoc());
  const tox = index.GetTOXBase();
  tox.title = "";
  tox.createType = SwTOXElement.None;
  for (const [key, flag] of sourceFlags) {
    if (switches.has(key)) tox.createType |= flag;
  }
  const outline = switches.get("o");
  if (outline !== undefined) {
    const separator = outline.indexOf("-");
    const max = !outline
      ? wordOutlineMax
      : separator === -1
        ? 0
        : toInt32(outline.slice(separator + 1));
    tox.level = Math.min(MAXLEVEL, Math.max(1, max));
  }
  const bookmarkName = switches.get("b")?.trim();
  if (bookmarkName) {
    tox.bookmarkName = bookmarkName;
    tox.createType |= SwTOXElement.Bookmark;
  }
  const template = switches.get("t");
  if (template) {
    const values = template
      .split(template.includes(",") ? "," : ";")
      .filter(
        /** Keeps the original nonempty name and level tokens. @param part - Field argument token. @returns Whether the token is present. */ (
          part,
        ) => part !== "",
      );
    for (let i = 0; i < values.length; i += 2) {
      const name = values[i]?.trim();
      const level = toInt32(values[i + 1] ?? "") || 1;
      if (!name || level < 1 || level >= MAXLEVEL) continue;
      const mapped = styles.ConvertStyleNameExt(name);
      const previous = tox.GetStyleNames(level - 1);
      tox.SetStyleNames(previous ? previous + TOX_STYLE_DELIMITER + mapped : mapped, level - 1);
    }
    tox.createType |= SwTOXElement.Template;
  }
  if (!(tox.createType & (SwTOXElement.OutlineLevel | SwTOXElement.Mark)) && !template)
    tox.createType |= SwTOXElement.OutlineLevel;
  const noPage = switches.get("n");
  const noPageRange =
    noPage === ""
      ? [1, wordOutlineMax]
      : noPage
          ?.split("-")
          .map(
            /** Reads an original page omission level. @param value - Decimal value. @returns Original level. */ (
              value,
            ) => toInt32(value),
          );
  const [first, last] = noPageRange ?? [];
  const hasPageRange =
    first !== undefined &&
    last !== undefined &&
    first > 0 &&
    last >= first &&
    last <= wordOutlineMax;
  const chapterSeparator = switches.get("d");
  for (let level = 1; level < tox.form.GetFormMax(); ++level) {
    const tokens: SwFormToken[] = [];
    if (switches.has("h")) tokens.push(new SwFormToken(FormTokenType.LinkStart));
    for (const token of tox.form.GetPattern(level)) {
      if (
        switches.has("h") &&
        (token.eTokenType === FormTokenType.LinkStart || token.eTokenType === FormTokenType.LinkEnd)
      )
        continue;
      if (token.eTokenType === FormTokenType.PageNums) {
        if (chapterSeparator) {
          tokens.push(new SwFormToken(FormTokenType.ChapterInfo));
          const separator = new SwFormToken(FormTokenType.Text);
          separator.sText = chapterSeparator;
          tokens.push(separator);
        }
        if (hasPageRange && first <= level && level <= last) {
          if (tokens.at(-1)?.eTokenType === FormTokenType.TabStop) tokens.pop();
          continue;
        }
      }
      tokens.push(token);
    }
    if (switches.has("h")) tokens.push(new SwFormToken(FormTokenType.LinkEnd));
    tox.form.SetPattern(level, tokens);
  }
  return index;
}

/** A contents field whose displayed paragraphs are still being imported. */
export interface TocField {
  readonly index: SwXDocumentIndex;
  readonly firstResult: SwTextNode;
  readonly firstTitle: SwTextNode | undefined;
}

/** The native contents selection ready for attachment when its paragraph ends. */
export interface TocResult extends TocField {
  readonly last: SwTextNode;
}

/** Attaches the actual cached paragraphs, retaining their positions, formatting and review entries. @param body - Original text owner. @param field - Completed contents selection. @returns Nothing. */
export function AttachToc(body: SwXText, field: TocResult): void {
  const nodes = body.GetTextNodes();
  const titleStart = field.firstTitle ? nodes.indexOf(field.firstTitle) : -1;
  const resultStart = nodes.indexOf(field.firstResult);
  const titleNodes =
    titleStart >= 0 && titleStart < resultStart ? nodes.slice(titleStart, resultStart) : [];
  const title = titleNodes
    .map(
      /** Reads the original authored heading, including multiple paragraphs. @param node - Cached title paragraph. @returns Visible text. */ (
        node,
      ) => node.GetText(),
    )
    .join("\n");
  const first = title ? (titleNodes[0] ?? field.firstResult) : field.firstResult;
  if (first.StartOfSectionNode() !== field.last.StartOfSectionNode()) return;
  const start = new SwPosition(first, 0);
  const end = new SwPosition(field.last, field.last.Len());
  const selection = new SwPaM(end, start);
  const range = new SwXTextRange(selection, body);
  try {
    field.index.GetTOXBase().title = title;
    const section: SwSectionNode = field.index.attach(range);
    const lastTitle = titleNodes.at(-1);
    if (title && lastTitle) {
      body
        .GetDoc()
        .GetNodes()
        .InsertTextSection(
          first,
          new SwSectionData(
            SectionType.ToxHeader,
            section.GetSection().GetSectionData().name + "_Head",
          ),
          undefined,
          lastTitle,
        );
    }
  } finally {
    range.dispose();
    selection.Dispose();
    end.Dispose();
    start.Dispose();
  }
}
