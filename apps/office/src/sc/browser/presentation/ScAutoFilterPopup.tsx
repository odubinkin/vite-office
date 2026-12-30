/** @fileoverview Browser presentation of the native Calc AutoFilter checklist. */
import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from "react";
import { glyph } from "../../../framework/browser/presentation/colibre-icon";
import { officeToolbarButtonClassName } from "../../../framework/browser/presentation/office-control-styles";
import selectCurrent from "../../../icon-themes/colibre_svg/sc/res/popup_select_current.svg";
import unselectCurrent from "../../../icon-themes/colibre_svg/sc/res/popup_unselect_current.svg";
import { EDIT_UPDATEDATA_TIMEOUT } from "../../../vcl/inc/timer";
import { createPortal } from "react-dom";
import { FilterMemberMatches, type ScCheckListMember } from "../../source/ui/cctrl/checklistmenu";
import { ScAutoFilterDates } from "./ScAutoFilterDates";
import { FilterColorLabel, ScFilterColor } from "./ScFilterColor";
import type {
  CalcAutoFilterPopupRequest,
  CalcAutoFilterResult,
} from "../workflows/calc-autofilter-workflow";

/** Props for a single native filtered field. */
interface Props {
  readonly label: string;
  readonly anchor: HTMLButtonElement;
  readonly request: CalcAutoFilterPopupRequest;
  readonly onCancel: () => void;
  readonly onAccept: (result: CalcAutoFilterResult) => void;
}

const SelectCurrentIcon = glyph(selectCurrent);
const UnselectCurrentIcon = glyph(unselectCurrent);
const itemClass = "block w-full px-2 py-1 text-left hover:bg-slate-100 disabled:opacity-40";

/** Projects search, checklist and native filter actions for the clicked worksheet column. @param props - Anchored field and result callbacks. @returns AutoFilter popover. */
export function ScAutoFilterPopup({
  label,
  anchor,
  request,
  onCancel,
  onAccept,
}: Props): React.JSX.Element {
  const { entries, hasCriterion, colors, currentColor } = request;
  const initial = entries.filter(
    /** Finds the selected original values. @param member - Source list member. @returns Whether selected. */ (
      member,
    ) => member.selected && member.available,
  );
  const [chosen, setChosen] = useState<ReadonlySet<string>>(
    /** Uses original checked state. @returns Checked values. */ () =>
      new Set(
        initial.map(
          /** Reads the native member key. @param member - Checked member. @returns Member key. */ (
            member,
          ) => member.id,
        ),
      ),
  );
  const [search, setSearch] = useState<string>();
  const [locked, setLocked] = useState<ReadonlySet<string>>();
  // LockCheckedHdl rebuilds the list before clearing the marks on unlock.
  const [retained, setRetained] = useState<ReadonlySet<string>>();
  const [allOverride, setAllOverride] = useState<boolean>();
  const [current, setCurrent] = useState<ReadonlySet<string>>();
  const [submenu, setSubmenu] = useState<"colors" | "conditions">();
  const submenuList = useRef<HTMLDivElement>(null);
  /** Starts in the first enabled row, including the first available color group. @returns Nothing. */
  function focusFirstAction(): void {
    submenuList.current?.querySelector<HTMLButtonElement>("button:enabled")?.focus();
  }
  useLayoutEffect(
    /** StartPopupMode selects the first entry and transfers focus to the submenu. @returns Nothing. */ () => {
      if (submenu) focusFirstAction();
    },
    [submenu],
  );
  const panel = useRef<HTMLFormElement>(null);
  const all = useRef<HTMLInputElement>(null);
  const term = search?.toLocaleLowerCase() ?? "";
  const visible: ScCheckListMember[] = [];
  const pinned: ScCheckListMember[] = [];
  let enabledCount = 0;
  let checked = 0;
  for (const member of entries) {
    if (member.available) ++enabledCount;
    if (term && retained?.has(member.id) && member.available) {
      if (member.value.date) visible.push(member);
      else pinned.push(member);
    } else if ((!term || !retained || member.available) && FilterMemberMatches(member, term))
      visible.push(member);
    else continue;
    if (member.available && chosen.has(member.id)) ++checked;
  }
  // loadSearchedMembers appends the previous search's marked scalar values.
  for (const member of pinned) visible.push(member);
  const available = visible.filter(
    /** Excludes unavailable and locked values from user actions. @param member - Visible value. @returns Whether selectable. */ (
      member,
    ) => member.available && !locked?.has(member.id),
  );
  const every = allOverride ?? (checked > 0 && checked === enabledCount);
  // SearchEditTimeoutHdl changes the displayed tri-state. TriStateHdl still
  // uses the last explicit toggle or Check result to decide the next action.
  const previousAll = useRef(every);
  const focused = available.filter(
    /** Resolves any available members in the current row or date branch. @param member - Candidate. @returns Whether focused. */ (
      member,
    ) => current?.has(member.id),
  );
  // initMembers places the cursor on the first row, which can be a whole year.
  const firstYear = available.find(
    /** Finds the first selectable date branch. @param member - Checklist leaf. @returns Whether grouped. */
    (member) => member.value.date !== undefined,
  )?.value.date?.year;
  const currentMembers = focused.length
    ? focused
    : firstYear === undefined
      ? available.slice(0, 1)
      : available.filter(
          /** Collects the initial year. @param member - Selectable leaf. @returns Whether in the first year. */
          (member) => member.value.date?.year === firstYear,
        );

  useEffect(
    /** Sets the platform indeterminate state on the native All checkbox. @returns Nothing. */ () => {
      if (all.current)
        all.current.indeterminate = allOverride === undefined && checked > 0 && !every;
    },
    [checked, every, allOverride],
  );

  useEffect(
    /** Closes the popover when input moves to another surface. @returns Listener cleanup. */ () => {
      /** Dismisses an outside click. @param event - Document pointer event. @returns Nothing. */
      function outside(event: PointerEvent): void {
        if (
          event.target instanceof Node &&
          !panel.current?.contains(event.target) &&
          !anchor.contains(event.target)
        )
          onCancel();
      }
      const document = anchor.ownerDocument;
      document.addEventListener("pointerdown", outside, true);
      return /** Removes the outside click listener. @returns Nothing. */ () =>
        document.removeEventListener("pointerdown", outside, true);
    },
    [anchor, onCancel],
  );

  /** Implements the native search action, which selects matched values by default. @param value - Search field input. @returns Nothing. */
  function updateSearch(value: string): void {
    setSearch(value);
    setRetained(locked);
    setCurrent(undefined);
    setAllOverride(undefined);
    const selected = new Set(locked);
    const term = value.toLocaleLowerCase();
    for (const member of entries) {
      if (
        member.available &&
        (value ? FilterMemberMatches(member, term) : !locked && member.selected)
      )
        selected.add(member.id);
    }
    if (!value) previousAll.current = selected.size === enabledCount;
    setChosen(selected);
  }

  /** Checks or unchecks an original value or all members under a date branch. @param members - Selectable leaves. @param check - Desired row state. @returns Nothing. */
  function change(members: readonly ScCheckListMember[], check: boolean): void {
    const next = new Set(chosen);
    for (const member of members) {
      if (locked?.has(member.id)) continue;
      if (check) next.add(member.id);
      else next.delete(member.id);
    }
    checkMembers(next);
  }

  /** Updates the All state following a manual checklist action. @param next - New checked members. @returns Nothing. */
  function checkMembers(next: Set<string>): void {
    previousAll.current = next.size === enabledCount;
    setAllOverride(undefined);
    setChosen(next);
  }

  /** Retains the selected value or native date branch for Only and Hide actions. @param members - Focused values. @returns Nothing. */
  function focusMembers(members: readonly ScCheckListMember[]): void {
    setCurrent(
      new Set(
        members.map(
          /** Reads the original focused identity. @param member - Leaf. @returns Its stable key. */ (
            member,
          ) => member.id,
        ),
      ),
    );
  }

  /** Renders one checked scalar or date leaf. @param member - Native checklist member. @returns Checkbox. */
  function renderLeaf(member: ScCheckListMember): React.JSX.Element {
    const { empty, date, text } = member.value;
    return (
      <label key={member.id} className="flex cursor-default gap-2 has-[:disabled]:opacity-40">
        <input
          type="checkbox"
          checked={chosen.has(member.id)}
          disabled={!member.available || locked?.has(member.id)}
          onFocus={
            /** Retains the focused option. @returns Nothing. */ () => focusMembers([member])
          }
          onChange={
            /** Updates the original list member. @returns Nothing. */ () =>
              change([member], !chosen.has(member.id))
          }
        />
        {empty ? "(empty)" : date ? String(date.day).padStart(2, "0") : text}
      </label>
    );
  }

  useLayoutEffect(
    /** Tracks the actual filter size as condition groups and checklist entries change. @returns Listener cleanup. */
    () => {
      const popup = panel.current;
      const view = anchor.ownerDocument.defaultView;
      if (!popup || !view) return;
      /** Prefers the space below the header, then above, keeping the panel on screen. @returns Nothing. */
      function place(): void {
        if (!popup || !view) return;
        const rect = anchor.getBoundingClientRect();
        const margin = 16;
        const lastTop = view.innerHeight - margin - popup.offsetHeight;
        const top =
          rect.bottom > lastTop && rect.top >= margin + popup.offsetHeight
            ? rect.top - popup.offsetHeight
            : rect.bottom;
        popup.style.top = `${Math.max(margin, Math.min(top, lastTop))}px`;
        popup.style.left = `${Math.max(margin, Math.min(rect.left, view.innerWidth - margin - popup.offsetWidth))}px`;
      }
      place();
      const observer = view.ResizeObserver && new view.ResizeObserver(place);
      observer?.observe(popup);
      view.addEventListener("resize", place);
      view.addEventListener("scroll", place, true);
      return /** Releases popup geometry tracking. @returns Nothing. */ () => {
        observer?.disconnect();
        view.removeEventListener("resize", place);
        view.removeEventListener("scroll", place, true);
      };
    },
    [anchor],
  );
  return createPortal(
    <form
      ref={panel}
      role="dialog"
      aria-label={`AutoFilter ${label}`}
      className="office-dialog-panel z-[70] w-80"
      style={{ position: "fixed" }}
      onSubmit={
        /** Applies checked members. @param event - Form event. @returns Nothing. */ (event) => {
          event.preventDefault();
          if (chosen.size > 0) onAccept({ kind: "values", selected: chosen });
        }
      }
      onPointerDown={
        /** Stops grid drag and selection while clicking inside the popup. @param event - Browser pointer. @returns Nothing. */ (
          event,
        ) => event.stopPropagation()
      }
      onKeyDown={
        /** Gives the checklist keyboard focus and implements its Escape response. @param event - Keyboard event. @returns Nothing. */ (
          event,
        ) => {
          event.stopPropagation();
          if (event.key === "Escape") {
            event.preventDefault();
            onCancel();
          }
        }
      }
    >
      <div className="office-dialog-scroll space-y-2 p-2">
        <div
          className="border-b border-slate-200 pb-1"
          onKeyDown={
            /** Moves within the active action list, including both color groups. @param event - Action key. @returns Nothing. */
            (event) => {
              const menu = event.currentTarget;
              const button = event.target;
              if (!(button instanceof HTMLButtonElement) || event.nativeEvent.isComposing) return;
              const child = submenuList.current?.contains(button) === true;
              const key = event.key;
              if (child && (key === "ArrowLeft" || key === "Escape")) {
                event.preventDefault();
                event.stopPropagation();
                menu
                  .querySelector<HTMLButtonElement>(':scope > button[aria-expanded="true"]')
                  ?.focus();
                setSubmenu(undefined);
                return;
              }
              if (!child && key === "ArrowRight" && button.hasAttribute("aria-expanded")) {
                event.preventDefault();
                if (button.getAttribute("aria-expanded") === "true") focusFirstAction();
                else button.click();
                return;
              }
              if (!["ArrowDown", "ArrowUp", "Home", "End"].includes(key)) return;
              event.preventDefault();
              const items = Array.from(
                child && submenuList.current
                  ? submenuList.current.querySelectorAll<HTMLButtonElement>("button:enabled")
                  : menu.querySelectorAll<HTMLButtonElement>(":scope > button:enabled"),
              );
              const current = items.indexOf(button);
              const next =
                key === "Home"
                  ? 0
                  : key === "End"
                    ? items.length - 1
                    : current + (key === "ArrowDown" ? 1 : -1);
              if (!child && items[next] && current !== next) setSubmenu(undefined);
              items[next]?.focus();
            }
          }
        >
          <button className={itemClass} type="button" disabled>
            Sort Ascending
          </button>
          <button className={itemClass} type="button" disabled>
            Sort Descending
          </button>
          <button className={itemClass} type="button" disabled>
            Sort by Color
          </button>
          <button
            className={itemClass}
            type="button"
            disabled={!colors.length}
            aria-expanded={submenu === "colors"}
            onClick={
              /** Toggles the native color sections. @returns Nothing. */ () => {
                setSubmenu(submenu === "colors" ? undefined : "colors");
              }
            }
          >
            Filter by Color
          </button>
          {submenu === "colors" && (
            <div ref={submenuList} className="max-h-40 overflow-auto pl-4">
              {(["background-color", "text-color"] as const).map(
                /** Groups native fill and font colors independently. @param type - Criterion family. @returns Source submenu section. */ (
                  type,
                ) => (
                  <div
                    key={type}
                    role="group"
                    aria-label={type === "background-color" ? "Background color" : "Font color"}
                  >
                    {colors
                      .filter(
                        /** Selects the colors in this source section. @param color - Defined color. @returns Membership. */ (
                          color,
                        ) => color.type === type,
                      )
                      .map(
                        /** Displays a color and its checked native state. @param color - Source color. @returns Color action. */ (
                          color,
                        ) => (
                          <button
                            key={color.value.toUInt32()}
                            type="button"
                            className={itemClass}
                            aria-pressed={
                              currentColor?.type === type && currentColor.value.equals(color.value)
                            }
                            onClick={
                              /** Applies or removes the selected original criterion. @returns Nothing. */ () =>
                                onAccept({ kind: "color", color })
                            }
                          >
                            <span className="flex items-center gap-2">
                              <ScFilterColor color={color} />
                              {FilterColorLabel(color)}
                            </span>
                          </button>
                        ),
                      )}
                  </div>
                ),
              )}
            </div>
          )}
          <button
            className={itemClass}
            type="button"
            aria-expanded={submenu === "conditions"}
            onClick={
              /** Toggles the native condition list. @returns Nothing. */ () => {
                setSubmenu(submenu === "conditions" ? undefined : "conditions");
              }
            }
          >
            Filter by Condition
          </button>
          {submenu === "conditions" && (
            <div ref={submenuList} className="pl-4">
              <button
                className={itemClass}
                type="button"
                onClick={
                  /** Queries empty cells. @returns Nothing. */ () => onAccept({ kind: "empty" })
                }
              >
                Empty
              </button>
              <button
                className={itemClass}
                type="button"
                onClick={
                  /** Queries nonempty cells. @returns Nothing. */ () =>
                    onAccept({ kind: "nonempty" })
                }
              >
                Not Empty
              </button>
              <button
                className={itemClass}
                type="button"
                onClick={
                  /** Applies the native inclusive Top 10 threshold. @returns Nothing. */ () =>
                    onAccept({ kind: "top" })
                }
              >
                Top 10
              </button>
              <button
                className={itemClass}
                type="button"
                onClick={
                  /** Applies the native inclusive Bottom 10 threshold. @returns Nothing. */ () =>
                    onAccept({ kind: "bottom" })
                }
              >
                Bottom 10
              </button>
              <button
                className={itemClass}
                type="button"
                onClick={
                  /** Opens the original Standard Filter child. @returns Nothing. */ () =>
                    onAccept({ kind: "standard" })
                }
              >
                Standard Filter…
              </button>
            </div>
          )}
          {hasCriterion && (
            <button
              className={itemClass}
              type="button"
              onClick={
                /** Clears the current field. @returns Nothing. */ () => onAccept({ kind: "clear" })
              }
            >
              Clear Filter
            </button>
          )}
        </div>
        <FilterSearch onUpdate={updateSearch} />
        <div className="flex flex-wrap items-center justify-between gap-2 px-1">
          <label className="flex gap-1">
            <input
              ref={all}
              type="checkbox"
              checked={every}
              disabled={visible.length === 0}
              onChange={
                /** Toggles all currently available search matches. @returns Nothing. */ () => {
                  const next = new Set(chosen);
                  for (const member of available) {
                    if (previousAll.current) next.delete(member.id);
                    else next.add(member.id);
                  }
                  previousAll.current = !previousAll.current;
                  setAllOverride(previousAll.current);
                  setChosen(next);
                }
              }
            />
            All
          </label>
          <label className="flex gap-1">
            <input
              type="checkbox"
              checked={locked !== undefined}
              onChange={
                /** Locks the currently checked values across searches. @returns Nothing. */ () => {
                  const marks = new Set(chosen);
                  setRetained(marks);
                  setLocked(locked ? undefined : marks);
                  setCurrent(undefined);
                }
              }
            />
            Lock
          </label>
          <button
            type="button"
            className={officeToolbarButtonClassName}
            disabled={!currentMembers.length}
            aria-label="Show only the current item"
            data-office-tooltip="Show only the current item."
            onClick={
              /** Keeps the current choice and all locked values. @returns Nothing. */ () => {
                const next = new Set(locked);
                for (const member of currentMembers) next.add(member.id);
                checkMembers(next);
              }
            }
          >
            <SelectCurrentIcon />
          </button>
          <button
            type="button"
            className={officeToolbarButtonClassName}
            disabled={!currentMembers.length}
            aria-label="Hide only the current item"
            data-office-tooltip="Hide only the current item."
            onClick={
              /** Selects all available options except the current one. @returns Nothing. */ () => {
                const next = new Set(locked);
                for (const member of available)
                  if (!currentMembers.includes(member)) next.add(member.id);
                checkMembers(next);
              }
            }
          >
            <UnselectCurrentIcon />
          </button>
        </div>
        <fieldset
          aria-label="Filter values"
          onKeyDown={
            /** Moves the checklist cursor independently from its check marks. @param event - Focused list or tree cell. @returns Nothing. */
            (event) => {
              const target = event.target;
              if (!(target instanceof HTMLInputElement) || event.nativeEvent.isComposing) return;
              if (event.key === "Enter" || event.key === " ") {
                event.preventDefault();
                target.click();
                return;
              }
              if (
                !["ArrowUp", "ArrowDown", "Home", "End", "PageUp", "PageDown"].includes(event.key)
              )
                return;
              event.preventDefault();
              const paging = event.key.startsWith("Page");
              if (paging && (event.ctrlKey || event.metaKey)) return;
              const list = event.currentTarget;
              const rows = [
                ...list.querySelectorAll<HTMLInputElement>('input[type="checkbox"]'),
              ].filter(
                /** Ignores collapsed date branches. @param input - Candidate checkbox. @returns Whether expanded. */ (
                  input,
                ) => !input.closest("[hidden]") && (paging || !input.disabled),
              );
              const index = rows.indexOf(target);
              // SvImpLBox counts all painted rows for a page, then backs up
              // toward the original cursor when the landing row is insensitive.
              const step = Math.max(
                1,
                Math.floor(list.clientHeight / (target.parentElement?.offsetHeight || 1)) - 2,
              );
              const next =
                event.key === "Home"
                  ? 0
                  : event.key === "End"
                    ? rows.length - 1
                    : index + (event.key.endsWith("Up") ? -1 : 1) * (paging ? step : 1);
              let destination = Math.max(0, Math.min(next, rows.length - 1));
              while (destination !== index && rows[destination]?.disabled)
                destination += Math.sign(index - destination);
              const row = rows[destination];
              row?.focus({ preventScroll: true });
              row?.scrollIntoView?.({ block: "nearest" });
            }
          }
          className="max-h-40 min-h-16 min-w-0 overflow-auto rounded border border-slate-200 px-2 py-1"
        >
          <ScAutoFilterDates
            members={visible}
            chosen={chosen}
            locked={locked}
            initialLoad={search === undefined}
            onToggle={change}
            onFocus={focusMembers}
            renderLeaf={renderLeaf}
          />
          {visible
            .filter(
              /** Leaves non-date values in the original flat checklist. @param member - Visible member. @returns Whether flat. */ (
                member,
              ) => member.value.date === undefined,
            )
            .map(renderLeaf)}
        </fieldset>
      </div>
      <div className="office-dialog-actions">
        <button type="button" className="office-dialog-secondary" onClick={onCancel}>
          Cancel
        </button>
        <button type="submit" className="office-dialog-primary" disabled={chosen.size === 0}>
          OK
        </button>
      </div>
    </form>,
    anchor.ownerDocument.body,
  );
}

/** Keeps edits local until the checklist timer fires. @param props - Filter callback. @param props.onUpdate - Rebuilds visible checks. @returns Search entry. */
function FilterSearch({
  onUpdate,
}: {
  readonly onUpdate: (value: string) => void;
}): React.JSX.Element {
  const [draft, setDraft] = useState<string>();
  const refresh = useEffectEvent(onUpdate);
  useEffect(
    /** EdModifyHdl restarts the timer. EdActivateHdl accepts the displayed checks. @returns Timer cancellation on edit or close. */
    () => {
      if (draft === undefined) return;
      const timer = window.setTimeout(
        /** Refreshes with the latest lock state. @returns Nothing. */ () => refresh(draft),
        EDIT_UPDATEDATA_TIMEOUT,
      );
      return /** Cancels the pending search. @returns Nothing. */ () => window.clearTimeout(timer);
    },
    [draft],
  );
  return (
    <input
      aria-label="Search"
      autoFocus
      type="search"
      placeholder="Search items"
      className="w-full rounded border border-slate-300 px-2 py-1"
      value={draft ?? ""}
      onChange={
        /** Searches checklist values. @param event - Browser input. @returns Nothing. */ (event) =>
          setDraft(event.currentTarget.value)
      }
    />
  );
}
