/** @fileoverview Presents the implemented Writer families of the native StyleListDeck. */
import { useRef, useState, type KeyboardEvent } from "react";
import { FilePlus, ListOrdered, Pilcrow, RectangleHorizontal, RefreshCw } from "lucide-react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import {
  useBrowserCommandState,
  type BrowserCommandSurfaceProps,
} from "../../../framework/browser/presentation/command-surface";
import { SfxStyleFamily as Family } from "../../../svl/inc/style-values";
import { SwGetPoolIdFromName as Pool } from "../../inc/SwGetPoolIdFromName";
import { GetParagraphListStyleNames } from "../../source/core/doc/poolfmt-num";
import { SwStyleNameMapper } from "../../source/core/doc/SwStyleNameMapper";
import {
  frameStyleCommand,
  listStyleCommand,
  noListStyle,
  paragraphStyleCommand,
} from "../../source/uibase/app/docst";
import type { SwView } from "../../source/uibase/uiview/view";
import { WRITER_COMMAND_IDS as commands } from "../../uiconfig/swriter/menubar/menubar-commands";
import { getWriterCommandResource } from "../../uiconfig/swriter/writer-command-resources";

const families = [
  {
    id: Family.Para,
    uno: "ParagraphStyles",
    pool: Pool.TxtColl,
    icon: Pilcrow,
    label: "Paragraph Styles",
  },
  {
    id: Family.Frame,
    uno: "FrameStyles",
    pool: Pool.FrmFmt,
    icon: RectangleHorizontal,
    label: "Frame Styles",
  },
  {
    id: Family.Pseudo,
    uno: "NumberingStyles",
    pool: Pool.NumRule,
    icon: ListOrdered,
    label: "List Styles",
  },
] as const;

/** Binds the style lists to native family state and original StyleApply arguments. @param props - View and command bindings. @returns Writer's Styles deck content. */
export function WriterStylesPanel({
  view,
  paragraphNames,
  commandSource,
  focusDocument,
}: Pick<BrowserCommandSurfaceProps, "commandSource"> & {
  readonly view: SwView;
  readonly paragraphNames: readonly string[];
  readonly focusDocument: () => void;
}): React.JSX.Element {
  const list = useRef<HTMLSelectElement>(null);
  const [selection, setSelection] = useState<{ family: Family; current: string; name: string }>();
  const localization = useBrowserLocalization();
  const doc = view.GetDocShell().GetDoc();
  const shell = view.GetWrtShell();
  const frame = shell.GetSelectedFlyFrame();
  const paragraphState = useBrowserCommandState(commandSource, paragraphStyleCommand);
  const frameState = useBrowserCommandState(commandSource, frameStyleCommand);
  const listState = useBrowserCommandState(commandSource, listStyleCommand);
  const newStyleState = useBrowserCommandState(commandSource, commands.styleNewByExample);
  const updateStyleState = useBrowserCommandState(commandSource, commands.styleUpdateByExample);
  const states = {
    [Family.Para]: paragraphState,
    [Family.Frame]: frameState,
    [Family.Pseudo]: listState,
  };
  const requested = view.GetStylesFamily();
  const family =
    families.find(
      /** Preserves the chosen available family. @param entry - Family resource. @returns Whether selected. */
      (entry) => entry.id === requested && states[entry.id].enabled,
    ) ?? families[0];
  const state = states[family.id];
  const current = typeof state.value === "string" ? state.value : "";
  const names = new Set(
    family.id === Family.Para
      ? paragraphNames
      : family.id === Family.Pseudo
        ? [noListStyle, ...GetParagraphListStyleNames(doc)]
        : SwStyleNameMapper.GetFrameFormatUINameArray(),
  );
  if (family.id === Family.Frame)
    for (const style of doc.GetFrameFormats())
      if (style !== doc.GetDfltFrameFormat() && !style.IsAuto()) names.add(style.GetName());
  const sorted = [...names].sort(new Intl.Collator(doc.GetLocale()).compare);
  const highlighted =
    selection?.family === family.id && selection.current === current
      ? selection.name
      : current || (family.id === Family.Pseudo ? noListStyle : "");
  const selected = names.has(highlighted) ? highlighted : "";
  const writable = !shell.GetViewOptions().IsReadonly() && !shell.HasReadonlyTableSelection();

  /** Runs the original named family request for the selected row. @param name - Selected UI label. @returns Nothing. */
  function apply(name: string): void {
    if (
      !state.enabled ||
      !writable ||
      (family.id === Family.Frame ? !frame : !!frame) ||
      !names.has(name)
    )
      return;
    setSelection(undefined);
    commandSource.Execute(commands.styleApply, {
      Style: SwStyleNameMapper.FillProgName(name, family.pool),
      FamilyName: family.uno,
    });
  }

  /** Activates a style by keyboard and returns Escape to the document. @param event - List key event. @returns Nothing. */
  function handleListKey(event: KeyboardEvent<HTMLSelectElement>): void {
    if (event.key === "Enter") {
      event.preventDefault();
      apply(event.currentTarget.value);
    } else if (event.key === "Escape") {
      event.preventDefault();
      focusDocument();
    }
  }

  return (
    <div className="grid gap-2 py-2">
      <div className="flex justify-between border-b border-slate-200 pb-1">
        <div className="flex" role="toolbar" aria-label="Style families">
          {families.map(
            /** Renders an original available family in source order. @param entry - Family definition. @returns Family button. */
            (entry) => {
              const active = family.id === entry.id;
              const label = localization.GetText("writer.styles." + entry.uno, entry.label);
              return (
                <button
                  key={entry.id}
                  type="button"
                  aria-label={label}
                  aria-pressed={active}
                  disabled={!states[entry.id].enabled}
                  onClick={
                    /** Selects a family or enters its current list. @returns Nothing. */ () => {
                      if (active) list.current?.focus();
                      else {
                        setSelection(undefined);
                        view.SetStylesFamily(entry.id);
                      }
                    }
                  }
                  title={label}
                  className={`grid size-7 place-items-center rounded ${active ? "bg-indigo-100 text-indigo-800" : "hover:bg-slate-100"}`}
                >
                  <entry.icon aria-hidden size={16} />
                </button>
              );
            },
          )}
        </div>
        {family.id === Family.Para && (
          <div className="flex" role="toolbar" aria-label="Style actions">
            {(
              [
                [commands.styleNewByExample, newStyleState, FilePlus],
                [commands.styleUpdateByExample, updateStyleState, RefreshCw],
              ] as const
            ).map(
              /** Binds the original selection-based style tools. @param entry - Command, live state and icon. @returns Style action button. */
              ([id, commandState, Icon]) => {
                const { label } = getWriterCommandResource(id);
                return (
                  <button
                    key={id}
                    type="button"
                    aria-label={label}
                    title={label}
                    disabled={!writable || !!frame || !commandState.enabled}
                    className="grid size-7 place-items-center rounded hover:bg-slate-100 disabled:opacity-50"
                    onClick={
                      /** Uses the document-shell style action. @returns Nothing. */ () => {
                        commandSource.Execute(id);
                      }
                    }
                  >
                    <Icon aria-hidden size={16} />
                  </button>
                );
              },
            )}
          </div>
        )}
      </div>
      <select
        aria-label={localization.GetText("writer.styles." + family.uno, family.label)}
        ref={list}
        className="w-full rounded border border-slate-300 p-1 text-sm"
        size={Math.min(12, sorted.length)}
        value={selected}
        onChange={
          /** Selects a row without applying it. @param event - List selection. @returns Nothing. */
          (event) => setSelection({ family: family.id, current, name: event.currentTarget.value })
        }
        onDoubleClick={
          /** Activates the selected original style row. @param event - Double click. @returns Nothing. */
          (event) => apply(event.currentTarget.value)
        }
        onKeyDown={handleListKey}
      >
        <option hidden value="" />
        {sorted.map(
          /** Presents an original style display name. @param name - Native UI label. @returns Style row. */
          (name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ),
        )}
      </select>
    </div>
  );
}
