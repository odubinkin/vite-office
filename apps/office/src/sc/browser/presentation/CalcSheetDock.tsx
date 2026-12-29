/** @fileoverview Calc's sheet surface beside its Sfx Sidebar child and above the status bar. */
import { getBrowserShortcut } from "../../../framework/browser/accelerators/keymapping";
import type { ReactNode } from "react";
import functionsImage from "../../../icon-themes/colibre_svg/cmd/lc_dbviewfunctions.svg";
import closeImage from "../../../icon-themes/colibre_svg/vcl/res/closedoc.svg";
import { SidebarDeck } from "../../../sfx2/browser/presentation/SidebarDeck";
import {
  type BrowserCommandSource,
  useBrowserCommandState,
} from "../../../framework/browser/presentation/command-surface";
import type { CalcSheetWorkflows } from "../workflows/calc-sheet-workflows";
import { NumberFormatPropertyPanel } from "../sidebar/NumberFormatPropertyPanel";
import { ScFunctionWin } from "../sidebar/ScFunctionWin";
import {
  FUNCTION_BOX_COMMAND,
  NAVIGATOR_COMMAND,
  SIDEBAR_COMMAND,
} from "../workflows/calc-sidebar";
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
  const functions = useBrowserCommandState(commandSource, FUNCTION_BOX_COMMAND);
  const controller = sheetWorkflows.controller;
  const objectShell = controller.shell;

  /** Releases Navigator focus to the same grid for both keyboard and pointer dismissal. @returns Nothing. */
  function closeNavigator(): void {
    commandSource.Execute(NAVIGATOR_COMMAND);
    focusDocument();
  }

  return (
    <>
      <div className="calc-sheet-dock grid min-h-0 min-w-0 flex-1 grid-rows-[minmax(min(45%,10rem),1fr)_auto] overflow-hidden lg:grid-cols-[minmax(0,1fr)_auto] lg:grid-rows-[minmax(0,1fr)]">
        <div className="flex min-h-0 min-w-0 flex-col">{children}</div>
        <div className="calc-sheet-tools flex min-h-0 min-w-0 justify-end">
          <div className={sidebar.checked ? "contents" : undefined} hidden={!sidebar.checked}>
            <SidebarDeck
              ariaLabel="Calc properties sidebar"
              title="Properties"
              activation={{
                state: sheetWorkflows.sidebar.deck,
                /** Routes the native rail activation through the same sidebar child. @param state - Selected deck and visibility. @returns Nothing. */
                change: (state) => sheetWorkflows.sidebar.SetDeck(state),
              }}
              alternateDeck={{
                title: "Functions",
                ariaLabel: "Calc Functions sidebar",
                icon: functionsImage,
                retain: true,
                children: (
                  <ScFunctionWin
                    options={controller.scModule.GetAppOptions()}
                    source={commandSource}
                    focusRequest={
                      functions.checked && typeof functions.value === "number" ? functions.value : 0
                    }
                    recordFunction={
                      /** Updates original function history before applying the selected descriptor. @param entry - Native function. @returns Nothing. */
                      (entry) => controller.scModule.InsertEntryToLRUList(entry.opcode)
                    }
                    focusDocument={focusDocument}
                  />
                ),
              }}
              focusDocument={focusDocument}
            >
              <NumberFormatPropertyPanel {...{ commandSource, objectShell, focusDocument }} />
            </SidebarDeck>
          </div>
          <aside
            aria-label="Calc Navigator"
            hidden={!navigator.checked}
            onKeyDown={
              /** Handles F5 before the workspace loses the focused child. @param event - Navigator key. @returns Nothing. */
              (event) => {
                if (
                  event.defaultPrevented ||
                  event.nativeEvent.isComposing ||
                  getBrowserShortcut(event) !== "F5"
                )
                  return;
                event.preventDefault();
                closeNavigator();
              }
            }
            className="overflow-auto border-l border-slate-300 bg-slate-50 text-slate-900"
          >
            <div className="flex items-center justify-between border-b border-slate-300 px-2 py-1">
              <span>Navigator</span>
              <button
                type="button"
                aria-label="Close Navigator"
                title="Close Navigator"
                className="grid size-7 place-items-center rounded hover:bg-slate-200"
                onClick={closeNavigator}
              >
                <img src={closeImage} width={8} height={8} alt="" draggable={false} />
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
    </>
  );
}
