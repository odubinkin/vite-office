/** @fileoverview Browser worksheet grid layout and native input bindings. */
import type { KeyboardEvent, MouseEvent, PointerEvent, SyntheticEvent, UIEvent } from "react";
import type { ScAddress, ScRange } from "../../inc/address";
import type { ScInputMode } from "../../inc/global";
import type { ScInputTyping } from "../../source/ui/app/inputhdl";
import type { ScInputTip } from "../../source/ui/app/inputhdl.formula";
import type { ScOutlineControl } from "../../source/ui/docshell/olinefun";
import type { ScPageBreakData } from "../../source/ui/docshell/pagedata";
import type { ScSplitPos, ScViewData } from "../../source/ui/inc/viewdata";
import type { ScNoteEditor } from "../../source/ui/view/viewfun6";
import type { CalcCellPresentation } from "../editor/cell-input";
import type { ScCellTextRun } from "../editor/cell-text-runs";
import type { CalcGridViewport } from "./calc-grid-axis";
import type { CalcGridHyperlinkProps } from "./calc-grid-hyperlink";
import type { ScCellCornerMarksProps } from "./ScCellCornerMarks";
import type { ScWorksheetVisualAids } from "./ScGridVisualAids";
import type { ScHeaderSizing } from "./ScHeaderResizeHandle";
import type { ScBlockDragBindings } from "./use-sc-block-drag";
import type { ScAutoFillBindings } from "./ScAutoFillOverlay";
import type { ScRangeFinderBindings } from "./use-sc-range-finder";
import type { ScPageBreakDragBindings } from "./use-sc-page-break-drag";

/** Controller contracts corresponding to native grid painting and input routing. */
export interface ScGridWindowProps extends CalcGridHyperlinkProps {
  readonly autoFilter?: ScCellCornerMarksProps["workflow"];
  readonly showNoteAuthor?: boolean;
  readonly highlightHeaders?: boolean;
  readonly noteEditor?: ScNoteEditor;
  readonly sortHighlight?: ScRange | undefined;
  readonly referenceRange?: ScRange | null;
  readonly copySource?: Iterable<ScRange> | undefined;
  readonly visualAids?: ScWorksheetVisualAids;
  readonly onPointerEnd?: (cancelled: boolean) => void;
  readonly paintbrush?: boolean;
  readonly onActivatePane?: (part: ScSplitPos) => void;
  readonly onReveal?: (
    position: ScAddress,
    kind: "cell" | "column" | "row",
    pane?: ScSplitPos,
  ) => void;
  readonly onDrag?: (position: ScAddress, kind?: "cell" | "column" | "row") => void;
  readonly headerSizing?: ScHeaderSizing;
  readonly idPrefix: string;
  readonly viewData: ScViewData;
  readonly pageBreakData?: ScPageBreakData | undefined;
  readonly blockDrag?: ScBlockDragBindings | undefined;
  readonly autoFill?: ScAutoFillBindings | undefined;
  readonly rangeFinder?: ScRangeFinderBindings | undefined;
  readonly pageBreakDrag?: ScPageBreakDragBindings | undefined;
  readonly onOutline?: (control: ScOutlineControl) => void;
  readonly viewport: CalcGridViewport;
  readonly inputMode: ScInputMode;
  readonly inputText: string;
  readonly inputSelection?: readonly [number, number];
  readonly inputRuns?: readonly ScCellTextRun[] | undefined;
  readonly inputTips?: readonly ScInputTip[] | undefined;
  readonly getCell: (position: ScAddress) => CalcCellPresentation;
  readonly onSelect: (position: ScAddress, event: PointerEvent<HTMLDivElement>) => void;
  readonly onHeader: (
    kind: "all" | "column" | "row",
    index: number,
    event: MouseEvent<HTMLButtonElement>,
  ) => void;
  readonly onEdit: (position: ScAddress, point: readonly [number, number]) => void;
  readonly onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
  readonly onScroll: (event: UIEvent<HTMLDivElement>) => void;
  readonly onInput: (
    value: string,
    selection: readonly [number, number],
    typed?: ScInputTyping,
  ) => void;
  readonly onInputPointerDown?: () => void;
  readonly onInputCommand?: (event: SyntheticEvent<HTMLElement>) => void;
  readonly onInputSelection?: (start: number, end: number, text: string) => void;
  readonly onInputKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}
