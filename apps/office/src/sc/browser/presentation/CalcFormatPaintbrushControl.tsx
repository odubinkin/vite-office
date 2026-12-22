/** @fileoverview Original single- and double-click dispatch for the Calc format paintbrush. */
import { commandQuickHelp } from "../../../framework/browser/presentation/toolbar-resource";
import { formattingCommandIcons } from "../../../framework/browser/presentation/formatting-command-icons";
import { useEffect, useRef } from "react";

import {
  useBrowserCommandPresentation,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";

const Paintbrush = formattingCommandIcons[".uno:FormatPaintbrush"];

const command = ".uno:FormatPaintbrush";
const doubleClickTime = 500;

/** Dispatches the original PersistentCopy bool after the native mouse double-click interval. @param props - Active Calc command adapter. @returns Native toolbar control. */
export function CalcFormatPaintbrushControl({
  source,
}: {
  readonly source: BrowserCommandSource;
}): React.JSX.Element {
  const { resource, checked, enabled } = useBrowserCommandPresentation(
    source,
    command,
    getCalcCommandResource,
  );
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  useEffect(
    /** Stops the pending click when its Calc toolbar or command state is removed. @returns Cleanup. */ () =>
      /** Clears the original double-click window. @returns Nothing. */ () =>
        clearTimeout(timer.current),
    [source, enabled],
  );

  return (
    <button
      type="button"
      aria-label={resource.label}
      aria-pressed={checked}
      data-active={checked}
      data-office-tooltip={commandQuickHelp(resource)}
      disabled={!enabled}
      className="grid size-7 shrink-0 place-items-center rounded-md text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 data-[active=true]:bg-indigo-100 data-[active=true]:text-indigo-900"
      onClick={
        /** Starts the native wait before dispatching a one-shot brush. @returns Nothing. */ () => {
          clearTimeout(timer.current);
          timer.current = setTimeout(
            /** Uses a single application when no double-click followed. @returns Nothing. */ () => {
              source.Execute(command, { PersistentCopy: false });
            },
            doubleClickTime,
          );
        }
      }
      onDoubleClick={
        /** Cancels the single click and dispatches the persistent brush. @returns Nothing. */ () => {
          clearTimeout(timer.current);
          source.Execute(command, { PersistentCopy: true });
        }
      }
    >
      <Paintbrush aria-hidden size={16} />
    </button>
  );
}
