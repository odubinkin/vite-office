/** @fileoverview Presents the Writer frame family of the native StyleListDeck. */
import { useRef, useState, type KeyboardEvent } from "react";
import { RectangleHorizontal } from "lucide-react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import {
  useBrowserCommandState,
  type BrowserCommandSurfaceProps,
} from "../../../framework/browser/presentation/command-surface";
import { SwGetPoolIdFromName } from "../../inc/SwGetPoolIdFromName";
import { SwStyleNameMapper } from "../../source/core/doc/SwStyleNameMapper";
import { frameStyleCommand } from "../../source/uibase/app/docst";
import type { SwDocShell } from "../../source/uibase/app/docsh";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";

/** Binds the frame family list to native document style names and original StyleApply arguments. @param props - Document and command binding. @returns Writer's Styles deck content. */
export function WriterFrameStylesPanel({
  objectShell,
  commandSource,
  focusDocument,
}: Pick<BrowserCommandSurfaceProps, "commandSource"> & {
  readonly objectShell: SwDocShell;
  readonly focusDocument: () => void;
}): React.JSX.Element {
  const list = useRef<HTMLSelectElement>(null);
  const [selection, setSelection] = useState<{ current: string; name: string }>();
  const localization = useBrowserLocalization();
  const frameStyles = localization.GetText("writer.styles.frame-family", "Frame Styles");
  const doc = objectShell.GetDoc();
  const shell = objectShell.GetWrtShell();
  const frame = shell?.GetSelectedFlyFrame();
  const state = useBrowserCommandState(commandSource, frameStyleCommand);
  const current = typeof state.value === "string" ? state.value : "";
  const names = new Set(SwStyleNameMapper.GetFrameFormatUINameArray());
  for (const style of doc.GetFrameFormats())
    if (style !== doc.GetDfltFrameFormat() && !style.IsAuto()) names.add(style.GetName());
  const sorted = [...names].sort(new Intl.Collator(doc.GetLocale()).compare);
  const selected = selection?.current === current ? selection.name : current;

  /** Runs the original named family request for the selected row. @param name - Selected UI label. @returns Nothing. */
  function apply(name: string): void {
    if (!state.enabled || !frame || shell?.GetViewOptions().IsReadonly() || !names.has(name))
      return;
    setSelection(undefined);
    commandSource.Execute(WRITER_COMMAND_IDS.styleApply, {
      Style: SwStyleNameMapper.FillProgName(name, SwGetPoolIdFromName.FrmFmt),
      FamilyName: "FrameStyles",
    });
  }

  /** Activates a style by keyboard and returns Escape to the Writer document. @param event - List key event. @returns Nothing. */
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
      <div
        className="flex border-b border-slate-200 pb-1"
        role="toolbar"
        aria-label="Style families"
      >
        <button
          type="button"
          aria-label={frameStyles}
          aria-pressed
          disabled={!state.enabled}
          onClick={
            /** Enters the current frame family list. @returns Nothing. */ () =>
              list.current?.focus()
          }
          title={frameStyles}
          className="grid size-7 place-items-center rounded bg-indigo-100 text-indigo-800"
        >
          <RectangleHorizontal aria-hidden size={16} />
        </button>
      </div>
      <select
        aria-label={frameStyles}
        ref={list}
        disabled={!state.enabled}
        className="w-full rounded border border-slate-300 p-1 text-sm"
        size={Math.min(12, sorted.length)}
        value={selected}
        onChange={
          /** Selects a native row without applying it. @param event - List selection. @returns Nothing. */
          (event) => setSelection({ current, name: event.currentTarget.value })
        }
        onDoubleClick={
          /** Activates the selected original style row. @param event - Double click. @returns Nothing. */
          (event) => apply(event.currentTarget.value)
        }
        onKeyDown={handleListKey}
      >
        {sorted.map(
          /** Presents an original frame-style display name. @param name - Native UI label. @returns Style row. */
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
