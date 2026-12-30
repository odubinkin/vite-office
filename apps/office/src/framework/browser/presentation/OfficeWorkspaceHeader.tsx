/** @fileoverview Shared office workspace header extracted from Writer without changing title,menu or toolbar layout and styles. */
import { OfficeToolbar, type ToolbarDocumentFocus } from "./OfficeToolbar";
import { useId, useState, type ReactNode } from "react";
/** Suite resources and actual semantic actions injected into identical office chrome. */
export interface OfficeWorkspaceHeaderProps {
  readonly documentTitle: string;
  readonly onDocumentTitleChange: (title: string) => void;
  readonly titleLabel: string;
  readonly editTitleLabel: string;
  readonly subtitle: string;
  readonly standardToolbarLabel: string;
  readonly formattingToolbarLabel: string;
  readonly focusDocument?: ToolbarDocumentFocus | undefined;
  readonly menuBar: ReactNode;
  readonly toolbar: ReactNode;
  readonly formattingToolbar?: ReactNode;
}
/** Renders shared Writer/Calc title,adjacent menus and standard/formatting toolbar regions. @param props - Suite resources and controls. @returns Header. */
export function OfficeWorkspaceHeader({
  documentTitle,
  onDocumentTitleChange,
  titleLabel,
  editTitleLabel,
  subtitle,
  standardToolbarLabel,
  formattingToolbarLabel,
  focusDocument,
  menuBar,
  toolbar,
  formattingToolbar,
}: OfficeWorkspaceHeaderProps): React.JSX.Element {
  const editTitleDescriptionId = useId();
  const [isEditingTitle, setIsEditingTitle] = useState(false);
  const [draftTitle, setDraftTitle] = useState(documentTitle);
  /** Commits the normalized title draft and closes the inline editor. @returns Nothing. */
  function commitTitle(): void {
    const nextTitle = draftTitle.trim();
    if (nextTitle.length > 0 && nextTitle !== documentTitle) onDocumentTitleChange(nextTitle);
    setDraftTitle(nextTitle.length > 0 ? nextTitle : documentTitle);
    setIsEditingTitle(false);
  }

  return (
    <header className="relative z-50 shrink-0 border-b border-slate-200 bg-white">
      <div className="flex min-h-12 flex-wrap items-center gap-3 border-b border-slate-200 px-4 py-2 sm:px-5">
        <div className="min-w-0">
          <h1 className="m-0 text-sm font-bold leading-5">
            {isEditingTitle ? (
              <input
                aria-label={titleLabel}
                autoFocus
                className="w-full min-w-48 rounded border border-indigo-300 px-1 text-sm font-bold text-slate-950 outline-none ring-indigo-200 focus:ring-2"
                onBlur={commitTitle}
                onChange={
                  /** Retains the current title draft. @param event - Input change. @returns Nothing. */ (
                    event,
                  ) => setDraftTitle(event.target.value)
                }
                onKeyDown={
                  /** Commits the title when Enter blurs the editor. @param event - Keyboard input. @returns Nothing. */ (
                    event,
                  ) => {
                    if (event.key === "Enter") {
                      event.preventDefault();
                      event.currentTarget.blur();
                    }
                  }
                }
                type="text"
                value={draftTitle}
              />
            ) : (
              <button
                aria-describedby={editTitleDescriptionId}
                className="block max-w-full truncate text-left text-sm font-bold text-slate-950 hover:text-indigo-700"
                onClick={
                  /** Opens title editing with the current document title. @returns Nothing. */ () => {
                    setDraftTitle(documentTitle);
                    setIsEditingTitle(true);
                  }
                }
                type="button"
              >
                {documentTitle}
              </button>
            )}
          </h1>
          <span hidden id={editTitleDescriptionId}>
            {editTitleLabel}
          </span>
          <p className="text-[10px] font-semibold uppercase tracking-[0.16em] text-indigo-700">
            {subtitle}
          </p>
        </div>
        <div className="min-w-0 max-w-full">{menuBar}</div>
      </div>

      <OfficeToolbar
        focusDocument={focusDocument}
        label={standardToolbarLabel}
        className="flex min-h-9 min-w-0 items-center gap-0.5 border-b border-slate-200 px-2 py-0.5"
      >
        {toolbar}
      </OfficeToolbar>

      {formattingToolbar === undefined ? null : (
        <OfficeToolbar
          focusDocument={focusDocument}
          label={formattingToolbarLabel}
          className="flex min-h-9 min-w-0 items-center gap-1 border-b border-slate-200 bg-slate-50 px-2 py-0.5"
        >
          {formattingToolbar}
        </OfficeToolbar>
      )}
    </header>
  );
}
