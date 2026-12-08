/** @fileoverview Connects the selected Writer crop fly to its mounted graphic. */
import { createContext } from "react";
import type { SwFlyCropDrag } from "../../source/core/draw/dflyobj";

/** Crop projection for the currently selected native image. */
export const WriterGraphicCropContext = createContext<
  | {
      readonly name: string;
      readonly sizeProtected: boolean;
      readonly apply: (drag: SwFlyCropDrag) => boolean;
    }
  | undefined
>(undefined);
