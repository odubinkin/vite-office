/** @fileoverview Connects the Writer Navigator movement controls to the native view slots. */
import { NextIcon, PreviousIcon } from "./writer-navigator-icons";
import { useState, type RefObject } from "react";
import { SfxUInt32Item } from "../../../svl/source/items/intitem";
import { getWriterSlotId } from "../../sdi/swriter";
import {
  IsNavigationElement,
  navigationElements,
  SwNavigationElement,
} from "../../source/uibase/ribbar/workctrl";
import type { SwView } from "../../source/uibase/uiview/view";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { queueWriterCursorReveal } from "./writer-cursor-reveal";

/** Native navigation controls and their browser view binding. */
interface WriterNavigatorNavigationProps {
  readonly view: SwView;
  readonly editingHost: RefObject<HTMLElement | null>;
  readonly label: (key: string, fallback: string) => string;
  readonly selectType: (type: SwNavigationElement) => void;
}

/** Renders the native page and element navigation groups. @param props - Active view and browser fields. @returns Navigator movement controls. */
export function WriterNavigatorNavigation({
  view,
  editingHost,
  label,
  selectType,
}: WriterNavigatorNavigationProps): React.JSX.Element {
  const tree = view.GetNavigator();
  const type = view.GetMoveType();
  const choice = navigationElements.find(
    /** Selects the current native tooltip pair. @param item - Chooser item. @returns Whether this is the chosen element. */
    ([id]) => id === type,
  );
  // Strings are uncommitted keyboard input. A numeric step is already applied
  // and stays visible until the asynchronous canvas scroll catches up.
  const [entry, setEntry] = useState<{ origin: number; value: string | number }>();
  const visiblePage = view.GetVisiblePageNumbers()?.first;
  const page = tree.GetPageState();
  const currentPage = visiblePage ?? page.current;
  // FN_STAT_PAGE and FN_NAV_ELEMENT replace stale drafts with the visible page.
  if (entry && (type !== SwNavigationElement.Page || entry.origin !== currentPage))
    setEntry(undefined);

  /** Commits a bounded spin value without taking focus from the Navigator. @param requested - Entered page or spin target. @returns Nothing. */
  function goToPage(requested: number): void {
    if (!Number.isFinite(requested)) {
      setEntry(undefined);
      return;
    }
    const target = Math.max(1, Math.min(page.count, Math.trunc(requested)));
    if (view.MoveToPhysicalPage(target)) setEntry({ origin: currentPage, value: target });
  }

  /** Executes the native movement slot and reveals the result. @param forward - True for next. @returns Nothing. */
  function move(forward: boolean): void {
    if (type === SwNavigationElement.Page) editingHost.current?.focus({ preventScroll: true });
    const result = view.Execute(
      forward ? WRITER_COMMAND_IDS.scrollToNext : WRITER_COMMAND_IDS.scrollToPrevious,
    );
    if (
      type === SwNavigationElement.Comment ||
      type === SwNavigationElement.Page ||
      (type === SwNavigationElement.RepeatSearch && view.GetPostItMgr().GetActiveField())
    )
      return;
    editingHost.current?.focus({ preventScroll: true });
    if (result.status === "executed" && result.value === true) queueWriterCursorReveal(editingHost);
  }
  const previous = label(`navigate-${type}-previous`, choice?.[2] ?? "Previous");
  const next = label(`navigate-${type}-next`, choice?.[3] ?? "Next");
  return (
    <>
      <select
        aria-label={label("navigate-by", "Navigate By")}
        value={type}
        className="rounded border border-slate-300 px-1 text-sm"
        onChange={
          /** Dispatches the native chooser item. @param event - Browser input. @returns Nothing. */
          (event) => {
            const id = Number(event.currentTarget.value);
            if (!IsNavigationElement(id)) return;
            const url = WRITER_COMMAND_IDS.navElement;
            view.Execute(url, [new SfxUInt32Item(getWriterSlotId(url), id)]);
            selectType(id);
          }
        }
      >
        {navigationElements.map(
          /** Renders an existing native navigation element. @param option - Chooser entry. @returns Select option. */
          ([id, title]) => (
            <option key={id} value={id}>
              {label(`navigate-${id}`, title)}
            </option>
          ),
        )}
      </select>
      <button
        type="button"
        aria-label={previous}
        title={previous}
        className="rounded p-1 hover:bg-slate-100"
        onClick={/** Runs the previous navigation slot. @returns Nothing. */ () => move(false)}
      >
        <PreviousIcon />
      </button>
      {type === SwNavigationElement.Page && (
        <input
          type="number"
          min={1}
          max={page.count}
          value={entry?.value ?? currentPage}
          title={label("go-to-page", "Go to page")}
          aria-label={label("go-to-page", "Go to page")}
          className="w-14 rounded border border-slate-300 px-1 text-sm"
          onChange={
            /** Native spin buttons send a plain input event. Text edits wait for activation or blur. @param event - Input change. @returns Nothing. */
            (event) => {
              if (event.nativeEvent.type === "input" && !(event.nativeEvent instanceof InputEvent))
                goToPage(event.currentTarget.valueAsNumber);
              else setEntry({ origin: currentPage, value: event.currentTarget.value });
            }
          }
          onBlur={
            /** Commit only pending edits, leaving an untouched cursor in place. @param event - Focus departure. @returns Nothing. */
            (event) => {
              if (typeof entry?.value !== "string") return;
              const requested = event.currentTarget.valueAsNumber;
              setEntry(undefined);
              if (!Number.isFinite(requested)) return;
              // Allow Tab to finish transferring focus before Writer restores its DOM selection.
              const field = event.currentTarget;
              window.setTimeout(() => {
                if (field.isConnected) goToPage(requested);
              }, 0);
            }
          }
          onKeyDown={
            /** Applies the Navigator adjustment increments without scrolling the panel. @param event - Spin key. @returns Nothing. */
            (event) => {
              if (
                event.nativeEvent.isComposing ||
                event.altKey ||
                event.metaKey ||
                event.ctrlKey ||
                event.shiftKey
              )
                return;
              const value = event.currentTarget.valueAsNumber;
              if (event.key === "Enter") {
                event.preventDefault();
                goToPage(value);
                return;
              }
              const step = { ArrowUp: 1, ArrowDown: -1, PageUp: 10, PageDown: -10 }[event.key];
              if (step === undefined) return;
              event.preventDefault();
              goToPage((Number.isFinite(value) ? value : currentPage) + step);
            }
          }
        />
      )}
      <button
        type="button"
        aria-label={next}
        title={next}
        className="rounded p-1 hover:bg-slate-100"
        onClick={/** Runs the next navigation slot. @returns Nothing. */ () => move(true)}
      >
        <NextIcon />
      </button>
    </>
  );
}
