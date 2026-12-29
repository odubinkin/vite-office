/** @fileoverview Native Writer view navigation through physical viewport and model targets. */
import type { SwDoc } from "../../core/doc/doc";
import type { SwPageFrame } from "../../core/layout/newfrm";

/** The visible physical range of the Writer view in layout order. */
export interface SwVisiblePageNumbers {
  readonly first: number;
  readonly last: number;
}

/** Browser view binding for the native physical viewport operation. */
export interface SwNavigationViewport {
  readonly GetVisiblePageNumbers: () => SwVisiblePageNumbers | undefined;
  readonly GoToPage: (number: number) => void;
  /** Physical occurrence of a model node with multiple mounted frames. */
  readonly GetCursorPage?: (nodeIndex: number) => number | undefined;
  readonly IsCursorVisible?: () => boolean | undefined;
}

/** Identifies the next physical page, wrapping at the native document edge. @param visible - Current visible range. @param count - Physical page count. @param forward - Direction of navigation. @returns The page to display. */
export function GetNavigationPage(
  visible: SwVisiblePageNumbers,
  count: number,
  forward: boolean,
): number {
  if (forward) return visible.last < count ? visible.last + 1 : 1;
  return visible.first > 1 ? visible.first - 1 : count;
}

/** Formats the native status-line page counter from visible physical and printed page identities. @param document - Current Writer document. @param pages - Formatted page frames. @param visible - Visible physical interval. @param count - Physical page count. @returns Status text and tooltip. */
export function FormatPageStatus(
  document: SwDoc,
  pages: readonly SwPageFrame[],
  visible: SwVisiblePageNumbers,
  count: number,
): readonly [label: string, tooltip: string] {
  const { first, last } = visible;
  const firstVirtual = pages[first - 1]?.number ?? first;
  const lastVirtual = pages[last - 1]?.number ?? last;

  /** Formats a page with the numbering type of its own descriptor. @param index - Physical page. @param number - Physical or printed number. @returns Number formatted with the page style. */
  function custom(index: number, number: number): string {
    const frame = pages[index - 1];
    return (
      (frame && document.FindPageDesc(frame.descriptor.name)?.GetNumType().GetNumStr(number)) ??
      String(number)
    );
  }

  const firstCustom = custom(first, first);
  const lastCustom = custom(last, last);
  const customFormat = firstCustom !== String(first) || lastCustom !== String(last);
  const conjunction = last - first === 1 ? " and " : " - ";
  const plural = first !== last;
  const pageLabel = plural ? "Pages" : "Page";

  /** Formats one or both ends of the visible interval. @param leading - First value. @param trailing - Last value. @returns Original range text. */
  function span(leading: number | string, trailing: number | string): string {
    return plural ? `${leading}${conjunction}${trailing}` : String(leading);
  }

  const physical = `${pageLabel} ${span(first, last)}${customFormat ? ` (${span(firstCustom, lastCustom)})` : ""} of ${count}`;
  if (first === firstVirtual)
    return [
      physical,
      "Page number in document. Click to open Go to Page dialog or right-click for bookmark list.",
    ];
  const printed = `${pageLabel} ${span(firstVirtual, lastVirtual)}${customFormat ? ` (${span(custom(first, firstVirtual), custom(last, lastVirtual))})` : ""}`;
  return [
    `${physical} [${printed}]`,
    "Page number in document (Page number on printed document). Click to open Go to Page dialog.",
  ];
}
