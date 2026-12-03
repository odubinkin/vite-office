/** @fileoverview Makes the page context of a repeated Writer story available to its field portions. */
import { createContext } from "react";
import type { SwPageFrame, SwRootFrame } from "../../source/core/layout/newfrm";
import type { SwDoc } from "../../source/core/doc/doc";

/** Immutable text portion for one native field marker and its active display. */
export interface WriterFieldPortion {
  readonly nodeIndex: number;
  readonly offset: number;
  readonly expansion: string;
  readonly named: boolean;
}

/** Context for ordinary fields whose display depends on the physical story occurrence. */
export const WriterPageFieldContext = createContext<
  | Readonly<{
      document: SwDoc;
      page: SwPageFrame;
      root: SwRootFrame;
    }>
  | undefined
>(undefined);
