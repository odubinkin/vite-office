/** @fileoverview Shared SVX browser toolbox border popup and line-style list over actual native item dispatch,using the Writer popup lifecycle and caller-supplied common toolbar styling. */
import { useMemo, useRef, useState, type ReactNode } from "react";
import { ToolboxDropdownArrow } from "../../../vcl/browser/ToolboxDropdownArrow";
import { movePopupFocus, useToolboxPopup, usePaletteButtons } from "./use-toolbox-popup";
import {
  DispatchBorderItem,
  SvxFrameToolBoxControl,
  type BorderDispatch,
} from "../../source/tbxctrls/tbcontrl";
import { SvxLineItem } from "../../../editeng/inc/lineitem";
import {
  SvxBorderLine,
  SvxBorderLineStyle as LineStyle,
} from "../../../editeng/source/items/borderline";
import { lineStyleImage, lineStyleNames } from "../../../svtools/browser/control/line-style";
const frameImages = import.meta.glob<string>("../../../icon-themes/colibre_svg/svx/res/fr0*.svg", {
  eager: true,
  import: "default",
  query: "?url",
});
/** Native Calc InitImageList labels and order from tbcontrl.cxx/strings.hrc. */
const calcBorderPresets = [
  [1, "No Borders"],
  [8, "Outer Border"],
  [12, "Outer Border and All Inner Lines"],
  [15, "Criss-Cross Border"],
  [2, "Left Border"],
  [3, "Right Border"],
  [5, "Top Border"],
  [6, "Bottom Border"],
  [14, "Diagonal Down Border"],
  [13, "Diagonal Up Border"],
  [7, "Top and Bottom Borders"],
  [4, "Left and Right Borders"],
] as const;
/** Renders the Colibre frame at palette or command size. @param props - Native resource number and pixel size. @returns Frame glyph. */
function BorderPresetIcon({ id, size }: { id: number; size: number }): React.JSX.Element {
  const href = frameImages[`../../../icon-themes/colibre_svg/svx/res/fr0${id}.svg`];
  return (
    <svg aria-hidden="true" width={size} height={size}>
      <image href={href} width={size} height={size} />
    </svg>
  );
}
/** Actual Calc frame toolbox controller,split apply and four-column twelve-preset popup. @param props - Real dispatch and shared styling/icon ports. @returns Toolbox. */
export function BorderSelect({
  dispatch,
  enabled,
  label,
  className,
  icon,
}: {
  readonly dispatch: BorderDispatch;
  readonly enabled: boolean;
  readonly label: string;
  readonly className: string;
  readonly icon: ReactNode;
}): React.JSX.Element {
  const { ref: popup, open, toggle, close, openOnArrow } = useToolboxPopup("button[tabindex='0']");
  const main = useRef<HTMLButtonElement>(null),
    control = useMemo(
      /** Owns original last-used preset state for this actual toolbox lifecycle. @returns Native controller. */ () =>
        new SvxFrameToolBoxControl(dispatch),
      [dispatch],
    );
  // Native m_aLastImage is an actual browser glyph owned by this controller's toolbar view.
  const [lastImage, setLastImage] = useState<{
    readonly owner: SvxFrameToolBoxControl;
    readonly image: ReactNode;
  }>();
  const buttons = usePaletteButtons(
    !enabled,
    toggle,
    /** Reapplies the retained preset or opens an uninitialized controller. @returns Nothing. */ () =>
      control.execute(toggle),
  );
  return (
    <div className="flex shrink-0 items-center">
      <button
        ref={main}
        onKeyDown={openOnArrow}
        type="button"
        aria-label={label}
        data-office-tooltip={label}
        disabled={!enabled}
        className={className}
        {...buttons.main}
      >
        {lastImage?.owner === control ? lastImage.image : icon}
      </button>
      <details ref={popup} className="relative">
        <summary
          data-office-split-arrow="true"
          onKeyDown={openOnArrow}
          aria-label={`${label} presets`}
          aria-disabled={!enabled}
          data-office-tooltip={`${label} presets`}
          tabIndex={enabled ? 0 : -1}
          className="grid h-7 w-[11px] cursor-pointer place-items-center rounded-r border border-l-0 border-slate-300 bg-white text-xs text-slate-700"
          {...buttons.arrow}
        >
          <ToolboxDropdownArrow />
        </summary>
        {open && (
          <div
            role="group"
            aria-label={`${label} presets`}
            className="absolute left-0 top-full z-40 grid w-44 grid-cols-4 gap-1 rounded border border-slate-300 bg-white p-2 shadow-lg"
            onKeyDown={
              /** Uses source four-column ValueSet navigation and Escape focus return. @param event - Platform key. @returns Nothing. */ (
                event,
              ) => {
                if (event.key === "Escape") {
                  close(true, main.current);
                } else movePopupFocus(event, 4);
              }
            }
          >
            {calcBorderPresets.map(
              /** Paints one native Calc preset. @param entry - Native resource and label. @param index - Original index. @returns Actual preset button. */ (
                [id, name],
                index,
              ) => (
                <button
                  key={name}
                  tabIndex={index === 0 ? 0 : -1}
                  type="button"
                  aria-label={name}
                  data-office-tooltip={name}
                  disabled={!enabled}
                  className={className}
                  onClick={
                    /** Dispatches original modifier-sensitive preset and records it in the source controller. @param event - Platform selection. @returns Nothing. */ (
                      event,
                    ) => {
                      control.SetLastUsedBorderItem(index + 1, true);
                      setLastImage({
                        owner: control,
                        image: <BorderPresetIcon id={id} size={16} />,
                      });
                      DispatchBorderItem(
                        dispatch,
                        index + 1,
                        true,
                        event.shiftKey && !event.ctrlKey && !event.altKey && !event.metaKey
                          ? 0x1000
                          : 0,
                      );
                      close(true, main.current);
                    }
                  }
                >
                  <BorderPresetIcon id={id} size={24} />
                </button>
              ),
            )}
          </div>
        )}
      </details>
    </div>
  );
}
/** Original SvxLineWindow style order including the null-line entry. */
const styles = [
  undefined,
  LineStyle.SOLID,
  LineStyle.DOTTED,
  LineStyle.DASHED,
  LineStyle.DOUBLE,
  LineStyle.THINTHICK_SMALLGAP,
  LineStyle.THINTHICK_MEDIUMGAP,
  LineStyle.THINTHICK_LARGEGAP,
  LineStyle.THICKTHIN_SMALLGAP,
  LineStyle.THICKTHIN_MEDIUMGAP,
  LineStyle.THICKTHIN_LARGEGAP,
  LineStyle.EMBOSSED,
  LineStyle.ENGRAVED,
  LineStyle.OUTSET,
  LineStyle.INSET,
] as const;
/** Native line-style popup uses original Thin width and a genuine null-line None item. @param props - Actual source binding and common icon/style ports. @returns Line-style popup. */
export function BorderLineStyleSelect({
  enabled,
  label,
  value,
  onSelect,
  className,
  icon,
}: {
  readonly enabled: boolean;
  readonly label: string;
  readonly value: unknown;
  readonly onSelect: (item: SvxLineItem) => void;
  readonly className: string;
  readonly icon: ReactNode;
}): React.JSX.Element {
  const { ref: popup, open, toggle, close, openOnArrow } = useToolboxPopup("button[tabindex='0']");
  const current = value instanceof SvxLineItem ? value.GetLine()?.GetBorderLineStyle() : undefined;
  // A document can contain a style offered only by Format Cells. Enter the first
  // row in that case without claiming that the existing border is absent.
  const cursor = Math.max(
    0,
    styles.findIndex(
      /** Finds a represented style. @param style - Native entry. @returns Whether current. */ (
        style,
      ) => style === current,
    ),
  );
  const buttons = usePaletteButtons(!enabled, toggle, toggle);
  return (
    <div className="flex shrink-0 items-center">
      <button
        type="button"
        aria-label={label}
        data-office-tooltip={label}
        className={className + " rounded-r-none"}
        disabled={!enabled}
        onKeyDown={openOnArrow}
        {...buttons.main}
      >
        {icon}
      </button>
      <details ref={popup} className="relative">
        <summary
          data-office-split-arrow="true"
          onKeyDown={openOnArrow}
          aria-label={label + " options"}
          aria-disabled={!enabled}
          data-office-tooltip={label}
          tabIndex={enabled ? 0 : -1}
          className="grid h-7 w-[11px] cursor-pointer list-none place-items-center rounded-r border border-l-0 border-slate-300 bg-white text-slate-700"
          {...buttons.arrow}
        >
          <ToolboxDropdownArrow />
        </summary>
        {open && (
          <div
            role="group"
            aria-label={label}
            className="absolute left-0 top-full z-40 max-h-[min(24rem,70dvh)] w-48 overflow-auto rounded border border-slate-300 bg-white p-2 shadow-lg"
            onKeyDown={
              /** Uses native one-column list navigation. @param event - Platform key. @returns Nothing. */ (
                event,
              ) => movePopupFocus(event, 1)
            }
          >
            {styles.map(
              /** Projects one actual source style entry. @param style - Native style or None. @param index - Row position. @returns Style button. */ (
                style,
                index,
              ) => {
                const name = lineStyleNames[style ?? LineStyle.NONE];
                return (
                  <button
                    type="button"
                    aria-label={name}
                    aria-pressed={style === current}
                    data-office-tooltip={name}
                    tabIndex={index === cursor ? 0 : -1}
                    key={name}
                    disabled={!enabled}
                    className="mb-1 flex h-8 w-full items-center rounded border border-slate-300 px-2 text-left text-xs text-slate-700 hover:border-indigo-400 aria-pressed:bg-indigo-50 focus-visible:outline-2 focus-visible:-outline-offset-2 focus-visible:outline-indigo-600"
                    onMouseUp={
                      /** WB_FLATVALUESET accepts a drag released over the style without a prior press on that entry. @param event - Pointer release. @returns Nothing. */
                      (event) => {
                        if (event.button === 0 && !event.altKey) event.currentTarget.click();
                      }
                    }
                    onClick={
                      /** Applies the native Thin width on release or keyboard activation. @param event - Synthesized activation. @returns Nothing. */
                      (event) => {
                        if (event.detail !== 0) return;
                        const item = new SvxLineItem(10201);
                        if (style !== undefined) item.SetLine(new SvxBorderLine(null, 15, style));
                        onSelect(item);
                        close(true);
                      }
                    }
                  >
                    {style !== undefined ? (
                      <span
                        aria-hidden="true"
                        className="block h-4 w-full bg-center bg-no-repeat"
                        style={{ backgroundImage: lineStyleImage(style, 100) }}
                      />
                    ) : (
                      name
                    )}
                  </button>
                );
              },
            )}
          </div>
        )}
      </details>
    </div>
  );
}
