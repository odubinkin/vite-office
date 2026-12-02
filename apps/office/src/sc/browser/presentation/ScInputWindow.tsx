/** @fileoverview Controlled browser composition of ScPosWnd and the ScInputWindow formula/OK-cancel input line. Draft and address transitions belong to the input/view controllers. */
import type { SyntheticEvent, FocusEvent } from "react";
import type { KeyboardEvent } from "react";
import type { OpCode } from "../../../formula/inc/opcode";
import type { BrowserCommandSource } from "../../../framework/browser/presentation/command-surface";
import { ScAutoSumMenu } from "./ScAutoSumMenu";
import { Sigma, Equal, X, Check, type LucideIcon } from "lucide-react";
import {
  officeToolbarButtonClassName,
  officeTextInputClassName,
} from "../../../framework/browser/presentation/office-control-styles";
/** Native input-window action identities, independent of their browser event representation. */
export type CalcInputAction = "sum" | "equals" | "cancel" | "accept";
/** Controller-owned input and command state. */
export interface ScInputWindowProps {
  readonly commandSource?: BrowserCommandSource;
  readonly addressText: string;
  readonly inputText: string;
  readonly preview?: string | undefined;
  readonly editing: boolean;
  readonly enabledActions: ReadonlySet<CalcInputAction>;
  readonly onAddressChange: (value: string) => void;
  readonly onAddressKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  readonly onInput: (value: string, selection: readonly [number, number]) => void;
  readonly onInputCommand?: (event: SyntheticEvent<HTMLInputElement>) => void;
  readonly onInputSelection?: (start: number, end: number, text: string) => void;
  readonly onInputFocus: (event: FocusEvent<HTMLInputElement>) => void;
  readonly onInputKeyDown: (event: KeyboardEvent<HTMLInputElement>) => void;
  readonly onAction: (action: CalcInputAction, code?: OpCode) => void;
}
/** Renders source input-window controls, replacing sum/equals with cancel/accept in native editing mode. @param props - Controlled input-line bindings. @returns Calc formula bar. */
export function ScInputWindow(props: ScInputWindowProps): React.JSX.Element {
  const controls: readonly (readonly [CalcInputAction, string, LucideIcon])[] = props.editing
    ? [
        ["cancel", "Cancel input", X],
        ["accept", "Accept input", Check],
      ]
    : [
        ["sum", "Sum", Sigma],
        ["equals", "Formula", Equal],
      ];
  return (
    <div
      role="group"
      aria-label="Formula bar"
      className="relative flex min-h-9 shrink-0 items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-0.5 text-sm text-slate-700"
    >
      <input
        aria-label="Name Box"
        value={props.addressText}
        onChange={
          /** Sends position text to its owner. @param event - DOM input. @returns Nothing. */ (
            event,
          ) => props.onAddressChange(event.target.value)
        }
        onKeyDown={props.onAddressKeyDown}
        className={`${officeTextInputClassName} w-28`}
      />
      {controls.map(
        /** Renders one source-mode action. @param control - Action identity, accessible label and glyph. @returns Button. */ ([
          action,
          label,
          Icon,
        ]) => (
          <div key={action} className="flex items-center">
            <button
              type="button"
              aria-label={label}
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
              <Icon aria-hidden="true" size={16} />
            </button>
            {action === "sum" && props.commandSource && (
              <ScAutoSumMenu
                commandSource={props.commandSource}
                disabled={!props.enabledActions.has(action)}
                onSelect={
                  /** Sends the selection through the input-window AutoSum handler. @param code - Native aggregate. @returns Nothing. */ (
                    code,
                  ) => props.onAction("sum", code)
                }
              />
            )}
          </div>
        ),
      )}
      <input
        aria-label="Input line"
        value={props.inputText}
        onFocus={props.onInputFocus}
        onChange={
          /** Forwards formula or scalar input. @param event - DOM input. @returns Nothing. */ (
            event,
          ) =>
            props.onInput(event.target.value, [
              event.target.selectionStart as number,
              event.target.selectionEnd as number,
            ])
        }
        onCompositionStart={props.onInputCommand}
        onPaste={props.onInputCommand}
        onSelect={
          /** Projects actual UTF16 edit selection to the input owner. @param event - Editor selection. @returns Nothing. */
          (event) =>
            props.onInputSelection?.(
              event.currentTarget.selectionStart as number,
              event.currentTarget.selectionEnd as number,
              event.currentTarget.value,
            )
        }
        onKeyDown={props.onInputKeyDown}
        className={`${officeTextInputClassName} flex-1`}
      />
      {props.preview && (
        <span
          role="tooltip"
          className="absolute left-48 top-full z-30 rounded border border-slate-300 bg-white px-2 py-1 shadow"
        >
          {props.preview}
        </span>
      )}
    </div>
  );
}
