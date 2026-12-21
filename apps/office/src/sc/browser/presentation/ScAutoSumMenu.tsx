/** @fileoverview Formula-bar AutoSum dropdown from autosum.ui and ScInputWindow::MenuHdl. */
import { ChevronDown } from "lucide-react";
import { useState } from "react";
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
  disabled,
  onSelect,
}: {
  commandSource: BrowserCommandSource;
  disabled: boolean;
  onSelect: (code: OpCode) => void;
}): React.JSX.Element {
  const [position, setPosition] = useState<{ x: number; y: number }>();
  return (
    <>
      <button
        aria-label="Select AutoSum function"
        aria-haspopup="menu"
        aria-expanded={position !== undefined}
        className={officeToolbarButtonClassName}
        disabled={disabled}
        type="button"
        onClick={
          /** Opens the popup below the combined Sum control and remembers the trigger focus. @param event - Dropdown activation. @returns Nothing. */ (
            event,
          ) => {
            const trigger = event.currentTarget;
            const rect = (trigger.parentElement ?? trigger).getBoundingClientRect();
            if (event.detail !== 0 || !trigger.parentElement?.contains(document.activeElement))
              trigger.focus();
            setPosition({ x: rect.left, y: rect.bottom });
          }
        }
      >
        <ChevronDown size={12} aria-hidden />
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
          onClose={
            /** Dismisses the AutoSum menu. @returns Nothing. */ () => setPosition(undefined)
          }
        />
      )}
    </>
  );
}
