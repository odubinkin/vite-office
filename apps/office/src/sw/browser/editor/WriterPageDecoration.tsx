/** @fileoverview Paints the native page fill, outline, and body grids. */
import { writerPageBorderStyle } from "./frame-decoration";
import { writerPageBackgroundStyle } from "./page-background";
import { WriterBaselineGrid, WriterPageTextGrid } from "./WriterTextGrid";
import type { SwPageFrame } from "../../source/core/layout/newfrm";

/** Paints the native page fill, outline and text grid underneath the physical page content. @param props - Physical page format context. @returns Noninteractive background. */
export function WriterPageDecoration({
  document,
  page,
  previous,
  baselineGridColor,
}: Readonly<{
  document: Parameters<typeof writerPageBackgroundStyle>[0];
  page: SwPageFrame;
  previous: SwPageFrame | undefined;
  baselineGridColor: string | undefined;
}>): React.JSX.Element {
  const fill = writerPageBackgroundStyle(document, page, previous);
  const border = writerPageBorderStyle(document, page, previous);
  return (
    <>
      {fill && (
        <div
          aria-hidden="true"
          data-writer-page-background
          className="absolute -z-10 pointer-events-none"
          style={fill}
        />
      )}
      {border && (
        <div
          aria-hidden="true"
          data-writer-page-border
          className="absolute -z-10 pointer-events-none"
          style={border}
        />
      )}
      <WriterPageTextGrid document={document} page={page} />
      {baselineGridColor !== undefined && (
        <WriterBaselineGrid document={document} page={page} color={baselineGridColor} />
      )}
    </>
  );
}
