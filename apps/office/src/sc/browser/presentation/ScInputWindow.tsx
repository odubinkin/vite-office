/** @fileoverview Controlled browser composition of ScPosWnd and the ScInputWindow formula/OK-cancel input line. Draft and address transitions belong to the input/view controllers. */
import type { ScInputTip } from "../../source/ui/app/inputhdl.formula";
import { ScInputTips } from "./ScInputTips";
import type { ScInputTyping } from "../../source/ui/app/inputhdl";
import { GetInputTyping, readSelection } from "./cell-input-selection";
import { useLayoutEffect, useRef, type SyntheticEvent, type FocusEvent } from "react";
import { browserColor } from "../../../vcl/browser/color";
import type { ScCellTextRun } from "../editor/cell-text-runs";
import type { KeyboardEvent } from "react";
import type { OpCode } from "../../../formula/inc/opcode";
import {
  useBrowserCommandState,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import { calcFunctionDialogCommand } from "../workflows/calc-formula-workflow";
import { ScAutoSumMenu } from "./ScAutoSumMenu";
import {
  openFormulaDropdown,
  FormulaFunctions,
  FormulaCancel,
  FormulaAccept,
} from "../../../framework/browser/presentation/formula-bar-controls";
import { glyph } from "../../../framework/browser/presentation/colibre-icon";
import type { CommandIcon } from "../../../framework/browser/presentation/CommandToolbar";
import sumImage from "../../../icon-themes/colibre_svg/cmd/sc_autosum.svg";
import equalImage from "../../../icon-themes/colibre_svg/sc/res/sc26049.svg";
import type { CalcInputWindow } from "../controller/calc-input-window";
import { FORMULA_BAR_MIN_LINES } from "../../source/ui/view/viewdata.formula-bar";
import { FORMULA_BAR_LINE_HEIGHT, ScInputBarResize } from "./ScInputBarResize";
import {
  officeToolbarButtonClassName,
  officeTextInputClassName,
} from "../../../framework/browser/presentation/office-control-styles";
/** Native input-window action identities, independent of their browser event representation. */
export type CalcInputAction = "sum" | "equals" | "cancel" | "accept";
/** Controller-owned input and command state. */
export interface ScInputWindowProps {
  readonly commandSource?: BrowserCommandSource;
  readonly inputWindow?: CalcInputWindow;
  readonly lines?: number;
  readonly positionBox: React.ReactNode;
  readonly inputText: string;
  readonly rangeFinderRuns?: readonly ScCellTextRun[];
  readonly inputTips?: readonly ScInputTip[] | undefined;
  readonly editing: boolean;
  readonly enabledActions: ReadonlySet<CalcInputAction>;
  readonly onInput: (
    value: string,
    selection: readonly [number, number],
    typed?: ScInputTyping,
  ) => void;
  readonly onInputCommand?: (event: SyntheticEvent<HTMLTextAreaElement>) => void;
  readonly onInputSelection?: (start: number, end: number, text: string) => void;
  readonly onInputFocus: (event: FocusEvent<HTMLTextAreaElement>) => void;
  readonly onInputKeyDown: (event: KeyboardEvent<HTMLTextAreaElement>) => void;
  readonly onAction: (action: CalcInputAction, code?: OpCode) => void;
}
const AutoSum = glyph(sumImage);
const FormulaEqual = glyph(equalImage);

/** Renders source input-window controls, replacing sum/equals with cancel/accept in native editing mode. @param props - Controlled input-line bindings. @returns Calc formula bar. */
export function ScInputWindow(props: ScInputWindowProps): React.JSX.Element | null {
  const { inputWindow, lines = FORMULA_BAR_MIN_LINES } = props;
  const input = useRef<HTMLTextAreaElement>(null);
  const active = inputWindow?.IsInputActive();
  useLayoutEffect(
    /** Display inactive cell text from its beginning after editing. @returns Nothing. */ () => {
      if (!active && input.current) {
        input.current.scrollTop = 0;
        input.current.scrollLeft = 0;
      }
    },
    [active],
  );
  const previousLines = useRef(lines);
  useLayoutEffect(
    /** Restores the top edit view after resizing without changing the native selection. @returns Nothing. */ () => {
      if (previousLines.current !== lines && inputWindow?.IsInputActive())
        input.current?.focus({ preventScroll: true });
      previousLines.current = lines;
    },
    [inputWindow, lines],
  );
  const rangeOverlay = useRef<HTMLDivElement>(null);
  if (inputWindow && !inputWindow.IsVisible()) return null;
  const expanded = lines > FORMULA_BAR_MIN_LINES;
  // ScTextWnd sets the active EditEngine paper width to the output area even at one line.
  const wrap = expanded || active;
  const overflowY = lines > 2 ? "scroll" : "hidden";
  const colored = Boolean(props.rangeFinderRuns?.length);
  const inputHeight = 32 + (lines - FORMULA_BAR_MIN_LINES) * FORMULA_BAR_LINE_HEIGHT;
  const controls: readonly (readonly [CalcInputAction, string, string, CommandIcon])[] =
    props.editing
      ? [
          ["cancel", "Cancel input", "Cancel", FormulaCancel],
          ["accept", "Accept input", "Accept", FormulaAccept],
        ]
      : [
          ["sum", "Sum", "Select Function", AutoSum],
          ["equals", "Formula", "Formula", FormulaEqual],
        ];
  return (
    <div
      role="group"
      aria-label="Formula bar"
      className="relative flex min-h-9 shrink-0 items-start gap-1 border-b border-slate-200 bg-slate-50 px-2 pt-0.5 pb-1 text-sm text-slate-700"
    >
      {props.positionBox}
      {props.commandSource?.QueryCommand(calcFunctionDialogCommand) && (
        <ScFunctionWizardButton source={props.commandSource} />
      )}
      {controls.map(
        /** Renders one source-mode action. @param control - Action identity, accessible label and glyph. @returns Button. */ ([
          action,
          label,
          help,
          Icon,
        ]) => (
          <div
            key={action}
            className="flex items-center"
            onKeyDown={action === "sum" ? openFormulaDropdown : undefined}
          >
            {action === "sum" && props.commandSource ? (
              <ScAutoSumMenu
                {...{ label, help, Icon }}
                commandSource={props.commandSource}
                disabled={!props.enabledActions.has(action)}
                onSelect={
                  /** Sends the selection through the input-window AutoSum handler. @param code - Native aggregate. @returns Nothing. */ (
                    code,
                  ) => props.onAction("sum", code)
                }
              />
            ) : (
              <button
                type="button"
                aria-label={label}
                data-office-tooltip={help}
                disabled={!props.enabledActions.has(action)}
                onMouseDown={
                  /** Keeps the current edit selection until the command decides focus. @param event - Platform pointer. @returns Nothing. */ (
                    event,
                  ) => event.preventDefault()
                }
                onClick={
                  /** Routes the controller-owned action. @returns Nothing. */ () =>
                    props.onAction(action)
                }
                className={officeToolbarButtonClassName}
              >
                <Icon />
              </button>
            )}
          </div>
        ),
      )}
      <div className="relative min-w-0 flex-1">
        <textarea
          ref={input}
          aria-label="Input line"
          data-office-retain-editor-focus=""
          value={props.inputText}
          rows={lines}
          wrap={wrap ? "soft" : "off"}
          style={{
            height: inputHeight,
            overflowX: "hidden",
            overflowY,
            ...(colored ? { color: "transparent", caretColor: "#334155" } : {}),
          }}
          onScroll={
            /** Keeps paint-only reference colors aligned with the actual textarea. @param event - Original input scroll. @returns Nothing. */
            (event) => {
              if (!rangeOverlay.current) return;
              rangeOverlay.current.scrollTop = event.currentTarget.scrollTop;
              rangeOverlay.current.scrollLeft = event.currentTarget.scrollLeft;
            }
          }
          onFocus={props.onInputFocus}
          onChange={
            /** Forwards formula or scalar input. @param event - DOM input. @returns Nothing. */ (
              event,
            ) =>
              props.onInput(
                event.target.value,
                [event.target.selectionStart as number, event.target.selectionEnd as number],
                ...GetInputTyping(event.nativeEvent as InputEvent),
              )
          }
          onCompositionStart={props.onInputCommand}
          onPaste={props.onInputCommand}
          onSelect={
            /** Projects actual UTF16 edit selection to the input owner. @param event - Editor selection. @returns Nothing. */
            (event) => {
              const editor = event.currentTarget;
              const selection = readSelection(editor, true);
              if (selection) props.onInputSelection?.(...selection, editor.value);
            }
          }
          onKeyDown={props.onInputKeyDown}
          className={`${officeTextInputClassName} block w-full resize-none py-[5px] leading-5`}
        />
        {colored && (
          <div
            ref={rangeOverlay}
            aria-hidden="true"
            className={`pointer-events-none absolute inset-0 overflow-hidden border border-transparent px-2 py-[5px] text-sm leading-5 text-slate-700 ${wrap ? "whitespace-pre-wrap break-words" : "whitespace-pre"}`}
            style={{ height: inputHeight, overflowY, scrollbarColor: "transparent transparent" }}
          >
            <RangeFinderInputPaint value={props.inputText} runs={props.rangeFinderRuns ?? []} />
          </div>
        )}
        {props.inputTips?.length ? (
          <ScInputTips tips={props.inputTips} style={{ insetInlineStart: 0, top: 0 }} />
        ) : null}
      </div>
      {inputWindow && (
        <>
          <button
            type="button"
            aria-label={expanded ? "Collapse formula bar" : "Expand formula bar"}
            title={expanded ? "Collapse Formula Bar" : "Expand Formula Bar"}
            aria-expanded={expanded}
            className={officeToolbarButtonClassName}
            onMouseDown={
              /** Keeps the current selection while changing the viewport. @param event - Pointer. @returns Nothing. */
              (event) => event.preventDefault()
            }
            onClick={
              /** Toggles the native input line height. @returns Nothing. */
              () => inputWindow.ToggleLines()
            }
          >
            {/* inputbar.ui pan-up/down-symbolic map to VCL SPIN_UP/DOWN. */}
            <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
              <path fill="currentColor" d={expanded ? "M8 4L0 12H16Z" : "M8 12L0 4H16Z"} />
            </svg>
          </button>
          <ScInputBarResize {...{ lines, inputWindow }} />
        </>
      )}
    </div>
  );
}

/** Projects the original Function Wizard button beside the position box. @param props - Native frame command source. @returns Bound function button. */
function ScFunctionWizardButton({
  source,
}: {
  readonly source: BrowserCommandSource;
}): React.JSX.Element {
  const command = calcFunctionDialogCommand;
  const state = useBrowserCommandState(source, command);
  return (
    <button
      type="button"
      aria-label="Function Wizard"
      data-office-tooltip="Function Wizard"
      className={officeToolbarButtonClassName}
      disabled={!state.enabled}
      onMouseDown={
        /** Keeps the formula edit selection until the native command opens. @param event - Native pointer. @returns Nothing. */
        (event) => event.preventDefault()
      }
      onClick={
        /** Dispatches the source formula wizard command. @returns Nothing. */
        () => {
          source.Execute(command);
        }
      }
    >
      <FormulaFunctions />
    </button>
  );
}

/** Paints the original colored text with the controlled textarea as the editable owner. @param props - Shared draft and source spans. @returns Colored display only. */
function RangeFinderInputPaint({
  value,
  runs,
}: {
  readonly value: string;
  readonly runs: readonly ScCellTextRun[];
}) {
  const parts: React.ReactNode[] = [];
  let offset = 0;
  for (const run of runs) {
    if (run.start > offset) parts.push(value.slice(offset, run.start));
    parts.push(
      <span
        key={run.start}
        data-calc-range-token=""
        style={{ color: run.color ? browserColor(run.color) : undefined }}
      >
        {value.slice(run.start, run.end)}
      </span>,
    );
    offset = run.end;
  }
  parts.push(value.slice(offset), "\n");
  return parts;
}
