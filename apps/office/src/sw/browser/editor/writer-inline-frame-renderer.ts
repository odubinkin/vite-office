/** @fileoverview Supplies the physical page and native inline-frame paint to its text portions. */
import { createContext, createElement, type ReactNode } from "react";
import type { BoundTextFrame } from "../../source/core/layout/flycnt";

/** Physical occurrence and paint function of the current inline layout device. */
interface WriterInlineFramePaint {
  readonly physicalPageNumber?: number;
  readonly render: (
    fly: BoundTextFrame,
    marker: string,
    width: number | undefined,
    readOnly: boolean,
  ) => ReactNode;
}

/** Shares the current physical occurrence with all inline objects in the page's stories. */
export const WriterInlineFrameRenderer = createContext<WriterInlineFramePaint | undefined>(
  undefined,
);

/** Connects inline object presentation and its physical page to descendant text portions. @param props - Inline frame renderer, optional page, and descendant text layout. @returns Page-owned inline context. */
export function WriterInlineFrameDevice({
  children,
  ...value
}: WriterInlineFramePaint & { readonly children: ReactNode }): React.ReactElement {
  return createElement(WriterInlineFrameRenderer.Provider, { value }, children);
}
