/** @fileoverview Browser presentation of the native Calc AutoFilter checklist. */
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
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
    ) => member.selected,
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
  const [search, setSearch] = useState("");
  const [locked, setLocked] = useState<ReadonlySet<string>>();
  const [current, setCurrent] = useState("");
  const [showColors, setShowColors] = useState(false);
  const [conditions, setConditions] = useState(false);
  const panel = useRef<HTMLFormElement>(null);
  const all = useRef<HTMLInputElement>(null);
  const visible = entries.filter(
    /** Filters the current checklist without changing the native display string. @param member - Original member. @returns Whether shown. */ (
      member,
    ) => {
      const name = member.value.empty ? "(empty)" : member.value.text;
      return (
        locked?.has(member.id) || name.toLocaleLowerCase().includes(search.toLocaleLowerCase())
      );
    },
  );
  const available = visible.filter(
    /** Excludes unavailable values due to another field. @param member - Visible value. @returns Whether selectable. */ (
      member,
    ) => member.available,
  );
  const checked = available.filter(
    /** Counts selected values in the visible group. @param member - Candidate. @returns Whether selected. */ (
      member,
    ) => chosen.has(member.id),
  ).length;
  const every = checked > 0 && checked === available.length;
  const currentMember =
    available.find(
      /** Borrows the focused member for the single selection controls. @param member - Candidate. @returns Whether focused. */ (
        member,
      ) => member.id === current,
    ) ?? available[0];

  useEffect(
    /** Sets the platform indeterminate state on the native All checkbox. @returns Nothing. */ () => {
      if (all.current) all.current.indeterminate = checked > 0 && !every;
    },
    [checked, every],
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
    const selected = new Set(locked);
    const term = value.toLocaleLowerCase();
    for (const member of entries) {
      const label = member.value.empty ? "(empty)" : member.value.text;
      if (member.available && (value ? label.toLocaleLowerCase().includes(term) : member.selected))
        selected.add(member.id);
    }
    setChosen(selected);
  }

  /** Changes one native list value in the draft. @param id - Target key. @returns Nothing. */
  function change(id: string): void {
    const next = new Set(chosen);
    if (next.has(id)) next.delete(id);
    else next.add(id);
    setChosen(next);
  }

  const rect = anchor.getBoundingClientRect();
  const view = anchor.ownerDocument.defaultView;
  const left = Math.max(8, Math.min(rect.left, (view?.innerWidth ?? 1024) - 328));
  const below = rect.bottom + 368 <= (view?.innerHeight ?? 720);
  return createPortal(
    <form
      ref={panel}
      role="dialog"
      aria-label={`AutoFilter ${label}`}
      className="fixed z-[70] w-80 max-w-[calc(100vw-1rem)] space-y-2 rounded-lg border border-slate-300 bg-white px-2 py-2 text-sm shadow-xl"
      style={
        below ? { left, top: rect.bottom } : { left, bottom: (view?.innerHeight ?? 720) - rect.top }
      }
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
            anchor.focus();
          }
        }
      }
    >
      <div className="border-b border-slate-200 pb-1">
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
          aria-expanded={showColors}
          onClick={
            /** Toggles the native color sections. @returns Nothing. */ () => {
              setShowColors(!showColors);
              setConditions(false);
            }
          }
        >
          Filter by Color
        </button>
        {showColors && (
          <div className="max-h-40 overflow-auto pl-4">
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
          aria-expanded={conditions}
          onClick={
            /** Toggles the native condition list. @returns Nothing. */ () => {
              setConditions(!conditions);
              setShowColors(false);
            }
          }
        >
          Filter by Condition
        </button>
        {conditions && (
          <div className="pl-4">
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
      <input
        aria-label="Search"
        autoFocus
        type="search"
        placeholder="Search items"
        className="w-full rounded border border-slate-300 px-2 py-1"
        value={search}
        onChange={
          /** Searches checklist values. @param event - Browser input. @returns Nothing. */ (
            event,
          ) => updateSearch(event.currentTarget.value)
        }
      />
      <div className="flex items-center justify-between gap-2 px-1">
        <label className="flex gap-1">
          <input
            ref={all}
            type="checkbox"
            checked={every}
            onChange={
              /** Toggles all currently available search matches. @returns Nothing. */ () => {
                const next = new Set(chosen);
                for (const member of available) {
                  if (every) next.delete(member.id);
                  else next.add(member.id);
                }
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
              /** Locks the currently checked values across searches. @returns Nothing. */ () =>
                setLocked(locked ? undefined : new Set(chosen))
            }
          />
          Lock
        </label>
        <button
          type="button"
          className="office-dialog-secondary"
          disabled={!currentMember}
          aria-label="Show only the current item"
          onClick={
            /** Selects the current option and no others. @returns Nothing. */ () =>
              setChosen(currentMember ? new Set([currentMember.id]) : new Set())
          }
        >
          Only
        </button>
        <button
          type="button"
          className="office-dialog-secondary"
          disabled={!currentMember}
          aria-label="Hide only the current item"
          onClick={
            /** Selects all available options except the current one. @returns Nothing. */ () => {
              const next = new Set<string>();
              for (const member of available) if (member !== currentMember) next.add(member.id);
              setChosen(next);
            }
          }
        >
          Hide
        </button>
      </div>
      <fieldset
        aria-label="Filter values"
        className="max-h-40 min-h-16 overflow-auto rounded border border-slate-200 px-2 py-1"
      >
        {visible.map(
          /** Renders one native checked value. @param member - List entry. @returns Checkbox. */ (
            member,
          ) => (
            <label key={member.id} className="flex cursor-default gap-2 has-[:disabled]:opacity-40">
              <input
                type="checkbox"
                checked={chosen.has(member.id)}
                disabled={!member.available}
                onFocus={
                  /** Retains the focused option. @returns Nothing. */ () => setCurrent(member.id)
                }
                onChange={
                  /** Updates the original list member. @returns Nothing. */ () => change(member.id)
                }
              />
              {member.value.empty ? "(empty)" : member.value.text}
            </label>
          ),
        )}
      </fieldset>
      <div className="flex justify-end gap-2">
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
