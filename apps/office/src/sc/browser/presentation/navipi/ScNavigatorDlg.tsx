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
import { ScContentTree, type NavigatorSettings } from "./ScContentTree";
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
  const [settings, setSettings] = useState<NavigatorSettings>({ expanded: [], root: "Sheets" });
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
    <div className="flex w-60 max-w-full flex-col gap-2 p-2 text-sm">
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
      {!scenarios && (
        <ScContentTree
          settings={settings}
          change={setSettings}
          categories={[
            {
              label: "Sheets",
              image: sheetsImage,
              entries: sheets.map(
                /** Projects a sheet. @param sheet - Native sheet. @returns Contents entry. */ (
                  sheet,
                ) => ({
                  label: sheet.name,
                  current: view.CurrentTabForData() === sheet.tab,
                  activate: /** Visits the destination tab. @returns Nothing. */ () =>
                    goToSheet(sheet.destination),
                }),
              ),
            },
            {
              label: "Range names",
              image: namesImage,
              entries: GetAreaNames(doc, sheets).map(
                /** Projects a scoped name. @param name - Display name. @returns Contents entry. */ (
                  name,
                ) => ({
                  label: name,
                  activate: /** Visits the range. @returns Nothing. */ () => goToName(name),
                }),
              ),
            },
            {
              label: "Linked areas",
              image: linksImage,
              entries: GetLinkNames(doc).map(
                /** Projects a source area. @param link - Area link. @returns Contents entry. */ (
                  link,
                ) => ({
                  label: link.GetSource(),
                  title: link.GetFile(),
                  activate: /** Visits the destination range. @returns Nothing. */ () =>
                    goToName(FormatNameReference(doc, link.GetDestArea(), ScRefFlags.RANGE_ABS_3D)),
                }),
              ),
            },
            {
              label: "Comments",
              image: notesImage,
              entries: GetNoteStrings(doc).map(
                /** Projects a comment. @param note - Note owner. @returns Contents entry. */ (
                  note,
                ) => ({
                  label: note.mpNote.GetText().replaceAll("\n", " "),
                  activate: /** Opens the original comment. @returns Nothing. */ () =>
                    goToNote(note),
                }),
              ),
            },
          ]}
        />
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
