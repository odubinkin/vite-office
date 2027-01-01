/** @fileoverview Shared browser palette for suite color commands. */
import { ToolboxColorImage } from "../../../vcl/browser/ToolboxColorImage";
import { formattingCommandIcons as icons } from "../../../framework/browser/presentation/formatting-command-icons";
import { type ReactNode, useState } from "react";
import { addRecentColor, getRecentColors, getPaletteName, setPaletteName } from "./palette-manager";
import { Color } from "../../../tools/inc/color";
import { ToolboxDropdownArrow } from "../../../vcl/browser/ToolboxDropdownArrow";
import { movePopupFocus, useToolboxPopup, usePaletteButtons } from "./use-toolbox-popup";
import PALETTES from "./color-palettes.json" with { type: "json" };
/** Native StyleSettings default consumed by PaletteManager::mnMaxRecentColors; browser style preference editing remains unported. */
const DEFAULT_RECENT_COLOR_COUNT = 12;

/** Renders a split apply button with a Writer-style swatch palette. @param props - Color state and callback. @returns Color control. */
export function ColorControl({
  label,
  property,
  value,
  fallback,
  disabled,
  onColor,
  shareRecentColors = false,
  hideAutomatic = false,
  applyColor,
  onApply,
  icon,
}: Readonly<{
  icon?: ReactNode;
  label: string;
  property: "color" | "highlight";
  value: string;
  fallback: string;
  disabled: boolean;
  onColor: (property: "color" | "highlight", value: string) => void;
  shareRecentColors?: boolean;
  hideAutomatic?: boolean;
  applyColor?: string;
  onApply?: () => void;
}>): React.JSX.Element {
  const {
    ref: paletteRef,
    open,
    toggle,
    close,
    openOnArrow,
  } = useToolboxPopup("[data-initial-color=true]");
  const [localRecent, setRecent] = useState<readonly string[]>([]);
  const profile = open && shareRecentColors ? getRecentColors() : [];
  const recent = profile.length ? profile.map((entry) => entry.rgb) : localRecent;
  // Another button may have changed the profile since this control last opened.
  const [{ name: localPalette }, setPalette] = useState<{ name: keyof typeof PALETTES }>({
    name: "Standard",
  });
  const preferred = shareRecentColors && open ? getPaletteName(localPalette) : localPalette;
  const palette = Object.hasOwn(PALETTES, preferred)
    ? (preferred as keyof typeof PALETTES)
    : "Standard";
  const currentColor = value === "auto" || value === "transparent" ? fallback : value;
  const selectedIndex = PALETTES[palette].findIndex(
    /** Matches the applied RGB independently of its spelling. @param color - Palette entry. @returns Whether selected. */
    (color) => color.toLowerCase() === value.toLowerCase(),
  );
  const Marker = property === "color" ? icons[".uno:Color"] : icons[".uno:CharBackColor"];
  const apply =
    /** Applies a palette choice without reordering an existing recent swatch. @param next - Selected value. @param fromRecent - Whether the recent row was used. @returns Nothing. */ (
      next: string,
      fromRecent = false,
    ): void => {
      onColor(property, next);
      if (next.startsWith("#") && !(shareRecentColors && fromRecent)) {
        if (shareRecentColors) addRecentColor(new Color(Number.parseInt(next.slice(1), 16)));
        const recentColor = next.toLowerCase();
        setRecent(
          /** Keeps the most recent distinct colors. @param previous - Previous colors. @returns Updated colors. */
          (previous) =>
            [
              recentColor,
              ...previous.filter(
                /** Checks whether a color differs. @param color - Existing color. @returns Whether it differs. */
                (color) => color !== recentColor,
              ),
            ].slice(0, DEFAULT_RECENT_COLOR_COUNT),
        );
      }
      close(true);
    };
  const buttons = usePaletteButtons(
    disabled,
    toggle,
    /** Applies the current color. @returns Nothing. */ () =>
      onApply === undefined ? apply(currentColor) : onApply(),
  );
  return (
    <div className="flex items-center" aria-label={label}>
      <button
        aria-label={label}
        onKeyDown={openOnArrow}
        className="flex size-7 flex-col items-center justify-center rounded-l border border-slate-300 bg-white text-sm font-bold"
        data-office-tooltip={label}
        disabled={disabled}
        {...buttons.main}
        type="button"
      >
        <ToolboxColorImage color={applyColor ?? currentColor}>
          {icon ?? <Marker />}
        </ToolboxColorImage>
      </button>
      <details className="relative" ref={paletteRef}>
        <summary
          data-office-split-arrow="true"
          onKeyDown={openOnArrow}
          aria-label={`${label} palette`}
          aria-disabled={disabled}
          data-office-tooltip={`${label} palette`}
          tabIndex={disabled ? -1 : 0}
          {...buttons.arrow}
          className="flex h-7 w-5 [[role=toolbar]_&]:w-[11px] cursor-pointer list-none items-center justify-center rounded-r border border-l-0 border-slate-300 bg-white text-xs"
        >
          <ToolboxDropdownArrow />
        </summary>
        {open && (
          <div
            ref={
              /** Keep a sidebar palette above the workspace header when it opens upward. @param panel - Mounted palette. @returns Nothing. */
              (panel) => {
                if (
                  !panel?.showPopover ||
                  !panel.closest("aside,[role=complementary]") ||
                  panel.matches(":popover-open")
                )
                  return;
                panel.popover = "manual";
                panel.showPopover();
              }
            }
            data-office-palette="true"
            className="absolute inset-auto m-0 left-0 top-full z-40 max-h-[min(24rem,70dvh)] w-[22rem] overflow-auto rounded border border-slate-300 bg-white p-2 shadow-lg"
          >
            <p className="mb-2 text-xs font-semibold">{label}</p>
            {!hideAutomatic && (
              <button
                data-initial-color={selectedIndex < 0}
                className="mb-2 w-full rounded border px-2 py-1 text-left text-xs"
                disabled={disabled}
                onClick={
                  /** Applies the default color. @returns Nothing. */ () =>
                    apply(property === "color" ? "auto" : "transparent")
                }
                type="button"
              >
                {property === "color" ? "Automatic" : "None"}
              </button>
            )}
            <select
              aria-label={`${label} palette collection`}
              className="mb-2 w-full border border-slate-300 bg-white px-1 py-1 text-xs"
              onChange={
                /** Changes the color collection. @param event - Selection event. @returns Nothing. */ (
                  event,
                ) => {
                  const name = event.target.value as keyof typeof PALETTES;
                  if (shareRecentColors) setPaletteName(name);
                  setPalette({ name });
                }
              }
              value={palette}
            >
              {Object.keys(PALETTES).map(
                /** Renders a palette name. @param name - Palette name. @returns Option. */ (
                  name,
                ) => (
                  <option key={name}>{name}</option>
                ),
              )}
            </select>
            <div
              key={palette}
              className="grid grid-cols-12 gap-1"
              onKeyDown={
                /** Moves across the twelve columns in colorwindow.ui. @param event - Grid key. @returns Nothing. */ (
                  event,
                ) => movePopupFocus(event, 12, "IconView")
              }
            >
              {PALETTES[palette].map(
                /** Handles Writer formatting state. @param swatch - Input value. @param index - Palette position. @returns Callback result. */ (
                  swatch,
                  index,
                ) => (
                  <button
                    aria-label={`${label} ${swatch}`}
                    className="aspect-square w-full rounded border border-slate-400"
                    disabled={disabled}
                    data-initial-color={
                      (hideAutomatic ? Math.max(0, selectedIndex) : selectedIndex) === index
                    }
                    tabIndex={index === Math.max(0, selectedIndex) ? 0 : -1}
                    key={`${swatch}-${index}`}
                    onClick={
                      /** Handles Writer formatting state.  @returns Callback result. */ () =>
                        apply(swatch)
                    }
                    style={{ backgroundColor: swatch }}
                    type="button"
                  />
                ),
              )}
            </div>
            {recent.length > 0 ? (
              <>
                <p className="my-2 border-b border-slate-200 pb-1 text-xs">Recent</p>
                <div
                  className="grid grid-cols-12 gap-1"
                  onKeyDown={
                    /** Moves across the twelve columns in colorwindow.ui. @param event - Grid key. @returns Nothing. */ (
                      event,
                    ) => movePopupFocus(event, 12, "IconView")
                  }
                >
                  {recent.map(
                    /** Renders a recent color. @param color - Color value. @returns Color button. */ (
                      color,
                    ) => (
                      <button
                        aria-label={`${label} recent ${color}`}
                        className="aspect-square w-full rounded border border-slate-400"
                        tabIndex={color === recent[0] ? 0 : -1}
                        key={color}
                        onClick={
                          /** Reapplies a recent color. @returns Nothing. */ () =>
                            apply(color, true)
                        }
                        style={{ backgroundColor: color }}
                        type="button"
                      />
                    ),
                  )}
                </div>
              </>
            ) : null}
            <label className="mt-2 flex items-center justify-between text-xs">
              Custom Color…
              <input
                aria-label={`${label} custom color`}
                disabled={disabled}
                onChange={
                  /** Handles Writer formatting state. @param event - Input value. @returns Callback result. */ (
                    event,
                  ) => apply(event.target.value)
                }
                type="color"
                value={currentColor}
              />
            </label>
          </div>
        )}
      </details>
    </div>
  );
}
