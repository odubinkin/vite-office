/** @fileoverview Functions sidebar controls from the original scalc/functionpanel.ui. */
import { useContext, useId, useLayoutEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, ChevronRight } from "lucide-react";
import {
  officeTextInputClassName,
  officeToolbarButtonClassName,
} from "../../../framework/browser/presentation/office-control-styles";
import {
  useBrowserCommandState,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import { FormulaFunctions } from "../../../framework/browser/presentation/formula-bar-controls";
import { SidebarFocusContext } from "../../../sfx2/browser/presentation/SidebarFocusManager";
import {
  ScFunctionCategories,
  ALL_FUNCTION_CATEGORY,
  GetFunctionList,
} from "../../source/ui/formdlg/function-list";
import type { ScFuncDesc } from "../../source/core/data/funcdesc";
import type { ScAppOptions } from "../../inc/appoptio";
import {
  CreateInsertFunctionArguments,
  INSERT_FUNCTION_COMMAND,
} from "../workflows/calc-function-insertion";

/** Native sidebar panel bindings. */
interface ScFunctionWinProps {
  readonly options: ScAppOptions;
  readonly source: BrowserCommandSource;
  readonly focusRequest: number;
  readonly recordFunction: (entry: ScFuncDesc) => void;
  readonly focusDocument: () => void;
}

/** The original category tree consists of collapsible groups and function descriptors. */
type FunctionRow =
  { readonly key: string; readonly label: string; readonly children: readonly LeafRow[] } | LeafRow;

/** Selectable function entry from the native catalog. */
interface LeafRow {
  readonly key: string;
  readonly label: string;
  readonly function: ScFuncDesc;
}

/** Renders the native function catalog and inserts a selected function into the active Calc editor. @param props - Application profile and current Sfx frame. @returns Functions sidebar panel. */
export function ScFunctionWin({
  options,
  source,
  focusRequest,
  recordFunction,
  focusDocument,
}: ScFunctionWinProps): React.JSX.Element {
  const [category, setCategory] = useState(0);
  const [query, setQuery] = useState("");
  const [similar, setSimilar] = useState(false);
  const [selection, setSelection] = useState<string>();
  const [expansion, setExpansion] = useState<ReadonlyMap<string, boolean>>(new Map());
  const search = useRef<HTMLInputElement>(null);
  const tree = useRef<HTMLUListElement>(null);
  const panel = useRef<HTMLDivElement>(null);
  const focusManager = useContext(SidebarFocusContext);
  const treeId = useId();
  const insertState = useBrowserCommandState(source, INSERT_FUNCTION_COMMAND);
  const list = GetFunctionList(options, category, query, similar);
  const rows = GetRows(list, category === ALL_FUNCTION_CATEGORY);
  const visible = rows.flatMap(
    /** Keeps top-level rows and children of expanded categories. @param row - Root tree entry. @returns Visible rows. */
    (row) => ("children" in row && IsExpanded(row.key) ? [row, ...row.children] : [row]),
  );
  const selected =
    visible.find(
      /** Retrieves the chosen tree row whenever it stays visible. @param row - Function or group row. @returns Whether selected. */
      (row) => row.key === selection,
    ) ?? visible[0];
  const selectedId = selected ? treeId + selected.key : undefined;
  const entry = selected && "function" in selected ? selected.function : undefined;

  useLayoutEffect(
    /** Gives the native Function List menu command focus on the first panel control. @returns Nothing. */
    () => {
      if (focusRequest > 0) search.current?.focus();
    },
    [focusRequest],
  );
  useLayoutEffect(
    /** Registers the titleless native Functions panel in Sidebar keyboard traversal. @returns Optional cleanup. */
    () => {
      const element = panel.current;
      if (!focusManager || !element) return;
      return focusManager.RegisterPanel({
        element,
        /** Focuses the first control in the titleless panel. @returns Nothing. */
        focusTitle: () => search.current?.focus(),
      });
    },
    [focusManager],
  );

  useLayoutEffect(
    /** Keeps the selected native row visible in the sidebar tree. @returns Nothing. */
    () => {
      const listBox = tree.current;
      if (!listBox || !selectedId) return;
      const line = listBox.ownerDocument.getElementById(selectedId)?.firstElementChild;
      if (!line) return;
      // A category's li contains its entire subtree. Only reveal the label line.
      const top = listBox.getBoundingClientRect().top + listBox.clientTop;
      const bounds = line.getBoundingClientRect();
      if (bounds.top < top) listBox.scrollTop += bounds.top - top;
      else if (bounds.bottom > top + listBox.clientHeight)
        listBox.scrollTop += bounds.bottom - top - listBox.clientHeight;
    },
    [selectedId, expansion],
  );

  /** Reads the current source category expansion, defaulting open during search. @param key - Category row. @returns Whether expanded. */
  function IsExpanded(key: string): boolean {
    return expansion.get(key) ?? query.length > 0;
  }

  /** Resets the source category tree after filtering or choosing a category. @returns Nothing. */
  function ResetRows(): void {
    if (tree.current) tree.current.scrollTop = 0;
    setSelection(undefined);
    setExpansion(new Map());
  }

  /** Activates a catalog function or toggles the selected category row. @param row - Selected catalog row. @returns Nothing. */
  function Activate(row: FunctionRow | undefined): void {
    if (!row) return;
    if ("children" in row) {
      setSelection(row.key);
      setExpansion(new Map(expansion).set(row.key, !IsExpanded(row.key)));
      return;
    }
    if (!insertState.enabled) return;
    recordFunction(row.function);
    const result = source.Execute(
      INSERT_FUNCTION_COMMAND,
      CreateInsertFunctionArguments(row.function),
    );
    if (result.status === "executed" && result.value === true) focusDocument();
  }

  /** Moves the original tree selection while keeping the search field focused when requested. @param event - Actual browser key. @param searchField - Whether the search entry owns key input. @returns Nothing. */
  function HandleKey(event: KeyboardEvent<HTMLElement>, searchField: boolean): void {
    if (event.nativeEvent.isComposing || (!searchField && event.altKey)) return;
    const modifier = event.ctrlKey || event.metaKey;
    const parent =
      selected && "function" in selected
        ? rows.find(
            /** Finds the selected leaf's expanded category. @param row - Root entry. @returns Matching category. */
            (row) => "children" in row && row.children.includes(selected),
          )
        : undefined;
    switch (event.key) {
      case "Enter":
        Activate(selected);
        break;
      case "Escape":
        if (searchField && query) {
          setQuery("");
          ResetRows();
        } else focusDocument();
        break;
      case "Home":
      case "End": {
        if (searchField) return;
        const target = event.key === "Home" ? rows[0] : rows.at(-1);
        // SvImpLBox uses the last model entry, even under a collapsed parent.
        if (target && "children" in target && event.key === "End") {
          setExpansion(new Map(expansion).set(target.key, true));
          setSelection(target.children.at(-1)?.key);
        } else setSelection(target?.key);
        break;
      }
      case "PageDown":
      case "PageUp": {
        const listBox = tree.current;
        if (searchField || modifier || !listBox || !selected || !selectedId) return;
        const line = listBox.ownerDocument.getElementById(selectedId)?.firstElementChild;
        if (!line) return;
        const height = Math.max(1, line.clientHeight);
        // SvImpLBox sets the visible scrollbar size to complete rows minus one,
        // then subtracts another row for the page increment.
        const count = Math.floor(listBox.clientHeight / height);
        const delta = Math.max(1, count - 2) * (event.key === "PageDown" ? 1 : -1);
        const index = Math.min(visible.length - 1, Math.max(0, visible.indexOf(selected) + delta));
        const first = Math.floor(listBox.scrollTop / height);
        if (index < first || index >= first + count) listBox.scrollTop += delta * height;
        setSelection(visible[index]?.key);
        break;
      }
      case "ArrowDown":
      case "ArrowUp": {
        const entries = searchField ? rows : visible;
        // weld::ItemView reports an index within the parent, but select(int) addresses roots.
        const index =
          searchField && parent && "children" in parent && selected && "function" in selected
            ? parent.children.indexOf(selected)
            : selected
              ? entries.indexOf(selected)
              : -1;
        const next = Math.max(
          0,
          Math.min(entries.length - 1, index + (event.key === "ArrowDown" ? 1 : -1)),
        );
        setSelection(entries[next]?.key);
        break;
      }
      case "+":
      case "-":
      case "*":
      case "ArrowLeft":
      case "ArrowRight":
        if (searchField || !selected || (event.key === "*" && !modifier)) return;
        if ("children" in selected) {
          const expand =
            event.key === "*"
              ? !IsExpanded(selected.key)
              : event.key === "ArrowRight" || event.key === "+";
          setExpansion(new Map(expansion).set(selected.key, expand));
        } else if (event.key === "ArrowLeft" && parent) setSelection(parent.key);
        break;
      default:
        return;
    }
    event.preventDefault();
    event.stopPropagation();
  }

  /** Renders a native accessible tree row and its current children. @param row - Function or category row. @returns Tree item. */
  function RenderRow(row: FunctionRow): React.JSX.Element {
    const group = "children" in row ? row : undefined;
    const expanded = group ? IsExpanded(group.key) : false;
    const active = selected?.key === row.key;
    return (
      <li
        key={row.key}
        role="treeitem"
        id={treeId + row.key}
        aria-label={row.label}
        aria-selected={active}
        aria-expanded={group ? expanded : undefined}
      >
        <div
          className={`flex cursor-default items-center gap-1 rounded px-1 py-0.5 ${active ? "bg-indigo-100 text-indigo-900" : "hover:bg-slate-100"}`}
          onClick={
            /** Selects the original tree row. @returns Nothing. */
            () => setSelection(row.key)
          }
          onDoubleClick={
            /** Activates the function or category row like the native tree. @returns Nothing. */
            () => Activate(row)
          }
        >
          {group && (
            <button
              type="button"
              tabIndex={-1}
              aria-label={(expanded ? "Collapse " : "Expand ") + group.label}
              onClick={
                /** Toggles the native tree expander independently of row activation. @param event - Pointer activation. @returns Nothing. */
                (event) => {
                  event.stopPropagation();
                  Activate(group);
                }
              }
            >
              {expanded ? (
                <ChevronDown aria-hidden size={14} />
              ) : (
                <ChevronRight aria-hidden size={14} />
              )}
            </button>
          )}
          {row.label}
        </div>
        {expanded && group && (
          <ul role="group" className="ms-4">
            {group.children.map(RenderRow)}
          </ul>
        )}
      </li>
    );
  }

  return (
    <div ref={panel} className="grid min-w-0 grid-cols-1 gap-1.5 py-1.5 text-sm text-slate-700">
      <div className="flex items-center gap-1.5">
        <input
          ref={search}
          aria-label="Search all functions"
          placeholder="Search all functions"
          className={`${officeTextInputClassName} flex-1`}
          value={query}
          onChange={
            /** Searches all functions when leaving Last Used or Favorites. @param event - Actual search entry update. @returns Nothing. */
            (event) => {
              if (category < ALL_FUNCTION_CATEGORY) setCategory(ALL_FUNCTION_CATEGORY);
              setQuery(event.currentTarget.value);
              ResetRows();
            }
          }
          onKeyDown={
            /** Keeps source keyboard navigation in the search entry. @param event - Search key event. @returns Nothing. */
            (event) => HandleKey(event, true)
          }
        />
        <label className="flex shrink-0 items-center gap-1">
          <input
            type="checkbox"
            aria-description="Search and Sort functions by similarity"
            checked={similar}
            onChange={
              /** Chooses native weighted search. @param event - Similarity toggle. @returns Nothing. */
              (event) => {
                setSimilar(event.currentTarget.checked);
                ResetRows();
              }
            }
          />
          Similar
        </label>
      </div>
      <div className="flex items-center gap-3">
        <button
          type="button"
          aria-label="Insert Function into calculation sheet"
          data-office-tooltip="Insert Function into calculation sheet"
          className={officeToolbarButtonClassName}
          disabled={!entry || !insertState.enabled}
          onClick={
            /** Inserts the selected descriptor through the frame. @returns Nothing. */
            () => Activate(selected)
          }
        >
          <FormulaFunctions aria-hidden size={16} />
        </button>
        <select
          aria-label="Category"
          aria-description="Displays the available functions."
          className={`${officeTextInputClassName} flex-1`}
          value={category}
          onChange={
            /** Switches the source category selection. @param event - Native category change. @returns Nothing. */
            (event) => {
              const next = Number(event.currentTarget.value);
              if (next < ALL_FUNCTION_CATEGORY) setQuery("");
              setCategory(next);
              ResetRows();
            }
          }
        >
          {ScFunctionCategories.map(
            /** Lists original categories in sidebar widget order. @param title - Category name. @param index - Native position. @returns Category option. */
            (title, index) => (
              <option key={title} value={index}>
                {title}
              </option>
            ),
          )}
        </select>
      </div>
      <ul
        ref={tree}
        role="tree"
        aria-label="Function list"
        aria-activedescendant={selectedId}
        tabIndex={rows.length ? 0 : -1}
        className="min-h-24 max-h-64 overflow-auto rounded border border-slate-300 p-1"
        onKeyDown={
          /** Navigates the original catalog tree. @param event - Tree key event. @returns Nothing. */
          (event) => HandleKey(event, false)
        }
      >
        {rows.map(RenderRow)}
      </ul>
      <div className="min-h-28 whitespace-pre-wrap break-words" aria-label="Function description">
        {entry ? `${entry.name}:\n\n${entry.GetParamList(";")}\n\n${entry.description}` : null}
      </div>
      <button
        type="button"
        disabled
        data-office-tooltip="Go to Function's Help Page"
        className="justify-self-end rounded border border-slate-300 px-2 py-1 opacity-50"
      >
        Help
      </button>
    </div>
  );
}

/** Builds the source catalog tree for All and an ungrouped list for other categories. @param list - Ordered native descriptors. @param grouped - Whether to show category branches. @returns Root entries. */
function GetRows(list: readonly ScFuncDesc[], grouped: boolean): readonly FunctionRow[] {
  const leaves = list.map(
    /** Builds the original leaf identity. @param entry - Function descriptor. @returns Function tree leaf. */
    (entry): LeafRow => ({ key: "-function-" + entry.opcode, label: entry.name, function: entry }),
  );
  if (!grouped) return leaves;
  const groups = new Map<number, LeafRow[]>();
  for (const leaf of leaves) {
    const category = leaf.function.category;
    const entries = groups.get(category);
    if (entries) entries.push(leaf);
    else groups.set(category, [leaf]);
  }
  return Array.from(
    groups,
    /** Labels the source category grouping. @param group - Category and function rows. @returns Group tree row. */
    ([category, children]) => ({
      key: "-category-" + category,
      label: ScFunctionCategories[category + ALL_FUNCTION_CATEGORY] ?? "",
      children,
    }),
  );
}
