/** @fileoverview Projects the original Writer input window's controls and function menu. */
import { useLayoutEffect, useRef, useSyncExternalStore } from "react";
import { Check, FunctionSquare, X } from "lucide-react";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { getWriterSlotId } from "../../sdi/swriter";
import { UpdateFormulaRange } from "../../source/uibase/ribbar/inputwin";
import type { SwView } from "../../source/uibase/uiview/view";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";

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
}: Readonly<{ view: SwView; focusDocument: () => void }>): React.JSX.Element | null {
  const owner = view.GetInputWindow();
  const current = useSyncExternalStore(owner.Subscribe, owner.GetSnapshot, owner.GetSnapshot);
  const entry = useRef<HTMLInputElement>(null);
  const menu = useRef<HTMLDetailsElement>(null);
  const initial = current?.initial;
  useLayoutEffect(
    /** Focuses the original formula text field at the end of the draft. @returns Nothing. */ () => {
      if (!entry.current || initial === undefined) return;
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
      if (!input || current?.range === undefined) return;
      const { value, caret } = UpdateFormulaRange(
        input.value,
        input.selectionStart ?? 0,
        input.selectionEnd ?? 0,
        current.range,
      );
      input.value = value;
      input.focus();
      input.setSelectionRange(caret, caret);
    },
    [current],
  );
  if (!current) return null;

  /** Returns focus to the document and discards the edit. @returns Nothing. */
  function cancel(): void {
    owner.Close(true);
    focusDocument();
  }

  /** Dispatches the native formula item after removing the display prefix. @returns Nothing. */
  function apply(): void {
    const formula = (entry.current?.value ?? "").replace(/^ +| +$/gu, "").replace(/^=/u, "");
    view.Execute(WRITER_COMMAND_IDS.insertFormula, [
      new SfxStringItem(getWriterSlotId(WRITER_COMMAND_IDS.insertFormula), formula),
    ]);
    focusDocument();
  }

  /** Replaces the current input selection with a function or operator token. @param token - Original operator or function ID. @returns Nothing. */
  function insert(token: string): void {
    const input = entry.current;
    if (!input) return;
    input.setRangeText(token + " ", input.selectionStart ?? 0, input.selectionEnd ?? 0, "end");
    if (menu.current) menu.current.open = false;
    input.focus();
  }

  /** Renders one function menu entry. @param choice - Native display text and token. @returns Function button. */
  function renderChoice([label, token]: readonly [string, string]): React.JSX.Element {
    return (
      <button
        key={token}
        type="button"
        className="block w-full rounded px-2 py-1 text-left hover:bg-slate-100"
        onClick={/** Inserts the native token. @returns Nothing. */ () => insert(token)}
      >
        {label}
      </button>
    );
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
      <details ref={menu} className="relative">
        <summary
          title="Functions"
          aria-label="Functions"
          className="cursor-pointer rounded px-2 py-1"
        >
          <FunctionSquare aria-hidden="true" size={16} />
        </summary>
        <div className="absolute z-20 w-52 rounded border bg-white p-1 shadow">
          {functions.map(renderChoice)}
          {groups.map(
            /** Presents each native submenu group. @param group - Group label and commands. @returns Submenu. */ ([
              name,
              choices,
            ]) => (
              <details key={name} className="border-t px-2 py-1">
                <summary className="cursor-pointer">{name}</summary>
                {choices.map(renderChoice)}
              </details>
            ),
          )}
        </div>
      </details>
      <button
        title="Cancel"
        aria-label="Cancel"
        className="rounded p-1 hover:bg-slate-100"
        type="button"
        onClick={cancel}
      >
        <X aria-hidden="true" size={16} />
      </button>
      <button
        title="Apply"
        aria-label="Apply"
        className="rounded p-1 hover:bg-slate-100"
        type="submit"
      >
        <Check aria-hidden="true" size={16} />
      </button>
      <input
        ref={entry}
        aria-label="Formula Text"
        className="min-w-0 flex-1 rounded border px-2 py-1 font-mono"
      />
    </form>
  );
}
