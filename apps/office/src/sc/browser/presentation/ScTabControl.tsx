/** @fileoverview Browser ScTabControl presenter over actual document sheet names and view-owned active/selected sheets. */
import { useRef, type CSSProperties, type KeyboardEvent, type MouseEvent } from "react";
import { ChevronLeft, ChevronRight, ChevronsLeft, ChevronsRight, Lock, Plus } from "lucide-react";
import { officeToolbarButtonClassName } from "../../../framework/browser/presentation/office-control-styles";
import type { ScViewData } from "../../source/ui/inc/viewdata";
import { OUString } from "../../../sal/inc/rtl/ustring";
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { browserColor } from "../../../vcl/browser/color";
import { COL_AUTO } from "../../../tools/inc/color";
/** Sheet-tab controller bindings; the presenter never inserts or changes a sheet itself. */
export interface ScTabControlProps {
  readonly viewData: ScViewData;
  readonly canInsert: boolean;
  readonly onContextPopup: (
    tab: number | undefined,
    position: Readonly<{ x: number; y: number }>,
    owner: HTMLButtonElement,
  ) => void;
  readonly onSelect: (tab: number, event: MouseEvent<HTMLButtonElement>) => void;
  readonly onInsert: () => void;
  readonly onKeyDown: (event: KeyboardEvent<HTMLDivElement>) => void;
  readonly onRename?: (tab: number) => void;
  readonly onScroll?: (direction: "first" | "previous" | "next" | "last") => void;
}
/** Renders the native tab strip, navigation and insert-sheet control. @param props - Canonical sheet/view owner and action bindings. @returns Sheet tab bar. */
export function ScTabControl(props: ScTabControlProps): React.JSX.Element {
  const strip = useRef<HTMLDivElement>(null);
  const rtl = props.viewData.GetDocument().IsLayoutRTL(props.viewData.GetTabNumber());
  const directionScale = rtl ? -1 : 1;
  /** Scrolls the tab bar independently of the workbook cursor. @param direction - Native left or right scroll control. @returns Nothing. */
  function scroll(direction: "first" | "previous" | "next" | "last"): void {
    props.onScroll?.(direction);
    const list = strip.current;
    if (!list) return;
    list.scrollLeft =
      direction === "first"
        ? 0
        : direction === "last"
          ? directionScale * list.scrollWidth
          : list.scrollLeft + directionScale * (direction === "next" ? 120 : -120);
  }
  const document = props.viewData.GetDocument(),
    name = new OUString();
  const tabs: {
    tab: number;
    name: string;
    current: boolean;
    selected: boolean;
    protected: boolean;
    appearance: string;
    style: CSSProperties | undefined;
  }[] = [];
  for (let tab = 0; tab < document.GetTableCount(); ++tab)
    if (document.IsVisible(tab)) {
      document.GetName(tab, name);
      const color = document.GetTabBgColor(tab);
      const custom = !color.equals(COL_AUTO);
      const current = props.viewData.GetTabNumber() === tab;
      const selected = props.viewData.GetMarkData().GetTableSelect(tab);
      const appearance = current
        ? "border-indigo-700 bg-indigo-50 font-semibold text-indigo-800"
        : selected
          ? "border-indigo-400 bg-indigo-50 text-indigo-800"
          : custom
            ? "border-slate-300 bg-[var(--sc-tab-color)] text-[color:var(--sc-tab-text-color)]"
            : "border-slate-300 bg-white hover:border-indigo-400 hover:text-indigo-800";
      const line =
        custom && (selected || current)
          ? " [box-shadow:inset_0_-3px_var(--sc-tab-color)] forced-colors:[box-shadow:none]"
          : "";
      tabs.push({
        tab,
        name: text(name),
        current,
        selected,
        protected: document.IsTabProtected(tab),
        appearance: appearance + line,
        style: custom
          ? ({
              "--sc-tab-color": browserColor(color),
              "--sc-tab-text-color": color.GetLuminance() <= 128 ? "white" : "black",
            } as CSSProperties)
          : undefined,
      });
    }
  name.dispose();
  return (
    <div
      role="group"
      dir={rtl ? "rtl" : "ltr"}
      aria-label="Sheet controls"
      onContextMenu={
        /** Native page-id zero keeps selection when the pointer is over the strip rather than a tab. @param event - Background context request. @returns Nothing. */ (
          event,
        ) => {
          if (event.defaultPrevented) return;
          event.preventDefault();
          const owner = event.currentTarget.querySelector<HTMLButtonElement>(
            '[aria-current="page"]',
          ) as HTMLButtonElement;
          props.onContextPopup(undefined, { x: event.clientX, y: event.clientY }, owner);
        }
      }
      className="flex min-h-10 shrink-0 items-stretch gap-1 border-t border-slate-200 bg-slate-50 px-3 py-1 text-sm text-slate-700"
    >
      {(
        [
          ["first", "First sheet", ChevronsLeft],
          ["previous", "Previous sheet", ChevronLeft],
          ["next", "Next sheet", ChevronRight],
          ["last", "Last sheet", ChevronsRight],
        ] as const
      ).map(
        /** Renders the tab-strip scrolling commands. @param control - Direction,label,icon. @returns Control. */ ([
          direction,
          label,
          Icon,
        ]) => (
          <button
            key={direction}
            type="button"
            aria-label={label}
            onClick={
              /** Scrolls tab visibility through the tab-strip owner. @returns Nothing. */ () =>
                scroll(direction)
            }
            className={officeToolbarButtonClassName}
          >
            <Icon aria-hidden="true" size={16} className={rtl ? "-scale-x-100" : undefined} />
          </button>
        ),
      )}
      <button
        type="button"
        aria-label="Insert Sheet"
        disabled={!props.canInsert}
        onClick={props.onInsert}
        className={officeToolbarButtonClassName}
      >
        <Plus aria-hidden="true" size={16} />
      </button>
      <div
        ref={strip}
        role="tablist"
        onKeyDown={props.onKeyDown}
        aria-label="Sheets"
        aria-multiselectable="true"
        className="flex min-w-0 flex-1 overflow-x-auto"
      >
        {tabs.map(
          /** Renders one native sheet identity, preserving separate active and selected markers. @param entry - Actual sheet name/index. @returns Sheet tab. */ ({
            tab,
            name: label,
            current,
            selected,
            protected: locked,
            appearance,
            style,
          }) => (
            <button
              key={tab}
              type="button"
              role="tab"
              aria-selected={selected}
              aria-description={locked ? "Protected sheet" : undefined}
              aria-current={current ? "page" : undefined}
              tabIndex={current ? 0 : -1}
              style={style}
              onContextMenu={
                /** Suppresses browser chrome and forwards the original sheet pointer target. @param event - Actual context event. @returns Nothing. */ (
                  event,
                ) => {
                  event.preventDefault();
                  props.onContextPopup(
                    tab,
                    { x: event.clientX, y: event.clientY },
                    event.currentTarget,
                  );
                }
              }
              onKeyDown={
                /** Forwards native keyboard popup requests from the actual focused tab. @param event - Keyboard event. @returns Nothing. */ (
                  event,
                ) => {
                  if (
                    event.nativeEvent.isComposing ||
                    event.ctrlKey ||
                    event.metaKey ||
                    event.altKey
                  )
                    return;
                  if (
                    (event.key === "ContextMenu" && !event.shiftKey) ||
                    (event.key === "F10" && event.shiftKey)
                  ) {
                    event.preventDefault();
                    event.stopPropagation();
                    const rect = event.currentTarget.getBoundingClientRect();
                    props.onContextPopup(
                      tab,
                      { x: rect.left, y: rect.bottom },
                      event.currentTarget,
                    );
                  }
                }
              }
              onClick={
                /** Forwards sheet selection with source modifier intent intact. @param event - Platform click. @returns Nothing. */ (
                  event,
                ) => props.onSelect(tab, event)
              }
              onDoubleClick={
                /** Opens the rename dialog for an ordinary left double-click. @param event - Tab double-click. @returns Nothing. */ (
                  event,
                ) => {
                  if (
                    !event.altKey &&
                    !event.ctrlKey &&
                    !event.metaKey &&
                    !event.shiftKey &&
                    event.button === 0
                  )
                    props.onRename?.(tab);
                }
              }
              className={`shrink-0 rounded-md border px-4 ${appearance}`}
            >
              {locked && (
                <Lock className="mr-1 inline align-text-bottom" size={12} aria-hidden="true" />
              )}
              {label}
            </button>
          ),
        )}
      </div>
    </div>
  );
}
