/** @fileoverview Browser presentation of showsheetdialog.ui and tabcolordialog.ui. */
import { useLayoutEffect, useRef, useState } from "react";
import { handleDialogControls } from "../../../vcl/browser/dialog-controls";
import { ScGroupDlg } from "./ScGroupDlg";
import { DialogHeader } from "../../../framework/browser/presentation/DialogHeader";
import {
  getPaletteColors,
  getPaletteName,
  setPaletteName,
} from "../../../svx/browser/tbxctrls/palette-manager";
import { movePopupFocus } from "../../../svx/browser/tbxctrls/use-toolbox-popup";
import palettes from "../../../svx/browser/tbxctrls/color-palettes.json" with { type: "json" };
import type { CalcSheetTabDialog } from "../workflows/calc-sheet-workflows";

/** Immutable dialog inputs and response callbacks. */
interface ScSheetTabDialogProps {
  readonly model: CalcSheetTabDialog;
  readonly onCancel: () => void;
  readonly onSubmit: (value: number[] | string) => void;
}

/** Presents the active tab or outline request from the shared sheet workflow. @param props - Dialog and result handlers. @returns Modal. */
export function ScSheetTabDialog(props: ScSheetTabDialogProps): React.JSX.Element {
  const { model, onCancel, onSubmit } = props;
  if (model.kind === "group" || model.kind === "ungroup")
    return (
      <ScGroupDlg ungroup={model.kind === "ungroup"} onCancel={onCancel} onSubmit={onSubmit} />
    );
  return <ScSheetChooser model={model} onCancel={onCancel} onSubmit={onSubmit} />;
}

/** Presents the source multi-select list or palette and its original response buttons. @param props - Dialog data and response callbacks. @returns Modal. */
function ScSheetChooser({
  model,
  onCancel,
  onSubmit,
}: Omit<ScSheetTabDialogProps, "model"> & {
  readonly model: Exclude<CalcSheetTabDialog, { readonly kind: "group" | "ungroup" }>;
}): React.JSX.Element {
  const [palette, setPalette] = useState<keyof typeof palettes>(
    /** Uses the shared profile when the requested palette is available here. @returns Installed palette. */
    () => {
      const name = getPaletteName();
      return Object.hasOwn(palettes, name) ? (name as keyof typeof palettes) : "Standard";
    },
  );
  const [color, setColor] = useState("auto");
  const title =
    model.kind === "color" ? "Tab Color" : model.kind === "show" ? "Show Sheet" : "Select Sheets";
  const list = useRef<HTMLSelectElement>(null),
    defaultButton = useRef<HTMLButtonElement>(null);
  const [cursor, setCursor] = useState(0);
  useLayoutEffect(
    /** Moves focus into the active dialog. @returns Nothing. */
    () => (list.current ?? defaultButton.current)?.focus(),
    [],
  );

  /** Returns selected list rows in document order. @returns Row indices. */
  function selectedRows(): number[] {
    return Array.from(
      list.current?.selectedOptions ?? [],
      /** Converts an option's row value. @param option - Selected row. @returns Index. */
      (option) => Number(option.value),
    );
  }

  return (
    <div
      role="dialog"
      aria-label={title}
      aria-modal="true"
      data-office-modal="true"
      className="fixed inset-0 z-[60] grid place-items-center bg-slate-950/50 p-4 max-sm:p-2 backdrop-blur-[2px]"
      onKeyDown={
        /** Cancels from any dialog widget. @param event - Browser key event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <form
        onKeyDownCapture={handleDialogControls}
        data-office-modal-panel="true"
        className="office-dialog-form office-dialog-panel w-full max-w-md!"
        onSubmit={
          /** Accepts the current widget selection. @param event - Native form submit. @returns Nothing. */
          (event) => {
            event.preventDefault();
            onSubmit(model.kind === "color" ? color : selectedRows());
          }
        }
      >
        <DialogHeader title={title} onClose={onCancel} />
        <div
          className={
            model.kind === "color"
              ? "office-dialog-content"
              : "office-dialog-content grid-rows-[minmax(4rem,1fr)]"
          }
        >
          {model.kind === "color" ? (
            <>
              <label className="flex items-center gap-3 text-sm font-semibold text-slate-700">
                Palette:
                <select
                  className="min-w-0 flex-1 rounded-md border border-slate-300 p-2 font-normal"
                  value={palette}
                  onChange={
                    /** Resets the active swatch when the palette reloads. @param event - Selected palette. @returns Nothing. */
                    (event) => {
                      const name = event.target.value as keyof typeof palettes;
                      setPaletteName(name);
                      setPalette(name);
                      setCursor(0);
                      setColor("auto");
                    }
                  }
                >
                  {Object.keys(palettes).map(
                    /** Renders one available palette. @param name - Palette name. @returns Option. */
                    (name) => (
                      <option key={name}>{name}</option>
                    ),
                  )}
                </select>
              </label>
              <button
                type="button"
                ref={defaultButton}
                aria-pressed={color === "auto"}
                className="office-dialog-secondary aria-pressed:border-indigo-600! aria-pressed:bg-indigo-50!"
                onClick={
                  /** Chooses the native automatic tab color. @returns Nothing. */ () =>
                    setColor("auto")
                }
              >
                Default
              </button>
              <div
                key={palette}
                role="radiogroup"
                aria-label="Tab colors"
                className="relative grid max-h-56 grid-cols-12 gap-1 overflow-y-auto p-1"
                onKeyDown={
                  /** Moves the icon cursor independently of the committed tab color. @param event - Palette key. @returns Nothing. */
                  (event) => {
                    if (event.altKey || event.nativeEvent.isComposing) return;
                    if (event.key === "Enter" || event.key === " ") {
                      event.preventDefault();
                      event.stopPropagation();
                      if (!event.repeat) onSubmit(color);
                      return;
                    }
                    movePopupFocus(event, 12, "IconView");
                    if (event.defaultPrevented && !event.ctrlKey && !event.metaKey) {
                      const target =
                        event.currentTarget.querySelector<HTMLButtonElement>(
                          'button[tabindex="0"]',
                        );
                      if (target) setColor(target.value);
                    }
                  }
                }
              >
                {getPaletteColors(palette).map(
                  /** Presents one swatch in the shared icon grid. @param swatch - RGB color. @param index - Grid position. @returns Swatch. */
                  ({ rgb: swatch, name }, index) => (
                    <button
                      key={swatch}
                      type="button"
                      role="radio"
                      aria-checked={color === swatch}
                      title={name}
                      aria-label={name}
                      aria-description={swatch}
                      value={swatch}
                      tabIndex={cursor === index ? 0 : -1}
                      className="aspect-square min-w-0 rounded border border-slate-300 aria-checked:ring-2 aria-checked:ring-indigo-600 focus-visible:outline-offset-2"
                      style={{ backgroundColor: swatch }}
                      onFocus={
                        /** Tracks focus-only movement. @returns Nothing. */ () => setCursor(index)
                      }
                      onClick={
                        /** Selects without accepting the dialog. @returns Nothing. */ () => {
                          setCursor(index);
                          setColor(swatch);
                        }
                      }
                      onDoubleClick={
                        /** Accepts an activated swatch. @returns Nothing. */ () => onSubmit(swatch)
                      }
                    />
                  ),
                )}
              </div>
            </>
          ) : (
            <label className="grid grid-rows-[auto_minmax(0,1fr)] gap-1 text-sm font-semibold text-slate-700">
              {model.kind === "show" ? "Hidden Sheets" : "Selected sheets"}
              <select
                ref={list}
                aria-keyshortcuts={model.kind === "select" ? "Alt+S" : undefined}
                multiple
                size={10}
                className="min-h-0 w-full max-h-full rounded-md border border-slate-300 p-1 font-normal"
                defaultValue={model.selected.map(String)}
                onDoubleClick={
                  /** Activates the current list selection. @returns Nothing. */ () =>
                    onSubmit(selectedRows())
                }
                onKeyDown={
                  /** Applies SvImpLBox group shortcuts and activates selected rows with Enter. @param event - Widget key. @returns Nothing. */
                  (event) => {
                    if (event.nativeEvent.isComposing || event.altKey) return;
                    if (event.ctrlKey || event.metaKey) {
                      const clear = event.key === ",";
                      if (
                        !clear &&
                        event.key.toLowerCase() !== "a" &&
                        event.code !== "NumpadDivide"
                      )
                        return;
                      event.preventDefault();
                      event.stopPropagation();
                      for (const option of event.currentTarget.options) option.selected = !clear;
                      return;
                    }
                    if (event.key !== "Enter") return;
                    event.preventDefault();
                    onSubmit(selectedRows());
                  }
                }
              >
                {model.names.map(
                  /** Preserves document order. @param name - Sheet name. @param index - Sheet list row. @returns Option. */
                  (name, index) => (
                    <option key={name} value={index}>
                      {name}
                    </option>
                  ),
                )}
              </select>
            </label>
          )}
        </div>
        <div className="office-dialog-actions">
          {model.kind !== "color" && (
            <button type="button" className="office-dialog-secondary mr-auto" disabled>
              Help
            </button>
          )}
          <button type="button" className="office-dialog-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      </form>
    </div>
  );
}
