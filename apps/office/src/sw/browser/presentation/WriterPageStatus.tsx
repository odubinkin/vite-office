/** @fileoverview Projects the native Writer page-number and bookmark status control. */
import { useState, type RefObject } from "react";
import { CommandPopupMenu } from "../../../framework/browser/presentation/CommandPopupMenu";
import {
  useBrowserCommandState,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import { SfxStringListItem } from "../../../svl/source/items/slstitm";
import type { SwView } from "../../source/uibase/uiview/view";
import { getWriterCommandResource } from "../../uiconfig/swriter/writer-command-resources";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { resolveWriterCommandArguments } from "./writer-command-presentation";
import { WriterWordCountStatus } from "./WriterWordCount";
import { queueWriterCursorReveal } from "./writer-cursor-reveal";

const pageStatus = WRITER_COMMAND_IDS.statePageNumber;

/** Renders the native page-status command and its original bookmark popup. @param props - Active Writer bindings and editing surface. @returns Page status control. */
export function WriterPageStatus({
  view,
  editingHost,
  commandSource,
}: Readonly<{
  view: SwView;
  editingHost: RefObject<HTMLElement | null>;
  commandSource: BrowserCommandSource;
}>): React.JSX.Element | null {
  const state = useBrowserCommandState(commandSource, pageStatus);
  const [menu, setMenu] = useState<{ x: number; y: number }>();
  if (!(state.value instanceof SfxStringListItem)) return null;
  const [label, tooltip] = state.value.GetList();
  const shell = view.GetWrtShell();
  const marks = shell.GetDoc().GetIDocumentMarkAccess();
  return (
    <>
      <button
        aria-haspopup={menu ? "menu" : "dialog"}
        className="rounded px-1 text-left hover:bg-white/10 focus-visible:outline"
        disabled={!state.enabled}
        title={tooltip}
        type="button"
        onClick={
          /** Opens the original Go to Page command from its status slot. @returns Nothing. */ () => {
            commandSource.Execute(pageStatus);
          }
        }
        onContextMenu={
          /** Opens the original document-ordered bookmark list. @param event - Physical context-menu request. @returns Nothing. */ (
            event,
          ) => {
            if (!marks.GetBookmarks().length) return;
            event.preventDefault();
            setMenu({ x: event.clientX, y: event.clientY });
          }
        }
      >
        {label}
      </button>
      <WriterWordCountStatus commandSource={commandSource} />
      {menu && (
        <CommandPopupMenu
          ariaLabel="Bookmarks"
          position={menu}
          commandSource={commandSource}
          getCommandResource={getWriterCommandResource}
          resolveArguments={resolveWriterCommandArguments}
          items={marks.GetBookmarkNames().map(
            /** Builds the native bookmark list in mark-index order. @param name - Document bookmark. @returns Popup item. */ (
              name,
            ) => ({
              kind: "local",
              id: name,
              label: name,
              semantics: "action",
              activate:
                /** Moves the cursor to the valid bookmark start and reveals it. @returns Nothing. */ () => {
                  const mark = marks.FindMark(name);
                  if (!mark || shell.GetDoc().GetIDocumentMarkAccess() !== marks) return;
                  shell.SetCursor(mark.GetMarkStart());
                  requestAnimationFrame(
                    /** Returns focus to the view after the popup closes and scrolls to the cursor. @returns Nothing. */ () => {
                      editingHost.current?.focus({ preventScroll: true });
                      queueWriterCursorReveal(editingHost);
                    },
                  );
                },
            }),
          )}
          onClose={
            /** Dismisses this page status popup. @returns Nothing. */ () => setMenu(undefined)
          }
        />
      )}
    </>
  );
}
