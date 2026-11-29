/** @fileoverview Supplies the current page's native inline frame paint to descendant paragraph devices. */
import { createContext, type ReactNode } from "react";
import type { BoundTextFrame } from "../../source/core/layout/flycnt";

/** Renders the actual frame section at its anchor marker with the containing text width. */
export const WriterInlineFrameRenderer = createContext<
  | ((
      fly: BoundTextFrame,
      marker: string,
      width: number | undefined,
      readOnly: boolean,
    ) => ReactNode)
  | undefined
>(undefined);
