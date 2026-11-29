/** @fileoverview Calc's sheet surface beside its Sfx Sidebar child and above the status bar. */
import type { ReactNode } from "react";
import { SidebarDeck } from "../../../sfx2/browser/presentation/SidebarDeck";
import {
  type BrowserCommandSource,
  useBrowserCommandState,
} from "../../../framework/browser/presentation/command-surface";
import type { CalcSheetWorkflows } from "../workflows/calc-sheet-workflows";
import { NumberFormatPropertyPanel } from "../sidebar/NumberFormatPropertyPanel";
import { NAVIGATOR_COMMAND, SIDEBAR_COMMAND } from "../workflows/calc-sidebar";
import { ScNavigatorDlg } from "./navipi/ScNavigatorDlg";

/** Lays out the existing sheet and right-docked, initially collapsed Properties child.
 * @param props - Mounted Calc sheet and frame owners.
 * @param props.children - Grid and sheet tabs.
 * @param props.commandSource - Current Sfx frame.
 * @param props.sheetWorkflows - Worksheet dialog and view owner.
 * @param props.focusDocument - Returns focus to the document.
 * @returns Sheet, sidebar and status chrome.
 */
export function CalcSheetDock({
  children,
  commandSource,
  sheetWorkflows,
  focusDocument,
}: {
  readonly children: ReactNode;
  readonly commandSource: BrowserCommandSource;
  readonly sheetWorkflows: CalcSheetWorkflows;
  readonly focusDocument: () => void;
}): React.JSX.Element {
  const sidebar = useBrowserCommandState(commandSource, SIDEBAR_COMMAND);
  const navigator = useBrowserCommandState(commandSource, NAVIGATOR_COMMAND);
  const controller = sheetWorkflows.controller;
  const objectShell = controller.shell;
  return (
    <>
      <div className="grid min-h-0 min-w-0 flex-1 grid-rows-[minmax(0,1fr)_auto] overflow-hidden lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[minmax(0,1fr)]">
        <div className="flex min-h-0 min-w-0 flex-col">{children}</div>
        <div className="flex min-h-0 min-w-0 justify-end">
          <div className={sidebar.checked ? "contents" : undefined} hidden={!sidebar.checked}>
            <SidebarDeck
              ariaLabel="Calc properties sidebar"
              title="Properties"
              initiallyOpen={false}
              focusDocument={focusDocument}
            >
              <NumberFormatPropertyPanel {...{ commandSource, objectShell, focusDocument }} />
            </SidebarDeck>
          </div>
          <aside
            aria-label="Calc Navigator"
            hidden={!navigator.checked}
            className="overflow-auto border-l border-slate-300 bg-slate-50 text-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-300 px-2 py-1">
              <span>Navigator</span>
              <button
                type="button"
                aria-label="Close Navigator"
                onClick={
                  /** Closes Navigator and returns focus to the document. @returns Nothing. */ () => {
                    commandSource.Execute(NAVIGATOR_COMMAND);
                    focusDocument();
                  }
                }
              >
                ×
              </button>
            </div>
            <ScNavigatorDlg
              visible={!!navigator.checked}
              controller={controller}
              source={commandSource}
              focusDocument={focusDocument}
              confirmDelete={
                /** Requests the original Navigator deletion question. @param name - Selected scenario. @returns Nothing. */ (
                  name,
                ) => sheetWorkflows.ConfirmScenarioDeletion(name)
              }
            />
          </aside>
        </div>
      </div>
      <div
        role="status"
        aria-label="Calc status bar"
        className="flex shrink-0 items-center gap-5 border-t border-slate-700 bg-slate-950 px-4 py-2 text-xs text-slate-300"
      >
        <span>
          Sheet {controller.viewData.GetTabNumber() + 1} of{" "}
          {objectShell.GetDocument().GetTableCount()}
        </span>
        <span>{controller.Address()}</span>
        <span className="ml-auto">{controller.error || "Ready"}</span>
      </div>
    </>
  );
}
