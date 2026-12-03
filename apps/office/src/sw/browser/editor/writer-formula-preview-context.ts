/** @fileoverview Shares Writer formula input between visible cells and the browser measurement surface. */
import { createContext } from "react";
import type { SwInputWindowSnapshot } from "../../source/uibase/ribbar/inputwin";

/** Supplies transient formula input to table renders during the original child window's lifetime. */
export const WriterFormulaPreviewContext = createContext<SwInputWindowSnapshot | undefined>(
  undefined,
);
