/** @fileoverview Calc Navigator content and scenario views for the active workbook. */
import { useState } from "react";
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import {
  type BrowserCommandSource,
  useBrowserCommandState,
} from "../../../../framework/browser/presentation/command-surface";
import { UpdateEntries } from "../../../source/ui/navipi/scenwnd";
import type { CalcViewController } from "../../controller/calc-view-controller";
import { ScScenarioWindow } from "./ScScenarioWindow";

/** Switches between native workbook contents and the active scenario list. @param props - Active view and Sfx bindings. @returns Navigator panel. */
export function ScNavigatorDlg({
  controller,
  source,
  focusDocument,
  confirmDelete,
}: {
  readonly controller: CalcViewController;
  readonly source: BrowserCommandSource;
  readonly focusDocument: () => void;
  readonly confirmDelete: (name: string) => void;
}): React.JSX.Element {
  const [scenarios, setScenarios] = useState(false);
  const state = useBrowserCommandState(source, ".uno:SelectScenario");
  const view = controller.viewData;
  const doc = view.GetDocument();
  const sheets: { tab: number; destination: number; name: string }[] = [];
  let base = 0;
  for (let tab = 0; tab < doc.GetTableCount(); tab++) {
    const table = doc.FetchTable(tab);
    if (!table) continue;
    if (!table.IsScenario()) base = tab;
    sheets.push({ tab, destination: base, name: text(table.GetName()) });
  }

  /** Visits the selected sheet through the existing Calc view. @param tab - Sheet number. @returns Nothing. */
  function goToSheet(tab: number): void {
    controller.SelectTab(tab);
    focusDocument();
  }

  return (
    <div className="flex w-60 flex-col gap-2 p-2 text-sm">
      <div role="toolbar" aria-label="Navigator tools">
        <button
          type="button"
          aria-pressed={scenarios}
          className="rounded px-2 py-1 hover:bg-slate-200 aria-pressed:bg-slate-200"
          onClick={
            /** Switches native list mode. @returns Nothing. */ () => setScenarios(!scenarios)
          }
        >
          Scenarios
        </button>
      </div>
      {scenarios ? (
        <ScScenarioWindow
          key={JSON.stringify([view.CurrentTabForData(), state.value])}
          state={UpdateEntries(state.value)}
          source={source}
          confirmDelete={confirmDelete}
        />
      ) : (
        <details open>
          <summary>Sheets</summary>
          <ul className="pl-3">
            {sheets.map(
              /** Projects a sheet in the contents list. @param sheet - Native sheet. @returns Sheet row. */ (
                sheet,
              ) => (
                <li key={sheet.name}>
                  <button
                    type="button"
                    aria-current={view.CurrentTabForData() === sheet.tab ? "location" : undefined}
                    className="w-full rounded px-2 py-1 text-left hover:bg-slate-200"
                    onDoubleClick={
                      /** Activates the selected sheet. @returns Nothing. */ () =>
                        goToSheet(sheet.destination)
                    }
                    onKeyDown={
                      /** Opens a contents entry with Return. @param event - Row key. @returns Nothing. */ (
                        event,
                      ) => {
                        if (event.key !== "Enter") return;
                        event.preventDefault();
                        goToSheet(sheet.destination);
                      }
                    }
                  >
                    {sheet.name}
                  </button>
                </li>
              ),
            )}
          </ul>
        </details>
      )}
      <select
        aria-label="Navigator document"
        className="w-full rounded border border-slate-300 px-2 py-1"
      >
        <option>{controller.shell.GetTitle()} (active)</option>
      </select>
    </div>
  );
}
