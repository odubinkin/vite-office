/** @fileoverview Presents Writer's modeless Manage Changes child and its List and Filter pages. */
import { useEffect, useId, useLayoutEffect, useRef, useState } from "react";
import { ChevronDown, ChevronRight, CircleHelp } from "lucide-react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import type { SwRedlineAcceptChild, SwRedlineDialogRow } from "../../source/uibase/misc/redlndlg";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { initialRedlineFilter, makeRedlineFilter, redlineDateValue } from "./writer-redline-filter";
import { WriterRedlineFilter } from "./WriterRedlineFilter";

const sorts = ["Action", "Author", "Date", "Comment", "Document Position"] as const;
/** Original Sort by choices. */
type Sort = (typeof sorts)[number];
/** Original notebook page labels. */
type Page = "List" | "Filter";

/** Returns the stable key of a native top-level tree row. @param row - Native change row. @returns Original ID as a React key. */
function rowKey(row: SwRedlineDialogRow): string {
  return String(row.change.GetId());
}

/** Displays and reviews the live redline table. @param props - Native child and dialog dispatch actions. @returns Modeless review window. */
export function WriterManageChangesDialog({
  owner,
  onClose,
  onEditComment,
}: Readonly<{
  owner: SwRedlineAcceptChild;
  onClose: () => void;
  onEditComment: (row: SwRedlineDialogRow) => Promise<boolean>;
}>): React.JSX.Element {
  const id = useId();
  const localization = useBrowserLocalization();
  const [page, setPage] = useState<Page>("List");
  const [sort, setSort] = useState<Sort>("Document Position");
  const [ascending, setAscending] = useState(true);
  const [draft, setDraft] = useState(initialRedlineFilter);
  const [filter, setFilter] = useState(draft);
  const [selection, setSelection] = useState<readonly string[]>(
    /** Seeds the selected row from the original opening position. @returns Initially selected entry keys. */ () => {
      const change = owner.GetInitialChange();
      const row =
        change &&
        owner
          .GetRows()
          .find(
            /** Finds the original change within a grouped row. @param item - Current list entry. @returns Whether the row contains the change. */ (
              item,
            ) => item.group.includes(change),
          );
      return row ? [rowKey(row)] : [];
    },
  );
  const [expanded, setExpanded] = useState<ReadonlySet<string>>(new Set());
  const [contextRow, setContextRow] = useState<SwRedlineDialogRow>();
  const [anchor, setAnchor] = useState<string | undefined>(selection[0]);
  const listTab = useRef<HTMLButtonElement>(null);
  const filterTab = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | undefined>(undefined);
  const dialog = useRef<HTMLDivElement>(null);

  /** Looks up one native dialog string. @param key - Source resource identity. @param fallback - English string. @returns Localized text. */
  const text =
    /** Localizes a native dialog string. @param key - Native resource or tree entry key. @param fallback - English source string. @returns Localized text. */ (
      key: string,
      fallback: string,
    ) => localization.GetText(`writer.manage-changes.${key}`, fallback);
  const title = text("title", "Manage Changes");
  const collation = new Intl.Collator(localization.locale);
  const dateFormat = new Intl.DateTimeFormat(localization.locale, {
    dateStyle: "short",
    timeStyle: "short",
  });
  const rows = owner.GetRows();
  const authors = [
    ...new Set(
      rows.flatMap(
        /** Collects the authors of this change and its children. @param row - Original change row. @returns Author names. */ (
          row,
        ) => [
          row.author,
          ...row.children.map(
            /** Reads the author of a child entry. @param child - Nested change entry. @returns Recorded author. */ (
              child,
            ) => child.author,
          ),
        ],
      ),
    ),
  ].sort();
  const matches = makeRedlineFilter(filter, authors);
  const visible = rows.flatMap(
    /** Keeps matching parents and visible children. @param row - Original change row. @returns A presentable row or an empty list. */ (
      row,
    ) => {
      const match = matches(row);
      const children = row.children.filter(matches);
      return match || children.length ? [{ row, children, forceExpanded: !match }] : [];
    },
  );
  /** Compares rows using native action, date or text field order. @param left - Left entry. @param right - Right entry. @returns Sort comparison. */
  function compare(left: SwRedlineDialogRow, right: SwRedlineDialogRow): number {
    switch (sort) {
      case "Action":
        return left.data.GetType() - right.data.GetType();
      case "Author":
        return collation.compare(left.author, right.author);
      case "Date": {
        const first = left.data.GetTimeStamp(),
          second = right.data.GetTimeStamp();
        return first.GetDate() - second.GetDate() || Number(first.GetTime() - second.GetTime());
      }
      case "Comment":
        return collation.compare(left.data.GetComment(), right.data.GetComment());
      case "Document Position":
        return 0;
    }
  }
  if (sort !== "Document Position") {
    visible.sort(
      /** Orders top-level rows in the selected direction. @param a - Left entry. @param b - Right entry. @returns Relative order. */ (
        a,
        b,
      ) => (ascending ? 1 : -1) * compare(a.row, b.row),
    );
    for (const { children } of visible)
      children.sort(
        /** Orders children within their parent row. @param a - Left entry. @param b - Right entry. @returns Relative order. */ (
          a,
          b,
        ) => (ascending ? 1 : -1) * compare(a, b),
      );
  }
  const selected = visible
    .filter(
      /** Tests whether an actionable top-level row is selected. @param entry - Current native entry. @returns Whether the row is selected. */ ({
        row,
      }) => selection.includes(rowKey(row)),
    )
    .map(
      /** Borrows the original row from its presentation record. @param entry - Current native entry. @returns Original row. */ ({
        row,
      }) => row,
    );

  useLayoutEffect(
    /** Keeps the modeless child attached across document switches. @returns Nothing. */ () =>
      owner.Activate(),
  );
  useEffect(
    /** Gives the notebook initial focus and stops deferred navigation on close. @returns Cleanup callback. */ () => {
      listTab.current?.focus();
      return /** Cancels deferred navigation when the dialog closes. @returns Nothing. */ () =>
        clearTimeout(timer.current);
    },
    [],
  );

  /** Advances to a notebook page, committing native filter options on leaving Filter. @param next - Requested page. @returns Nothing. */
  function switchPage(next: Page): void {
    if (next === page) return;
    if (page === "Filter") {
      setFilter(draft);
      const nextMatches = makeRedlineFilter(draft, authors);
      const retained = new Set<string>();
      for (const row of rows) {
        const matchingChildren = row.children.filter(nextMatches);
        if (!nextMatches(row) && !matchingChildren.length) continue;
        const parent = rowKey(row);
        retained.add(parent);
        for (const child of matchingChildren)
          retained.add(parent + ":" + row.children.indexOf(child));
      }
      setSelection(
        selection.filter(
          /** Retains a selection when the new filter keeps its entry visible. @param key - Native resource or tree entry key. @returns Whether to retain the key. */ (
            key,
          ) => retained.has(key),
        ),
      );
      if (anchor && !retained.has(anchor)) setAnchor(undefined);
    }
    setContextRow(undefined);
    setPage(next);
  }

  /** Applies the original header direction toggle. @param next - Selected sort column. @returns Nothing. */
  function changeSort(next: Sort): void {
    if (sort === next && next !== "Document Position") setAscending(!ascending);
    setSort(next);
    setContextRow(undefined);
  }

  /** Changes the selection and navigates after the original 100 ms selection delay. @param key - Tree selection identity. @param event - Selection input modifiers. @returns Nothing. */
  function choose(
    key: string,
    event: Pick<React.MouseEvent, "ctrlKey" | "metaKey" | "shiftKey">,
  ): void {
    const keys = visible.map(
      /** Collects the keys in current tree order. @param item - Current list entry. @returns Top-level row key. */ (
        item,
      ) => rowKey(item.row),
    );
    const first = anchor === undefined ? -1 : keys.indexOf(anchor);
    const last = keys.indexOf(key);
    const next =
      event.shiftKey && first >= 0 && last >= 0
        ? keys.slice(Math.min(first, last), Math.max(first, last) + 1)
        : event.ctrlKey || event.metaKey
          ? selection.includes(key)
            ? selection.filter(
                /** Removes a Ctrl-toggled row from the selection. @param old - Previously selected key. @returns Whether to keep this key. */ (
                  old,
                ) => old !== key,
              )
            : [...selection, key]
          : [key];
    setSelection(next);
    if (!event.shiftKey) setAnchor(key);
    setContextRow(undefined);
    clearTimeout(timer.current);
    if (next.includes(key)) {
      timer.current = setTimeout(
        /** Selects the visible changes while focus is still in the dialog. @returns Nothing. */ () => {
          if (!dialog.current?.contains(document.activeElement)) return;
          const selectedRows = visible.filter(
            /** Finds the selected parent of each tree entry. @param entry - Current native entry. @returns Whether this parent is in the selection. */ ({
              row: parent,
            }) =>
              next.some(
                /** Matches the parent itself or one of its children. @param selectedKey - Selected tree entry key. @returns Whether this key belongs to the parent. */ (
                  selectedKey,
                ) => selectedKey === rowKey(parent) || selectedKey.startsWith(rowKey(parent) + ":"),
              ),
          );
          owner.Goto(
            selectedRows.map(
              /** Passes original native rows to the cursor controller. @param entry - Current native entry. @returns Original change row. */ (
                entry,
              ) => entry.row,
            ),
          );
        },
        100,
      );
    }
  }

  /** Reviews the requested top-level rows, preserving any remaining selection. @param accept - Whether to accept. @param all - Whether to review every row in the filtered list. @returns Nothing. */
  function review(accept: boolean, all: boolean): void {
    clearTimeout(timer.current);
    const targets = all
      ? visible.map(
          /** Extracts the original row for a filtered review. @param entry - Current native entry. @returns Original change row. */ ({
            row,
          }) => row,
        )
      : selected;
    if (!owner.Review(targets, accept, !all)) return;
    setContextRow(undefined);
    const after = new Set(owner.GetRows().map(rowKey));
    const index = visible.findIndex(
      /** Locates the first selected row in the current list. @param entry - Current native entry. @returns Whether this is the first selected row. */ ({
        row,
      }) => row === targets[0],
    );
    const remaining =
      visible
        .slice(Math.max(0, index))
        .find(
          /** Looks for a surviving row below the reviewed change. @param entry - Current native entry. @returns Whether the row is still live. */ ({
            row,
          }) => after.has(rowKey(row)),
        ) ??
      visible.find(
        /** Falls back to the first surviving row. @param entry - Current native entry. @returns Whether the row is still live. */ ({
          row,
        }) => after.has(rowKey(row)),
      );
    const key = remaining ? rowKey(remaining.row) : undefined;
    setSelection(key === undefined || all ? [] : [key]);
    setAnchor(key);
  }

  /** Renders a top-level change or a nested entry from the native list. @param row - Actual list row. @param key - Unique tree key. @param depth - Nesting level. @param toggle - Expand action. @param open - Current expansion state. @returns Change row. */
  function item(
    row: SwRedlineDialogRow,
    key: string,
    depth: number,
    toggle?: () => void,
    open?: boolean,
  ): React.JSX.Element {
    const date = redlineDateValue(row.data.GetTimeStamp().GetUNODateTime());
    const active = selection.includes(key);
    return (
      <tr
        key={key}
        className={active ? "bg-blue-100" : undefined}
        aria-selected={active}
        onContextMenu={
          /** Opens the context menu for a top-level change. @param e - Browser event. @returns Nothing. */ (
            e,
          ) => {
            e.preventDefault();
            if (depth !== 0) return;
            if (!active) {
              setSelection([key]);
              setAnchor(key);
            }
            setContextRow(row);
          }
        }
      >
        <td>
          <div className={depth ? "ml-7 flex items-center" : "flex items-center"}>
            {toggle && (
              <button
                type="button"
                className="!p-1"
                aria-expanded={open}
                aria-label={
                  open ? text("collapse", "Collapse change") : text("expand", "Expand change")
                }
                onClick={toggle}
              >
                {open ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
              </button>
            )}
            <button
              data-change-row
              className="!border-0 !bg-transparent !px-1 text-left"
              type="button"
              aria-pressed={active}
              onClick={
                /** Applies click and modifier-based selection. @param e - Browser event. @returns Nothing. */ (
                  e,
                ) => choose(key, e)
              }
              onKeyDown={
                /** Routes tree navigation and the keyboard context menu. @param e - Browser event. @returns Nothing. */ (
                  e,
                ) => {
                  if (e.key === "ArrowDown" || e.key === "ArrowUp") {
                    const buttons = Array.from(
                      dialog.current?.querySelectorAll<HTMLButtonElement>("[data-change-row]") ??
                        [],
                    );
                    const position = buttons.indexOf(e.currentTarget);
                    const next = buttons[position + (e.key === "ArrowDown" ? 1 : -1)];
                    e.preventDefault();
                    next?.focus();
                    next?.click();
                    return;
                  }
                  if (
                    toggle &&
                    ((e.key === "ArrowRight" && !open) || (e.key === "ArrowLeft" && open))
                  ) {
                    e.preventDefault();
                    toggle();
                    return;
                  }
                  if (e.key !== "ContextMenu" && !(e.key === "F10" && e.shiftKey)) return;
                  if (depth !== 0) return;
                  e.preventDefault();
                  setSelection([key]);
                  setContextRow(row);
                }
              }
            >
              {text(`action-${row.action}`, row.action)}
            </button>
          </div>
        </td>
        <td>{row.author}</td>
        <td>{date ? dateFormat.format(new Date(date)) : ""}</td>
        <td className="whitespace-pre-line">{row.data.GetComment()}</td>
      </tr>
    );
  }

  const all = visible.map(
    /** Collects the full list currently visible under the filter. @param entry - Current native entry. @returns Original change row. */ ({
      row,
    }) => row,
  );
  return (
    <div
      ref={dialog}
      role="dialog"
      aria-label={title}
      className="fixed top-28 right-4 z-40 w-[min(43rem,calc(100vw-2rem))] rounded-lg border border-slate-300 bg-white shadow-xl"
      onKeyDown={
        /** Closes the context menu or modeless dialog on Escape. @param e - Browser event. @returns Nothing. */ (
          e,
        ) => {
          if (e.key !== "Escape") return;
          e.stopPropagation();
          if (contextRow) setContextRow(undefined);
          else onClose();
        }
      }
    >
      <WriterDialogHeader title={title} onClose={onClose} />
      <div className="writer-dialog-content">
        <div
          role="tablist"
          aria-label={title}
          className="mb-3 flex gap-1"
          onKeyDown={
            /** Moves focus between the notebook tabs. @param e - Browser event. @returns Nothing. */ (
              e,
            ) => {
              if (e.key !== "ArrowLeft" && e.key !== "ArrowRight") return;
              e.preventDefault();
              if (page === "List") {
                switchPage("Filter");
                filterTab.current?.focus();
              } else {
                switchPage("List");
                listTab.current?.focus();
              }
            }
          }
        >
          <button
            ref={listTab}
            role="tab"
            id={`${id}-list`}
            aria-controls={`${id}-list-page`}
            aria-selected={page === "List"}
            tabIndex={page === "List" ? 0 : -1}
            type="button"
            onClick={/** Activates the List page. @returns Nothing. */ () => switchPage("List")}
          >
            {text("list", "List")}
          </button>
          <button
            ref={filterTab}
            role="tab"
            id={`${id}-filter`}
            aria-controls={`${id}-filter-page`}
            aria-selected={page === "Filter"}
            tabIndex={page === "Filter" ? 0 : -1}
            type="button"
            onClick={/** Activates the Filter page. @returns Nothing. */ () => switchPage("Filter")}
          >
            {text("filter", "Filter")}
          </button>
        </div>
        <div
          role="tabpanel"
          id={`${id}-list-page`}
          aria-labelledby={`${id}-list`}
          hidden={page !== "List"}
        >
          <label className="mb-2 flex items-center gap-2">
            {text("sort-by", "Sort by:")}
            <select
              value={sort}
              onChange={
                /** Reads the requested sort order from the combo box. @param e - Browser event. @returns Nothing. */ (
                  e,
                ) => changeSort(e.target.value as Sort)
              }
            >
              {sorts.map(
                /** Displays one native sort choice. @param name - Native column label. @returns Sort option. */ (
                  name,
                ) => (
                  <option key={name} value={name}>
                    {text(name, name)}
                  </option>
                ),
              )}
            </select>
          </label>
          <div className="h-[min(35vh,20rem)] overflow-auto rounded border border-slate-200">
            <table className="w-full text-left text-sm" aria-label={text("changes", "Changes")}>
              <thead className="sticky top-0 bg-slate-100">
                <tr>
                  {sorts.slice(0, 4).map(
                    /** Displays a sortable column header. @param name - Native column label. @returns Table header. */ (
                      name,
                    ) => (
                      <th
                        scope="col"
                        key={name}
                        aria-sort={
                          name === sort ? (ascending ? "ascending" : "descending") : undefined
                        }
                        className="px-1 py-1"
                      >
                        <button
                          type="button"
                          className="!border-0 !bg-transparent !p-0 font-semibold"
                          onClick={
                            /** Activates or reverses this column sort. @returns Nothing. */ () =>
                              changeSort(name)
                          }
                        >
                          {text(name, name)}
                        </button>
                      </th>
                    ),
                  )}
                </tr>
              </thead>
              <tbody>
                {visible.flatMap(
                  /** Displays a parent and any expanded child rows. @param entry - Current native entry. @returns Rendered rows. */ ({
                    row,
                    children,
                    forceExpanded,
                  }) => {
                    const key = rowKey(row),
                      open = forceExpanded || expanded.has(key);
                    return [
                      item(
                        row,
                        key,
                        0,
                        children.length
                          ? /** Toggles the expanded state of this parent. @returns Nothing. */ () => {
                              const next = new Set(expanded);
                              if (next.has(key)) next.delete(key);
                              else next.add(key);
                              setExpanded(next);
                            }
                          : undefined,
                        open,
                      ),
                      ...(open
                        ? children.map(
                            /** Displays a nested layer or structural range. @param child - Nested change entry. @returns Nested table row. */ (
                              child,
                            ) => item(child, `${key}:${row.children.indexOf(child)}`, 1),
                          )
                        : []),
                    ];
                  },
                )}
              </tbody>
            </table>
          </div>
          {contextRow && (
            <div role="menu" aria-label={text("change-menu", "Change options")} className="mt-1">
              <button
                type="button"
                role="menuitem"
                disabled={selection.length !== 1 || !owner.CanEditComment(contextRow)}
                onClick={
                  /** Opens the native single-change comment dialog. @returns Nothing. */ () => {
                    setContextRow(undefined);
                    void onEditComment(contextRow).then(
                      /** Returns focus to the notebook after the modal closes. @returns Nothing. */ () =>
                        listTab.current?.focus(),
                    );
                  }
                }
              >
                {text("edit-comment", "Edit Comment...")}
              </button>
              <details>
                <summary>{text("sort-options", "Sort by")}</summary>
                {sorts.map(
                  /** Displays a context-menu sort choice. @param name - Native column label. @returns Menu item. */ (
                    name,
                  ) => (
                    <button
                      role="menuitemradio"
                      aria-checked={name === sort}
                      key={name}
                      type="button"
                      onClick={
                        /** Applies the selected context-menu sort. @returns Nothing. */ () =>
                          changeSort(name)
                      }
                    >
                      {text(name, name)}
                    </button>
                  ),
                )}
              </details>
            </div>
          )}
          <div className="writer-dialog-actions !px-0">
            <button
              type="button"
              disabled={!owner.CanReview(selected, true, true)}
              onClick={
                /** Accepts the selected visible rows. @returns Nothing. */ () =>
                  review(true, false)
              }
            >
              {text("accept", "Accept")}
            </button>
            <button
              type="button"
              disabled={!owner.CanReview(selected, false, true)}
              onClick={
                /** Rejects the selected visible rows. @returns Nothing. */ () =>
                  review(false, false)
              }
            >
              {text("reject", "Reject")}
            </button>
            <button
              type="button"
              disabled={!owner.CanReview(all, true, false)}
              onClick={
                /** Accepts all rows currently listed. @returns Nothing. */ () => review(true, true)
              }
            >
              {text("accept-all", "Accept All")}
            </button>
            <button
              type="button"
              disabled={!owner.CanReview(all, false, false)}
              onClick={
                /** Rejects all rows currently listed. @returns Nothing. */ () =>
                  review(false, true)
              }
            >
              {text("reject-all", "Reject All")}
            </button>
          </div>
        </div>
        <div
          role="tabpanel"
          id={`${id}-filter-page`}
          aria-labelledby={`${id}-filter`}
          hidden={page !== "Filter"}
        >
          <WriterRedlineFilter value={draft} onChange={setDraft} authors={authors} />
        </div>
      </div>
      <div className="writer-dialog-actions">
        <a
          aria-label={text("help", "Help")}
          href="https://help.libreoffice.org/latest/en-US/text/shared/01/02230400.html"
          target="_blank"
          rel="noreferrer"
        >
          <CircleHelp size={17} />
        </a>
        <button type="button" onClick={onClose}>
          {text("close", "Close")}
        </button>
      </div>
    </div>
  );
}
