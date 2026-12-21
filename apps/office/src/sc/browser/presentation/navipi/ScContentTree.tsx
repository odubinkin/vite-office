/** @fileoverview Calc Navigator contents and VCL single-selection tree travel. */
import type { KeyboardEvent } from "react";

/** Document destination with its existing activation handler. */
interface Entry {
  label: string;
  title?: string;
  current?: boolean;
  activate: () => void;
}

/** Navigator root and its children in document order. */
interface Category {
  label: string;
  image: string;
  entries: readonly Entry[];
}

/** ScNavigatorSettings retains the child position within its category. */
export interface NavigatorSettings {
  expanded: readonly string[];
  root: string;
  child?: number | undefined;
}

/** Displays the expanded rows in document order. @param props - Connected categories and retained Navigator state. @returns Contents tree. */
export function ScContentTree({
  categories,
  settings,
  change,
}: {
  categories: readonly Category[];
  settings: NavigatorSettings;
  change: (settings: NavigatorSettings) => void;
}): React.JSX.Element {
  const rows: { category: Category; child?: number }[] = [];
  let selected = 0;
  for (const category of categories) {
    if (category.label === settings.root) selected = rows.length;
    rows.push({ category });
    if (!settings.expanded.includes(category.label)) continue;
    for (let child = 0; child < category.entries.length; child++) {
      if (category.label === settings.root && child === settings.child) selected = rows.length;
      rows.push({ category, child });
    }
  }
  return (
    <div role="tree" aria-label="Contents" className="flex max-h-[60vh] flex-col overflow-auto">
      {rows.map(
        /** Creates a visible row. @param row - Category and optional child. @param index - Visible index. @returns Tree item. */
        ({ category, child }, index) => {
          const root = category.label;
          const entry = child === undefined ? undefined : category.entries[child];
          const enabled = category.entries.length > 0;
          const expanded = settings.expanded.includes(root);

          /** Selects a row without dispatching document navigation. @returns Nothing. */
          function select(): void {
            if (settings.root !== root || settings.child !== child)
              change({ ...settings, root, child });
          }
          /** Updates one disclosure while retaining other open categories. @returns Nothing. */
          function toggle(): void {
            if (!enabled) return;
            change({
              root,
              expanded: expanded
                ? settings.expanded.filter(
                    /** Keeps other roots. @param name - Category. @returns Whether retained. */ (
                      name,
                    ) => name !== root,
                  )
                : [...settings.expanded, root],
            });
          }
          /** Handles ScContentTree activation and SvImpLBox travel. @param event - Row key. @returns Nothing. */
          function keyDown(event: KeyboardEvent<HTMLButtonElement>): void {
            const button = event.currentTarget;
            const tree = button.parentElement;
            if (!tree || event.altKey || event.metaKey) return;
            let next = index;
            switch (event.key) {
              case "ArrowUp":
                next--;
                break;
              case "ArrowDown":
                next++;
                break;
              case "Home":
                next = 0;
                break;
              case "End":
                next = rows.length - 1;
                break;
              case "PageUp":
              case "PageDown":
                next +=
                  (event.key === "PageUp" ? -1 : 1) *
                  Math.max(1, Math.floor(tree.clientHeight / Math.max(1, button.offsetHeight)) - 1);
                break;
              case "ArrowLeft":
                if (child !== undefined) next -= child + 1;
                else if (expanded) toggle();
                break;
              case "-":
                if (!entry && expanded) toggle();
                break;
              case "ArrowRight":
              case "+":
                if (!entry && !expanded) toggle();
                break;
              case "Enter":
                if (!event.ctrlKey && !event.shiftKey) (entry?.activate ?? toggle)();
                break;
              case " ":
                break;
              default:
                return;
            }
            event.preventDefault();
            event.stopPropagation();
            if (next !== index) {
              const target = tree.children[
                Math.min(rows.length - 1, Math.max(0, next))
              ] as HTMLElement;
              target.focus({ preventScroll: true });
              target.scrollIntoView?.({ block: "nearest", inline: "nearest" });
            }
          }
          return (
            <button
              key={root + ":" + child}
              type="button"
              role="treeitem"
              aria-level={entry ? 2 : 1}
              aria-expanded={!entry && enabled ? expanded : undefined}
              aria-selected={selected === index}
              aria-disabled={!enabled}
              aria-current={entry?.current ? "location" : undefined}
              title={entry?.title}
              tabIndex={selected === index ? 0 : -1}
              className="flex h-6 shrink-0 items-center text-left hover:bg-slate-200 aria-selected:bg-indigo-100 aria-disabled:text-slate-400"
              onKeyDown={keyDown}
              onFocus={select}
              onClick={
                /** Selects the label or operates the disclosure. @param event - Pointer click. @returns Nothing. */ (
                  event,
                ) => {
                  event.currentTarget.focus({ preventScroll: true });
                  if ((event.target as Element).closest("[data-disclosure]") && event.detail < 2)
                    toggle();
                }
              }
              onDoubleClick={
                /** Activates the label once. @param event - Double click. @returns Nothing. */ (
                  event,
                ) => {
                  if (!(event.target as Element).closest("[data-disclosure]"))
                    (entry?.activate ?? toggle)();
                }
              }
            >
              {!entry && (
                <>
                  <span
                    data-disclosure=""
                    aria-hidden
                    className="grid size-5 shrink-0 place-items-center"
                  >
                    {enabled && (
                      <svg
                        width="12"
                        height="12"
                        viewBox="0 0 12 12"
                        className={expanded ? "rotate-90" : ""}
                      >
                        <path
                          d="M4 2L8 6L4 10"
                          fill="none"
                          stroke="currentColor"
                          strokeWidth="1.5"
                        />
                      </svg>
                    )}
                  </span>
                  <img
                    className="me-1 shrink-0"
                    src={category.image}
                    width={16}
                    height={16}
                    alt=""
                    draggable={false}
                  />
                </>
              )}
              <span className={entry ? "truncate ps-10" : "truncate"}>{entry?.label ?? root}</span>
            </button>
          );
        },
      )}
    </div>
  );
}
