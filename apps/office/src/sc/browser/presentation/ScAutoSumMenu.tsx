/** @fileoverview Formula-bar AutoSum dropdown from autosum.ui and ScInputWindow::MenuHdl. */
import { ToolboxDropdownArrow } from "../../../vcl/browser/ToolboxDropdownArrow";
import { useToolbarMenu } from "../../../framework/browser/presentation/use-toolbar-menu";
import { useToolbarHold } from "../../../framework/browser/presentation/use-toolbar-hold";
import { useRef } from "react";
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
  const primary = useToolbarHold(
    disabled,
    /** Opens the split menu after holding Sum. @returns Nothing. */ () => {
      if (arrow.current && !arrow.current.disabled) open(arrow.current, true);
    },
    onSelect,
  );
  return (
    <>
      <button
        type="button"
        aria-label={label}
        data-office-tooltip={help}
        disabled={disabled}
        className={officeToolbarButtonClassName + " rounded-r-none"}
        {...primary}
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
