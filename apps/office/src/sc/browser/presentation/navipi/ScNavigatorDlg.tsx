/** @fileoverview Calc Navigator content and scenario views for the active workbook. */
import { glyph } from "../../../../framework/browser/presentation/colibre-icon";
import { officeToolbarButtonClassName } from "../../../../framework/browser/presentation/office-control-styles";
import scenariosImage from "../../../../icon-themes/colibre_svg/cmd/sc_thesaurus.svg";
import sheetsImage from "../../../../icon-themes/colibre_svg/cmd/sc_show.svg";
import namesImage from "../../../../icon-themes/colibre_svg/cmd/sc_label.svg";
import linksImage from "../../../../icon-themes/colibre_svg/cmd/sc_insertbookmark.svg";
import notesImage from "../../../../icon-themes/colibre_svg/cmd/sc_shownote.svg";
import { useState } from "react";
import { flushSync } from "react-dom";
import {
  GetAreaNames,
  GetLinkNames,
  GetNoteStrings,
  GetTableNames,
} from "../../../source/ui/navipi/content";
import { ScRefFlags } from "../../../inc/address";
import { FormatNameReference } from "../../../source/ui/namedlg/namedefdlg";
import type { NoteEntry } from "../../../inc/postit";
import {
  type BrowserCommandSource,
  useBrowserCommandState,
} from "../../../../framework/browser/presentation/command-surface";
import { UpdateEntries } from "../../../source/ui/navipi/scenwnd";
import type { CalcViewController } from "../../controller/calc-view-controller";
import { ScScenarioWindow } from "./ScScenarioWindow";

// navigatorpanel.ui uses sc/res/na07, mapped to sc_thesaurus by Colibre.
const ScenariosIcon = glyph(scenariosImage);

/** Switches between native workbook contents and the active scenario list. @param props - Active view and Sfx bindings. @returns Navigator panel. */
export function ScNavigatorDlg({
  controller,
  source,
  visible,
  focusDocument,
  confirmDelete,
}: {
  readonly controller: CalcViewController;
  readonly source: BrowserCommandSource;
  readonly visible: boolean;
  readonly focusDocument: () => void;
  readonly confirmDelete: (name: string) => void;
}): React.JSX.Element | null {
  const [scenarios, setScenarios] = useState(false);
  const state = useBrowserCommandState(source, ".uno:SelectScenario");
  if (!visible) return null;
  const view = controller.viewData;
  const doc = view.GetDocument();
  const sheets = GetTableNames(doc);

  /** Visits the original named scope through the existing name box owner. @param name - Display name and optional sheet scope. @returns Nothing. */
  function goToName(name: string): void {
    controller.ChangeAddress(name);
    if (controller.GoToAddress()) focusDocument();
  }

  /** Visits the comment cell, toggles visibility, and starts native editing. @param note - Original Navigator comment. @returns Nothing. */
  function goToNote({ maPos, mpNote }: NoteEntry): void {
    const selected = flushSync(
      /** Completes cursor focus and caption visibility before the text editor takes ownership. @returns Whether the target cell was reached. */ () => {
        controller.SelectTab(maPos.Tab());
        if (
          controller.Position().Tab() !== maPos.Tab() ||
          !controller.Select(maPos.Col(), maPos.Row())
        )
          return false;
        controller.shell.GetDocFunc().ShowNote(maPos, !mpNote.IsCaptionShown());
        return true;
      },
    );
    if (selected) controller.GetViewShell().noteEditor.Open(controller.shell, maPos);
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
          aria-label="Scenarios"
          title="Scenarios"
          aria-description="Displays all available scenarios. Double-click a name to apply that scenario."
          data-active={scenarios}
          className={officeToolbarButtonClassName}
          onClick={
            /** Switches native list mode. @returns Nothing. */ () => setScenarios(!scenarios)
          }
        >
          <ScenariosIcon aria-hidden size={16} />
        </button>
      </div>
      {scenarios && (
        <ScScenarioWindow
          key={JSON.stringify([view.CurrentTabForData(), state.value])}
          state={UpdateEntries(state.value)}
          source={source}
          confirmDelete={confirmDelete}
        />
      )}
      <details open hidden={scenarios}>
        <summary>
          <img
            className="me-1 inline align-text-bottom"
            src={sheetsImage}
            width={16}
            height={16}
            alt=""
            draggable={false}
          />
          Sheets
        </summary>
        <ul className="pl-3">
          {sheets.map(
            /** Projects a sheet in the contents list. @param sheet - Native sheet. @returns Sheet row. */ (
              sheet,
            ) => (
              <NavigatorEntry
                key={sheet.tab}
                current={view.CurrentTabForData() === sheet.tab}
                label={sheet.name}
                activate={
                  /** Opens the original destination tab. @returns Nothing. */ () =>
                    goToSheet(sheet.destination)
                }
              />
            ),
          )}
        </ul>
      </details>
      <details open hidden={scenarios}>
        <summary>
          <img
            className="me-1 inline align-text-bottom"
            src={namesImage}
            width={16}
            height={16}
            alt=""
            draggable={false}
          />
          Range names
        </summary>
        <ul className="pl-3">
          {GetAreaNames(doc, sheets).map(
            /** Projects a scoped range name. @param name - Original label. @returns Scope row. */ (
              name,
            ) => (
              <NavigatorEntry
                key={name}
                label={name}
                activate={
                  /** Visits the referenced cells. @returns Nothing. */ () => goToName(name)
                }
              />
            ),
          )}
        </ul>
      </details>
      <details open hidden={scenarios}>
        <summary>
          <img
            className="me-1 inline align-text-bottom"
            src={linksImage}
            width={16}
            height={16}
            alt=""
            draggable={false}
          />
          Linked areas
        </summary>
        <ul className="pl-3">
          {GetLinkNames(doc).map(
            /** Projects each original source area and displays its file as the entry help. @param link - Area link. @param index - Manager position. @returns Navigator row. */
            (link, index) => (
              <NavigatorEntry
                key={JSON.stringify([link.GetFile(), link.GetSource(), index])}
                label={link.GetSource()}
                title={link.GetFile()}
                activate={
                  /** Selects the native destination range through the existing address owner. @returns Nothing. */
                  () =>
                    goToName(FormatNameReference(doc, link.GetDestArea(), ScRefFlags.RANGE_ABS_3D))
                }
              />
            ),
          )}
        </ul>
      </details>
      <details open hidden={scenarios}>
        <summary>
          <img
            className="me-1 inline align-text-bottom"
            src={notesImage}
            width={16}
            height={16}
            alt=""
            draggable={false}
          />
          Comments
        </summary>
        <ul className="pl-3">
          {GetNoteStrings(doc).map(
            /** Projects the original comment preview. @param note - Native note owner. @returns Comment row. */ (
              note,
            ) => (
              <NavigatorEntry
                key={note.maPos.GetVars().join(":")}
                label={note.mpNote.GetText().replaceAll("\n", " ")}
                activate={
                  /** Opens the original comment cell. @returns Nothing. */ () => goToNote(note)
                }
              />
            ),
          )}
        </ul>
      </details>
      <select
        aria-label="Navigator document"
        className="w-full rounded border border-slate-300 px-2 py-1"
      >
        <option>{controller.shell.GetTitle()} (active)</option>
      </select>
    </div>
  );
}

/** Activates a native contents row on double-click or Return. @param props - Native label and navigation callback. @returns Navigator list entry. */
function NavigatorEntry({
  label,
  current,
  title,
  activate,
}: {
  readonly label: string;
  readonly current?: boolean;
  readonly title?: string;
  readonly activate: () => void;
}): React.JSX.Element {
  return (
    <li>
      <button
        type="button"
        aria-current={current ? "location" : undefined}
        title={title}
        className="w-full rounded px-2 py-1 text-left hover:bg-slate-200"
        onDoubleClick={activate}
        onKeyDown={
          /** Activates a contents entry on Return. @param event - Row key. @returns Nothing. */ (
            event,
          ) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            activate();
          }
        }
      >
        {label}
      </button>
    </li>
  );
}
