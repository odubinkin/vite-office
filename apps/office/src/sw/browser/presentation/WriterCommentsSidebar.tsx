/** @fileoverview Browser comment cards registered with the view's native annotation manager. */
import { useLayoutEffect, useRef } from "react";
import { Color } from "../../../tools/inc/color";
import { InsertRedlineAuthor } from "../../source/core/doc/docredln";
import { authorColors } from "./writer-redline-projection";
import {
  focusPopupEntry,
  popupDestination,
  popupKeyTarget,
} from "../../../framework/browser/presentation/menu-popup-navigation";
import type { SwFormatField } from "../../inc/fmtfld";
import { RES_TXTATR_ANNOTATION } from "../../inc/hintids";
import { layoutCommentThreads } from "./writer-comment-layout";
import { SwPosition } from "../../source/core/crsr/pam";
import type { SwView } from "../../source/uibase/uiview/view";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { useToolboxPopup } from "../../../svx/browser/tbxctrls/use-toolbox-popup";
import { writerDeleteAuthorLabel } from "./writer-command-presentation";
import { WriterCommentEditor } from "./writer-comment-editor";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";

/** Draws the light document variant of SwAnnotationWin's 16 by 18 menu image. @param props - Comment metadata. @param props.author - Annotation author. @returns Native spin-down button image. */
function CommentActionImage({ author }: { readonly author: string }) {
  const image = useRef<HTMLSpanElement>(null);
  useLayoutEffect(
    /** Registers the author only when the annotation is mounted. @returns Nothing. */
    () => {
      const element = image.current;
      if (!element) return;
      const index = InsertRedlineAuthor(author);
      const anchor = new Color(
        parseInt((authorColors[index % authorColors.length] as string).slice(1), 16),
      );
      const dark = new Color(anchor);
      dark.IncreaseLuminance(150);
      anchor.IncreaseLuminance(200);
      /** Converts the VCL color to a CSS paint. @param c - Native color. @returns CSS RGB value. */
      function rgb(c: Color) {
        return `rgb(${c.GetRed()} ${c.GetGreen()} ${c.GetBlue()})`;
      }
      element.style.backgroundImage = `linear-gradient(${rgb(anchor)}, ${rgb(dark)})`;
      element.style.borderColor = rgb(dark.IsDark() ? anchor : dark);
      element.style.color = dark.IsDark() ? "white" : "black";
    },
    [author],
  );
  return (
    <span ref={image} aria-hidden="true" className="grid h-[18px] w-4 place-items-center border">
      <svg width="8" height="8" viewBox="0 0 8 8">
        <path fill="currentColor" d="M0 1h6L3 4z" />
      </svg>
    </span>
  );
}

/** One anchored comment card and its mounted editor. @param props - Field and owning view. @returns Comment card. */
function WriterCommentCard({
  format,
  view,
  focusDocument,
  visible,
  threadResolved,
}: {
  readonly format: SwFormatField;
  readonly focusDocument: () => void;
  readonly view: SwView;
  readonly visible: boolean;
  readonly threadResolved: boolean;
}) {
  const card = useRef<HTMLElement>(null);
  const input = useRef<HTMLDivElement>(null);
  const editor = useRef<WriterCommentEditor | null>(null);
  const localization = useBrowserLocalization();
  const { ref: menu, open, toggle, close } = useToolboxPopup('[role="menu"]');
  const pressedItem = useRef<EventTarget | null>(null);
  const actionHelp = localization.GetText(
    "writer.comments.actionsDescription",
    "Activate this button to open a list of actions which can be performed on this comment and other comments",
  );
  const field = format.GetField();
  const data = field.GetData();
  const documentReadOnly = view.GetWrtShell().GetViewOptions().IsReadonly();
  const noteLabel = localization.GetText("writer.comments.comment", "Comment");
  const manager = view.GetPostItMgr();
  const readOnly = manager.IsReadOnlyOrProtected(format);
  /** Lets the view's manager activate this anchored comment. @returns Nothing. */
  function activate(): void {
    manager.SetActiveSidebarWin(format);
  }
  /** Dispatches a card action in its annotation shell and returns input to Writer. @param command - Command from the menu. @returns Nothing. */
  function execute(command: string): void {
    close();
    activate();
    const result = view.Execute(command);
    if (
      command === WRITER_COMMAND_IDS.replyComment &&
      result.status === "executed" &&
      result.value === true
    )
      return;
    manager.ClearActiveField();
    focusDocument();
  }
  useLayoutEffect(
    /** Binds this mounted text surface to its native field, edit document and comment window. @returns Release callback. */ () => {
      if (!input.current) return;
      const current = new WriterCommentEditor(
        field,
        input.current,
        view,
        /** Invalidates the active note formatting state. @returns Nothing. */ () =>
          view.GetPostItMgr().SelectionChanged(format),
      );
      editor.current = current;
      const release = view.GetPostItMgr().RegisterSidebarWin(format, {
        editor: current.getImpl(),
        view: current.GetSearchView(),
        /** Applies the shell request through the comment document and its history. @param items - Prepared edit items. @param wholeNote - Whether formatting covers the full comment. @returns Whether changed. */ ApplyAttributes(
          items,
          wholeNote,
        ) {
          return current.ApplyAttributes(items, wholeNote);
        },
        /** Selects the entire annotation. @returns Nothing. */ SelectAll() {
          current.SelectAll();
        },
        /** Makes a continued match visible when a browser dialog owns focus. @returns Nothing. */ SearchHighlight() {
          current.MakeVisible();
        },
        /** Reveals the matched note in the browser. @returns Nothing. */ MakeVisible() {
          current.MakeVisible();
        },
        /** Checks whether this comment owns browser focus. @returns Whether focused. */ HasFocus() {
          return card.current?.contains(card.current.ownerDocument.activeElement) ?? false;
        },
        GrabFocusToDocument: focusDocument,
        /** Builds the localized quotation for a newly inserted reply. @returns Owned reply text. */ CreateReplyText() {
          const label = localization.GetText("writer.comments.replyTo", "Reply to $1");
          return current.CreateReplyText(
            label.replace(
              "$1",
              /** Substitutes the parent author literally. @returns Parent author. */
              () => field.GetData().author,
            ),
          );
        },
        /** Positions a new reply after its quotation. @returns Nothing. */ PlaceCursorAtEnd() {
          current.PlaceCursorAtEnd();
        },
        /** Publishes the original resolution change through annotation history. @param value - Whether resolved. @returns Nothing. */ SetResolved(
          value,
        ) {
          current.SetResolved(value);
        },
      });
      return /** Releases the anchored editor before its text surface unmounts. @returns Nothing. */ () => {
        release();
        editor.current = null;
        current.Dispose();
      };
    },
    [field, focusDocument, format, localization, view],
  );
  useLayoutEffect(
    /** Completes pending annotation focus after a hidden card is shown. @returns Nothing. */ () => {
      if (visible) view.GetPostItMgr().SidebarWinShown(format);
    },
    [format, view, visible],
  );
  useLayoutEffect(
    /** Synchronizes this note after Writer undoes or redoes an edit. @returns Nothing. */ () =>
      editor.current?.SyncContent(),
  );
  return (
    <article
      ref={card}
      hidden={!visible}
      className="rounded border border-amber-300 bg-amber-50 p-2"
    >
      <div className="mb-1 flex items-start justify-between gap-2">
        <div>
          {data.author && <div className="text-sm font-medium text-slate-800">{data.author}</div>}
          {field.IsResolved() && (
            <div className="text-xs text-slate-600">
              {localization.GetText("writer.comments.resolved", "Resolved")}
            </div>
          )}
        </div>
        {!documentReadOnly && (
          <details ref={menu}>
            <summary
              aria-label={localization.GetText("writer.comments.actions", "Actions")}
              aria-description={actionHelp}
              data-office-tooltip={actionHelp}
              aria-haspopup="menu"
              aria-expanded={open}
              onMouseDown={
                /** Opens on the primary press as MenuButton::MouseButtonDown does. @param event - Mouse press. @returns Nothing. */
                (event) => {
                  if (event.button !== 0) return;
                  event.preventDefault();
                  pressedItem.current = null;
                  event.currentTarget.focus({ preventScroll: true });
                  toggle();
                }
              }
              onKeyDown={
                /** Handles the VCL MenuButton shortcuts on key down. @param event - Trigger key. @returns Nothing. */
                (event) => {
                  if (event.key === "Tab") {
                    event.preventDefault();
                    event.stopPropagation();
                    input.current?.focus({ preventScroll: true });
                    return;
                  }
                  if (
                    (event.key === "ArrowDown" && event.altKey) ||
                    ((event.key === "Enter" || event.key === " ") &&
                      !event.altKey &&
                      !event.ctrlKey &&
                      !event.metaKey &&
                      !event.shiftKey)
                  ) {
                    event.preventDefault();
                    event.stopPropagation();
                    toggle();
                  }
                }
              }
              className="grid h-[22px] w-5 cursor-pointer list-none place-items-center rounded hover:bg-amber-100"
              onClick={
                /** Opens and closes the comment action popup. @param event - Summary activation. @returns Nothing. */
                (event) => {
                  event.preventDefault();
                  if (event.detail === 0) toggle();
                }
              }
            >
              <CommentActionImage author={data.author} />
            </summary>
            {open && (
              <div
                role="menu"
                tabIndex={-1}
                onMouseMove={
                  /** Moves the keyboard highlight along with the pointer. @param event - Device movement. @returns Nothing. */
                  (event) => {
                    const entry = popupKeyTarget(event.currentTarget, event.target as HTMLElement);
                    if (entry && entry !== entry.ownerDocument.activeElement)
                      focusPopupEntry(event.currentTarget, entry);
                  }
                }
                onMouseDown={
                  /** Records direct clicks so their browser click event executes only once. @param event - Popup press. @returns Nothing. */
                  (event) => {
                    pressedItem.current = event.target;
                  }
                }
                onMouseUp={
                  /** MenuFloatingWindow also selects on release after dragging from the trigger or a sibling. @param event - Popup release. @returns Nothing. */
                  (event) => {
                    const pressed = pressedItem.current;
                    pressedItem.current = null;
                    if (event.button === 0 && event.target !== pressed)
                      popupKeyTarget(event.currentTarget, event.target as HTMLElement)?.click();
                  }
                }
                onKeyDown={
                  /** Routes keys to the mounted comment menu without sending them to the document. @param event - Popup key. @returns Nothing. */
                  (event) => {
                    event.stopPropagation();
                    const panel = event.currentTarget;
                    const current = popupKeyTarget(panel, event.target as HTMLElement);
                    if (["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) {
                      event.preventDefault();
                      const next = popupDestination(panel, event.key, current);
                      if (next) focusPopupEntry(panel, next);
                    } else if (
                      event.key === "Escape" ||
                      (event.ctrlKey && event.key === "F6") ||
                      (event.key === "Enter" && !current)
                    ) {
                      event.preventDefault();
                      close(true);
                    } else if (event.key === " " || event.key === "Tab") event.preventDefault();
                  }
                }
                ref={
                  /** Places the mounted menu above the editor and other sidebars. @param panel - Popup element. @returns Nothing. */
                  (panel) => {
                    if (!panel?.showPopover) return;
                    panel.popover = "manual";
                    panel.showPopover();
                  }
                }
                className="inset-auto z-50 m-0 min-w-32 rounded border border-slate-300 bg-white p-1 shadow-lg"
              >
                {!readOnly && (
                  <>
                    <button
                      role="menuitem"
                      tabIndex={-1}
                      type="button"
                      className="w-full rounded px-2 py-1 text-left text-sm hover:bg-slate-100 focus:bg-slate-100"
                      onClick={
                        /** Opens a reply to this comment. @returns Nothing. */
                        () => execute(WRITER_COMMAND_IDS.replyComment)
                      }
                    >
                      {localization.GetText("writer.comments.reply", "Reply")}
                    </button>
                    <hr className="my-1 border-slate-200" />
                  </>
                )}
                <button
                  role="menuitem"
                  tabIndex={-1}
                  type="button"
                  className="w-full rounded px-2 py-1 text-left text-sm hover:bg-slate-100 focus:bg-slate-100"
                  onClick={
                    /** Toggles resolution of the selected comment. @returns Nothing. */
                    () => execute(WRITER_COMMAND_IDS.resolveComment)
                  }
                >
                  {field.IsResolved()
                    ? localization.GetText("writer.comments.unresolve", "Unresolve")
                    : localization.GetText("writer.comments.resolve", "Resolve")}
                </button>
                <button
                  role="menuitem"
                  tabIndex={-1}
                  type="button"
                  className="w-full rounded px-2 py-1 text-left text-sm hover:bg-slate-100 focus:bg-slate-100"
                  onClick={
                    /** Toggles resolution of the selected thread. @returns Nothing. */
                    () => execute(WRITER_COMMAND_IDS.resolveCommentThread)
                  }
                >
                  {threadResolved
                    ? localization.GetText("writer.comments.unresolveThread", "Unresolve Thread")
                    : localization.GetText("writer.comments.resolveThread", "Resolve Thread")}
                </button>
                {!readOnly && !manager.IsRootNote(format) && (
                  <button
                    role="menuitem"
                    tabIndex={-1}
                    type="button"
                    className="w-full rounded px-2 py-1 text-left text-sm hover:bg-slate-100 focus:bg-slate-100"
                    onClick={
                      /** Promotes this reply to a top-level comment. @returns Nothing. */
                      () => execute(WRITER_COMMAND_IDS.promoteComment)
                    }
                  >
                    {localization.GetText("writer.comments.promote", "Promote Comment")}
                  </button>
                )}
                {(
                  [
                    [
                      WRITER_COMMAND_IDS.deleteComment,
                      localization.GetText("writer.comments.delete", "Delete Comment"),
                    ],
                    [
                      WRITER_COMMAND_IDS.deleteCommentThread,
                      localization.GetText("writer.comments.deleteThread", "Delete Comment Thread"),
                    ],
                    [
                      WRITER_COMMAND_IDS.deleteAuthor,
                      writerDeleteAuthorLabel(localization, data.author),
                    ],
                    [
                      WRITER_COMMAND_IDS.deleteAllNotes,
                      localization.GetText("writer.comments.deleteAll", "Delete All Comments"),
                    ],
                  ] as const
                ).map(
                  /** Renders native deletion actions in popup order. @param action - Command and its localized label. @returns Menu button. */
                  ([command, label]) =>
                    readOnly && command === WRITER_COMMAND_IDS.deleteComment ? null : (
                      <button
                        role="menuitem"
                        tabIndex={-1}
                        key={command}
                        type="button"
                        className="w-full rounded px-2 py-1 text-left text-sm hover:bg-slate-100 focus:bg-slate-100"
                        onClick={
                          /** Dispatches this deletion command. @returns Nothing. */
                          () => execute(command)
                        }
                      >
                        {label}
                      </button>
                    ),
                )}
                <button
                  role="menuitem"
                  tabIndex={-1}
                  type="button"
                  className="w-full rounded px-2 py-1 text-left text-sm hover:bg-slate-100 focus:bg-slate-100"
                  onClick={
                    /** Opens Character formatting for all annotations. @returns Nothing. */
                    () => execute(WRITER_COMMAND_IDS.formatAllNotes)
                  }
                >
                  {localization.GetText("writer.comments.formatAll", "Format All Comments…")}
                </button>
              </div>
            )}
          </details>
        )}
      </div>
      <div
        ref={input}
        aria-label={data.author ? `${noteLabel} — ${data.author}` : noteLabel}
        className="min-h-16 w-full whitespace-pre-wrap break-words rounded border border-transparent bg-transparent p-1 text-sm text-slate-900 outline-offset-1 focus:border-amber-400"
        data-writer-editing-host="annotation"
        role="textbox"
        aria-multiline="true"
        aria-readonly={readOnly}
        contentEditable={!readOnly}
        tabIndex={0}
        onFocus={activate}
        onKeyDown={
          /** Switches comments or returns after the last adjacent annotation point. @param event - Sidebar key. @returns Nothing. */ (
            event,
          ) => {
            if (
              event.nativeEvent.isComposing ||
              (event.key !== "Escape" &&
                !((event.ctrlKey || event.metaKey) && ["PageUp", "PageDown"].includes(event.key)))
            ) {
              editor.current?.HandleKeyDown(event.nativeEvent);
              return;
            }
            if (event.altKey && event.key !== "Escape") {
              event.preventDefault();
              event.stopPropagation();
              manager.SwitchToPostIt(format, event.key === "PageDown");
              return;
            }
            const hint = format.GetTextField();
            const node = hint?.GetTextNode();
            if (!hint || !node) return;
            event.preventDefault();
            event.stopPropagation();
            const hints = node.GetpSwpHints();
            let offset = hint.GetStart() + 1;
            while (hints?.GetTextAttrForCharAt(offset, RES_TXTATR_ANNOTATION)) offset++;
            const position = new SwPosition(node, offset);
            try {
              view.GetPostItMgr().ClearActiveField();
              view.GetWrtShell().SetCursor(position);
              focusDocument();
            } finally {
              position.Dispose();
            }
          }
        }
        onBlur={
          /** Captures the final caret when focus moves to the modeless search dialog. @returns Nothing. */ () =>
            editor.current?.ReadSelection()
        }
        onSelect={
          /** Captures user selection for Find and Replace. @returns Nothing. */ () =>
            editor.current?.ReadSelection()
        }
      />
    </article>
  );
}

/** Renders the mounted comments in model order. @param props - Workbench-owned sidebar inputs. @returns Sidebar. */
export function WriterCommentsSidebar({
  comments,
  view,
  focusDocument,
}: {
  readonly comments: readonly SwFormatField[];
  readonly view: SwView;
  readonly focusDocument: () => void;
}): React.JSX.Element {
  const manager = view.GetPostItMgr();
  const sidebar = useRef<HTMLElement>(null);
  const threads = manager.GetThreads(comments);
  useLayoutEffect(
    /** Repositions threads after Writer pagination and annotation content changes. @returns Observer cleanup. */ () => {
      const lane = sidebar.current;
      if (!lane || lane.hidden) return;
      return layoutCommentThreads(lane, threads);
    },
    [threads],
  );
  return (
    <aside
      ref={sidebar}
      aria-label="Comments"
      hidden={
        !comments.some(
          /** Leaves the comment column out of layout if no card is shown. @param format - Comment field. @returns Whether visible. */
          (format) => manager.IsVisible(format),
        )
      }
      className="relative w-64 shrink-0 self-stretch"
    >
      {threads.map(
        /** Keeps consecutive follow windows in one visual thread. @param thread - Ordered annotation fields. @returns Thread cards. */
        (thread) => {
          const resolved = thread.every(
            /** Reads the resolution of a thread member. @param format - Anchored field. @returns Whether resolved. */
            (format) => format.GetField().IsResolved(),
          );
          return (
            <div
              data-writer-comment-thread=""
              className="absolute inset-x-2 overflow-y-auto"
              key={thread[0]?.GetField().GetPostItId()}
            >
              {thread.map(
                /** Mounts the annotation editor for the original anchored field. @param format - Actual field format. @returns Note. */
                (format) => (
                  <WriterCommentCard
                    key={format.GetField().GetPostItId()}
                    format={format}
                    view={view}
                    focusDocument={focusDocument}
                    visible={manager.IsVisible(format)}
                    threadResolved={resolved}
                  />
                ),
              )}
            </div>
          );
        },
      )}
    </aside>
  );
}
