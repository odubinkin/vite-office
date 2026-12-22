/** @fileoverview Formula-bar AutoSum dropdown from autosum.ui and ScInputWindow::MenuHdl. */
import { ToolboxDropdownArrow } from "../../../vcl/browser/ToolboxDropdownArrow";
import { useToolbarMenu } from "../../../framework/browser/presentation/use-toolbar-menu";
import { useEffect, useRef } from "react";
import type { CommandIcon } from "../../../framework/browser/presentation/CommandToolbar";
import { OpCode } from "../../../formula/inc/opcode";
import { CommandPopupMenu } from "../../../framework/browser/presentation/CommandPopupMenu";
import type { BrowserCommandSource } from "../../../framework/browser/presentation/command-surface";
import { officeToolbarButtonClassName } from "../../../framework/browser/presentation/office-control-styles";
import { getCalcPopupCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { resolveCalcCommandArguments } from "./calc-workbench-keys";

const functions = [
  ["sum", "Sum", OpCode.ocSum],
  ["average", "Average", OpCode.ocAverage],
  ["min", "Min", OpCode.ocMin],
  ["max", "Max", OpCode.ocMax],
  ["count", "Count", OpCode.ocCount],
  ["counta", "CountA", OpCode.ocCount2],
  ["product", "Product", OpCode.ocProduct],
  ["stdev", "Stdev", OpCode.ocStDev],
  ["stdevp", "StdevP", OpCode.ocStDevP],
  ["var", "Var", OpCode.ocVar],
  ["varp", "VarP", OpCode.ocVarP],
] as const;

/** Anchors the native AutoSum popup to the split Sum control. @param props - Input window popup bindings. @returns Dropdown segment and its popup. */
export function ScAutoSumMenu({
  commandSource,
  label,
  help,
  Icon,
  disabled,
  onSelect,
}: {
  commandSource: BrowserCommandSource;
  label: string;
  help: string;
  Icon: CommandIcon;
  disabled: boolean;
  onSelect: (code?: OpCode) => void;
}): React.JSX.Element {
  const { position, close, triggerProps, open } = useToolbarMenu({ split: true });
  const arrow = useRef<HTMLButtonElement>(null);
  const held = useRef(false);
  const cancelHold = useRef<() => void>(undefined);
  useEffect(
    /** Releases an unfinished press when the input mode changes. @returns Timer cleanup. */ () =>
      () =>
        cancelHold.current?.(),
    [disabled],
  );
  return (
    <>
      <button
        type="button"
        aria-label={label}
        data-office-tooltip={help}
        disabled={disabled}
        className={officeToolbarButtonClassName + " rounded-r-none"}
        onMouseDown={
          /** Starts ToolBox::ImplDropdownLongClickHdl for the main part. @param event - Primary press. @returns Nothing. */ (
            event,
          ) => {
            if (event.button !== 0) return;
            event.preventDefault();
            cancelHold.current?.();
            held.current = false;
            const listeners = new AbortController();
            const timer = setTimeout(
              /** Opens the menu without executing Sum on release. @returns Nothing. */ () => {
                cancelHold.current?.();
                if (!arrow.current || arrow.current.disabled) return;
                held.current = true;
                open(arrow.current, true);
              },
              250,
            );
            /** Stops tracking even when the mouse is released outside the button. @returns Nothing. */
            function stop(): void {
              clearTimeout(timer);
              listeners.abort();
              cancelHold.current = undefined;
            }
            cancelHold.current = stop;
            for (const type of ["mouseup", "pointercancel", "blur"])
              window.addEventListener(type, stop, {
                capture: type !== "blur",
                signal: listeners.signal,
              });
          }
        }
        onClick={
          /** Executes short presses and keyboard activation. @param event - Primary action. @returns Nothing. */ (
            event,
          ) => {
            if (!held.current || event.detail === 0) onSelect();
          }
        }
      >
        <Icon />
      </button>
      <button
        ref={arrow}
        aria-label="Select AutoSum function"
        {...triggerProps}
        className={officeToolbarButtonClassName + " w-[11px] rounded-l-none border-l-0"}
        disabled={disabled}
        type="button"
      >
        <ToolboxDropdownArrow />
      </button>
      {position && !disabled && (
        <CommandPopupMenu
          ariaLabel="AutoSum"
          commandSource={commandSource}
          getCommandResource={getCalcPopupCommandResource}
          resolveArguments={resolveCalcCommandArguments}
          position={position}
          items={functions.map(
            /** Binds a source menu entry to MenuHdl's opcode. @param entry - Original id, caption and opcode. @returns Local menu action. */ ([
              id,
              label,
              code,
            ]) => ({
              kind: "local",
              id,
              label,
              semantics: "action",
              activate:
                /** Starts the original AutoSum path with this function. @returns Nothing. */ () =>
                  onSelect(code),
            }),
          )}
          onClose={close}
        />
      )}
    </>
  );
}
