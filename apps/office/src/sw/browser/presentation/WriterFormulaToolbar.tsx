/** @fileoverview Projects the original Writer input window's controls and function menu. */
import { useLayoutEffect, useRef, useState, useSyncExternalStore } from "react";
import {
  openFormulaDropdown,
  FormulaFunctions,
  FormulaCancel,
  FormulaAccept,
} from "../../../framework/browser/presentation/formula-bar-controls";
import {
  CommandPopupMenu,
  type PopupMenuItemPlacement,
} from "../../../framework/browser/presentation/CommandPopupMenu";
import type { BrowserCommandSource } from "../../../framework/browser/presentation/command-surface";
import { officeToolbarButtonClassName } from "../../../framework/browser/presentation/office-control-styles";
import { getWriterCommandResource } from "../../uiconfig/swriter/writer-command-resources";
import { resolveWriterCommandArguments } from "./writer-command-presentation";
import { UpdateFormulaRange } from "../../source/uibase/ribbar/inputwin";
import type { SwView } from "../../source/uibase/uiview/view";

const functions = [
  ["Sum", "sum"],
  ["Round", "round"],
  ["Square Root", "sqrt"],
  ["Power", "pow"],
] as const;
const groups = [
  [
    "Operators",
    [
      ["List Separator", "|"],
      ["Equal", "eq"],
      ["Not Equal", "neq"],
      ["Less Than or Equal", "leq"],
      ["Greater Than or Equal", "geq"],
      ["Less", "l"],
      ["Greater", "g"],
      null,
      ["Boolean Or", "or"],
      ["Boolean Xor", "xor"],
      ["Boolean And", "and"],
      ["Boolean Not", "not"],
    ],
  ],
  [
    "Statistical Functions",
    [
      ["Mean", "mean"],
      ["Minimum", "min"],
      ["Maximum", "max"],
      ["Count", "count"],
      ["Product", "product"],
    ],
  ],
  [
    "Functions",
    [
      ["Sine", "sin"],
      ["Cosine", "cos"],
      ["Tangent", "tag"],
      ["Arcsine", "asin"],
      ["Arccosine", "acos"],
      ["Arctangent", "atan"],
      null,
      ["Abs", "abs"],
      ["Sign", "sign"],
      ["Int", "int"],
    ],
  ],
] as const;

/** Shows the modeless formula toolbar alongside the editor. @param props - Actual Writer view and document focus boundary. @returns Toolbar or no open child. */
export function WriterFormulaToolbar({
  view,
  focusDocument,
  commandSource,
}: Readonly<{
  commandSource: BrowserCommandSource;
  view: SwView;
  focusDocument: () => void;
}>): React.JSX.Element | null {
  const owner = view.GetInputWindow();
  const current = useSyncExternalStore(owner.Subscribe, owner.GetSnapshot, owner.GetSnapshot);
  const entry = useRef<HTMLInputElement>(null);
  const initial = current?.initial;
  const range = current?.range;
  useLayoutEffect(
    /** Focuses the original formula text field at the end of the draft. @returns Nothing. */ () => {
      if (initial === undefined || !entry.current) return;
      const input = entry.current;
      input.value = initial;
      input.focus();
      input.setSelectionRange(initial.length, initial.length);
    },
    [initial],
  );
  useLayoutEffect(
    /** Replaces the current angle-bracket reference as table selection changes. @returns Nothing. */ () => {
      const input = entry.current;
      if (!input || range === undefined) return;
      const { value, caret } = UpdateFormulaRange(
        input.value,
        input.selectionStart ?? 0,
        input.selectionEnd ?? 0,
        range,
      );
      input.value = value;
      owner.SetDraft(value);
      input.focus();
      input.setSelectionRange(caret, caret);
    },
    [owner, range],
  );
  if (!current) return null;

  /** Returns focus to the document and discards the edit. @returns Nothing. */
  function cancel(): void {
    owner.Close(true);
    focusDocument();
  }

  /** Dispatches the native formula item after removing the display prefix. @returns Nothing. */
  function apply(): void {
    owner.ApplyFormula();
    focusDocument();
  }

  /** Replaces the current input selection with a function or operator token. @param token - Original operator or function ID. @returns Nothing. */
  function insert(token: string): void {
    const input = entry.current;
    if (!input) return;
    input.setRangeText(token + " ", input.selectionStart ?? 0, input.selectionEnd ?? 0, "end");
    owner.SetDraft(input.value);
    input.focus();
  }

  return (
    <form
      role="toolbar"
      aria-label="Formula Tool Bar"
      className="flex items-center gap-1 border-b bg-white px-2 py-1 text-sm"
      onSubmit={
        /** Applies the current formula on Enter. @param event - Form submission. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          apply();
        }
      }
      onKeyDown={
        /** Implements the native apply and cancel keys. @param event - Toolbar key. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape" && event.key !== "F2") return;
          event.preventDefault();
          event.stopPropagation();
          if (event.key === "Escape") cancel();
          else apply();
        }
      }
    >
      <input
        aria-label="Formula Type"
        readOnly
        value={current.position}
        className="w-24 rounded border px-2 py-1"
      />
      <FormulaMenu commandSource={commandSource} entry={entry} insert={insert} />
      <button
        data-office-tooltip="Cancel"
        aria-label="Cancel"
        className={officeToolbarButtonClassName}
        type="button"
        onClick={cancel}
      >
        <FormulaCancel />
      </button>
      <button
        data-office-tooltip="Apply"
        aria-label="Apply"
        className={officeToolbarButtonClassName}
        type="submit"
      >
        <FormulaAccept />
      </button>
      <input
        ref={entry}
        aria-label="Formula Text"
        onChange={
          /** Tracks the edited entry in the target cell preview. @param event - Native entry edit. @returns Nothing. */ (
            event,
          ) => owner.SetDraft(event.currentTarget.value)
        }
        className="min-w-0 flex-1 rounded border px-2 py-1 font-mono"
      />
    </form>
  );
}

/** Keeps the function popup lifetime scoped to the active formula edit. @param props - Edit selection and menu bindings. @param props.commandSource - Frame bindings. @param props.entry - Formula input. @param props.insert - Token insertion. @returns Dropdown and active menu. */
function FormulaMenu({
  commandSource,
  entry,
  insert,
}: Readonly<{
  commandSource: BrowserCommandSource;
  entry: React.RefObject<HTMLInputElement | null>;
  insert: (token: string) => void;
}>): React.JSX.Element {
  const [menu, setMenu] = useState<{ x: number; y: number }>();
  /** Maps an inputwinmenu.ui item to its original formula token. @param choice - Caption and token, or a separator. @returns Menu placement. */
  function choiceItem(choice: readonly [string, string] | null): PopupMenuItemPlacement {
    if (!choice) return { kind: "separator" };
    const [label, id] = choice;
    return {
      kind: "local",
      id,
      label,
      semantics: "action",
      activate: /** Inserts the selected function. @returns Nothing. */ () => insert(id),
    };
  }

  return (
    <div className="flex shrink-0">
      <button
        type="button"
        className={
          officeToolbarButtonClassName +
          " relative pr-1 after:absolute after:right-0.5 after:border-x-[3px] after:border-t-4 after:border-x-transparent"
        }
        aria-label="Functions"
        data-office-tooltip="Functions"
        aria-haspopup="menu"
        aria-expanded={menu !== undefined}
        onKeyDown={openFormulaDropdown}
        onMouseDown={
          /** Keeps the input selection while opening the popup. @param event - Pointer press. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            event.stopPropagation();
          }
        }
        onClick={
          /** Anchors the native dropdown at the toolbar button. @param event - Trigger activation. @returns Nothing. */ (
            event,
          ) => {
            const rect = event.currentTarget.getBoundingClientRect();
            entry.current?.focus({ preventScroll: true });
            setMenu(menu ? undefined : { x: rect.left, y: rect.bottom });
          }
        }
      >
        <FormulaFunctions />
      </button>
      {menu && (
        <CommandPopupMenu
          ariaLabel="Formula functions"
          position={menu}
          commandSource={commandSource}
          getCommandResource={getWriterCommandResource}
          resolveArguments={resolveWriterCommandArguments}
          items={[
            ...functions.map(choiceItem),
            ...groups.map(
              /** Projects nested function groups. @param group - Caption and entries. @returns Submenu. */ ([
                label,
                choices,
              ]): PopupMenuItemPlacement => ({
                kind: "submenu",
                id: label,
                label,
                items: choices.map(choiceItem),
              }),
            ),
          ]}
          onClose={
            /** Releases only the function menu. @returns Nothing. */ () => setMenu(undefined)
          }
        />
      )}
    </div>
  );
}
