/** @fileoverview Browser controls for the native Calc Navigator scenario window. */
import { useState } from "react";
import { CommandPopupMenu } from "../../../../framework/browser/presentation/CommandPopupMenu";
import type { BrowserCommandSource } from "../../../../framework/browser/presentation/command-surface";
import type { ScScenarioWindowState } from "../../../source/ui/navipi/scenwnd";
import { getCalcPopupCommandResource } from "../../../uiconfig/scalc/menubar/menubar";

/** Projects the original scenario list and read-only comment. @param props - Native slot state and active bindings. @returns Navigator scenario mode. */
export function ScScenarioWindow({
  state,
  source,
  confirmDelete,
}: {
  readonly state: ScScenarioWindowState;
  readonly source: BrowserCommandSource;
  readonly confirmDelete: (name: string) => void;
}): React.JSX.Element {
  const [name, setName] = useState("");
  const [popup, setPopup] = useState<{ x: number; y: number }>();
  const selected = state.entries.find(
    /** Resolves the current native list selection. @param entry - Scenario descriptor. @returns Whether selected. */ (
      entry,
    ) => entry.name === name,
  );

  /** Applies an original scenario by name. @param value - Selected scenario name. @returns Nothing. */
  function apply(value: string): void {
    if (value) source.Execute(".uno:SelectScenario", { Name: value });
  }

  return (
    <>
      <select
        size={6}
        aria-label="Available scenarios"
        className="min-h-24 w-full rounded border border-slate-300 px-2 py-1"
        value={name}
        onChange={
          /** Displays the selected comment. @param event - List selection. @returns Nothing. */ (
            event,
          ) => setName(event.currentTarget.value)
        }
        onDoubleClick={
          /** Applies the selected scenario. @param event - List activation. @returns Nothing. */ (
            event,
          ) => apply(event.currentTarget.value)
        }
        onKeyDown={
          /** Activates the selected scenario with the native Return binding. @param event - List key. @returns Nothing. */ (
            event,
          ) => {
            if (event.key !== "Enter" && event.key !== "Delete") return;
            event.preventDefault();
            const value = event.currentTarget.value;
            if (event.key === "Enter") apply(value);
            else if (value) confirmDelete(value);
          }
        }
        onContextMenu={
          /** Shows scenario properties for the selected unprotected item. @param event - Context event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            const sourceName =
              event.target instanceof HTMLOptionElement ? event.target.value : name;
            const entry = state.entries.find(
              /** Resolves the option under the native context event. @param option - Scenario entry. @returns Whether targeted. */ (
                option,
              ) => option.name === sourceName,
            );
            if (!entry || entry.protected) return;
            setName(entry.name);
            event.currentTarget.focus();
            const bounds = event.currentTarget.getBoundingClientRect();
            setPopup({ x: event.clientX || bounds.left, y: event.clientY || bounds.top });
          }
        }
      >
        {state.entries.map(
          /** Renders one native scenario entry. @param entry - Scenario descriptor. @returns List option. */ (
            entry,
          ) => (
            <option key={entry.name} value={entry.name}>
              {entry.name}
            </option>
          ),
        )}
      </select>
      <textarea
        aria-label="Scenario comment"
        className="w-full resize-none rounded border border-slate-300 px-2 py-1"
        rows={3}
        readOnly
        value={selected?.comment ?? state.comment}
      />
      {popup && selected && !selected.protected && (
        <CommandPopupMenu
          ariaLabel="Scenario context menu"
          commandSource={source}
          items={[
            {
              kind: "local",
              id: "delete",
              label: "Delete",
              semantics: "action",
              activate:
                /** Requests confirmation for the selected scenario. @returns Nothing. */ () =>
                  confirmDelete(selected.name),
            },
            {
              kind: "local",
              id: "edit",
              label: "Properties...",
              semantics: "action",
              activate:
                /** Invokes native scenario properties for the selected row. @returns Nothing. */ () => {
                  source.Execute(".uno:EditScenario", { ScenarioName: selected.name });
                },
            },
          ]}
          position={popup}
          getCommandResource={getCalcPopupCommandResource}
          resolveArguments={
            /** Local handlers own their typed request. @returns Undefined. */ () => undefined
          }
          onClose={
            /** Hides the scenario context menu. @returns Nothing. */ () => setPopup(undefined)
          }
        />
      )}
    </>
  );
}
