/** @fileoverview Editable Calc position box and its original named-range menu in the formula bar. */
import { flushSync } from "react-dom";
import { ChevronDown } from "lucide-react";
import { useId, useRef, useState } from "react";
import type { KeyboardEvent } from "react";
import {
  CommandPopupMenu,
  type PopupMenuItemPlacement,
} from "../../../framework/browser/presentation/CommandPopupMenu";
import type { BrowserCommandSource } from "../../../framework/browser/presentation/command-surface";
import {
  officeTextInputClassName,
  officeToolbarButtonClassName,
} from "../../../framework/browser/presentation/office-control-styles";
import { GetNameInputTip, ManageNamesLabel } from "../../source/ui/app/inputwin.poswnd";
import { GetAreaNames, GetTableNames } from "../../source/ui/navipi/content";
import { getCalcPopupCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import { PositionText } from "../controller/calc-name-box";
import type { CalcViewController } from "../controller/calc-view-controller";
import { resolveCalcCommandArguments } from "./calc-workbench-keys";

/** Binds the source position box to the active worksheet and the existing name manager. @param props - Active view, dispatcher and worksheet focus. @returns Editable position box. */
export function ScPosWnd({
  controller,
  commandSource,
  releaseFocus,
  reportError,
}: {
  controller: CalcViewController;
  commandSource: BrowserCommandSource;
  releaseFocus: () => void;
  reportError: (message: string) => void;
}): React.JSX.Element {
  const [position, setPosition] = useState<{ x: number; y: number }>();
  const [tip, setTip] = useState<string>();
  const control = useRef<HTMLDivElement>(null);
  const tipId = useId();
  const formulaMode = controller.inputHandler.IsFormulaMode();

  /** Opens a current range menu physically below the composite control. @returns Nothing. */
  function open(): void {
    const rect = control.current?.getBoundingClientRect();
    if (rect) setPosition({ x: rect.left, y: rect.bottom });
  }

  /** Executes the current or picked source value and releases toolbar focus. @param value - Position-box action. @returns Nothing. */
  function activate(value: string): void {
    setTip(undefined);
    if (value === ManageNamesLabel && !formulaMode) {
      controller.ChangeAddress(PositionText.call(controller));
      releaseFocus();
      commandSource.Execute(".uno:DefineName");
      return;
    }
    if (value !== controller.addressText) controller.ChangeAddress(value);
    let reported = false;
    controller.GoToAddress(
      /** The modal returns focus after dismissal. @param message - Native diagnostic. @returns Nothing. */ (
        message,
      ) => {
        reported = true;
        reportError(message);
      },
    );
    if (!reported) releaseFocus();
  }

  /** Reads the same ordered values for the closed entry and its popup. @returns Named ranges. */
  function ranges(): string[] {
    const doc = controller.shell.GetDocument();
    return GetAreaNames(doc, GetTableNames(doc));
  }

  /** Previews a VCL combo travel selection without a direct pick. @param event - Entry key. @returns Nothing. */
  function travel(event: KeyboardEvent<HTMLInputElement>): void {
    const values = [ManageNamesLabel, ...ranges()];
    const current = values.indexOf(controller.addressText);
    // VCL StyleSettings defaults to 25 visible rows, including the starting row.
    const step = event.key.startsWith("Page") ? 24 : 1;
    const delta = event.key.endsWith("Up") ? -step : step;
    const next = current < 0 ? 0 : Math.min(values.length - 1, Math.max(0, current + delta));
    const value = values[next];
    if (next === current || value === undefined) return;
    flushSync(
      /** Paints the preview before selecting the replacement text. @returns Nothing. */ () => {
        controller.ChangeAddress(value);
        setTip(GetNameInputTip(controller.viewData, value));
      },
    );
    event.currentTarget.select();
  }

  /** Applies the original editing and dismissal interactions. @param event - Name input key. @returns Nothing. */
  function keyDown(event: KeyboardEvent<HTMLInputElement>): void {
    if (event.nativeEvent.isComposing) return;
    if (event.key === "Enter") {
      event.preventDefault();
      activate(controller.addressText);
    } else if (event.key === "Escape") {
      event.preventDefault();
      if (tip) setTip(undefined);
      else {
        if (!formulaMode) controller.ChangeAddress(PositionText.call(controller));
        releaseFocus();
      }
    } else if (event.key === "ArrowDown" && event.altKey && !formulaMode) {
      event.preventDefault();
      event.currentTarget.select();
      open();
    } else if (
      !formulaMode &&
      !event.altKey &&
      ["ArrowUp", "ArrowDown", "PageUp", "PageDown"].includes(event.key) &&
      !(event.ctrlKey && event.key.startsWith("Page"))
    ) {
      event.preventDefault();
      travel(event);
    }
  }

  /** Creates the menu item for an original directly picked combo-box value. @param value - Source display value. @returns Popup choice. */
  function item(value: string): PopupMenuItemPlacement {
    return {
      kind: "local",
      id: value,
      label: value,
      semantics: "action",
      activate: /** Dispatches the directly chosen value. @returns Nothing. */ () =>
        activate(value),
    };
  }

  return (
    <div
      className="relative flex shrink-0 items-center"
      ref={control}
      onKeyDownCapture={
        /** Closes the owned combo popup before shared menu key travel. @param event - Popup key. @returns Nothing. */ (
          event,
        ) => {
          if (position && event.altKey && event.key === "ArrowUp") {
            event.preventDefault();
            event.stopPropagation();
            setPosition(undefined);
            control.current?.querySelector("input")?.focus({ preventScroll: true });
          }
        }
      }
    >
      <input
        aria-label="Name Box"
        aria-describedby={tip ? tipId : undefined}
        value={controller.addressText}
        onChange={
          /** Updates position text and shows the source quick help while the entry owns focus. @param event - Browser input. @returns Nothing. */ (
            event,
          ) => {
            const entry = event.currentTarget;
            controller.ChangeAddress(entry.value);
            if (!formulaMode && entry === entry.ownerDocument.activeElement)
              setTip(GetNameInputTip(controller.viewData, entry.value));
          }
        }
        onKeyDown={keyDown}
        onFocus={
          /** Selects the displayed position on focus after browser entry handling. @param event - Browser focus. @returns Nothing. */ (
            event,
          ) => {
            const entry = event.currentTarget;
            requestAnimationFrame(
              /** Selects only if the entry still owns native focus. @returns Nothing. */ () => {
                if (entry === entry.ownerDocument.activeElement) entry.select();
              },
            );
          }
        }
        onBlur={/** Hides invalidated position help. @returns Nothing. */ () => setTip(undefined)}
        className={`${officeTextInputClassName} w-28`}
      />
      {!formulaMode && (
        <button
          type="button"
          aria-label="Named ranges"
          aria-haspopup="menu"
          aria-expanded={position !== undefined}
          className={officeToolbarButtonClassName}
          onClick={
            /** Opens the source drop-down and retains its focus return target. @param event - Dropdown action. @returns Nothing. */ (
              event,
            ) => {
              event.currentTarget.focus();
              open();
            }
          }
        >
          <ChevronDown size={12} aria-hidden />
        </button>
      )}
      {tip && (
        <span
          id={tipId}
          role="tooltip"
          className="absolute left-0 top-full z-30 whitespace-nowrap rounded border border-slate-300 bg-white px-2 py-1 shadow"
        >
          {tip}
        </span>
      )}
      {position && !formulaMode && (
        <CommandPopupMenu
          ariaLabel="Named ranges"
          commandSource={commandSource}
          getCommandResource={getCalcPopupCommandResource}
          resolveArguments={resolveCalcCommandArguments}
          items={[item(ManageNamesLabel), { kind: "separator" }, ...ranges().map(item)]}
          position={position}
          onClose={/** Dismisses the range menu. @returns Nothing. */ () => setPosition(undefined)}
        />
      )}
    </div>
  );
}
