/** @fileoverview Presents the section Indents and Background pages from formatsectiondialog.ui. */
import { useId, useRef, useState, type ReactNode } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import { writerColorFromPrimitive, writerColorValue } from "../../source/core/attr/swatrset";
import type { SectionLayoutOptions } from "../../source/core/docnode/ndsect-update";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Converts the visible brush to the RGB form accepted by the browser color control. @param background - Current brush color. @returns Opaque RGB for the picker. */
function pickerColor(background: string): string {
  if (background === "transparent") return "#ffffff";
  return writerColorValue(writerColorFromPrimitive(background, "transparent").GetRGBColor());
}

/** Edits a section format inside the outer Edit Sections transaction. @param props - Original format, Writer metric, preview width and completion callbacks. @returns Section options dialog. */
export function WriterSectionOptionsDialog({
  options,
  unit,
  pageWidth,
  section,
  onCancel,
  onSubmit,
}: Readonly<{
  options: SectionLayoutOptions;
  unit: FieldUnit;
  pageWidth: number;
  section?: Readonly<{ content: ReactNode; valid: boolean }>;
  onCancel: () => void;
  onSubmit: (options: SectionLayoutOptions) => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const id = useId();
  const pageIds = section
    ? (["section", "indents", "background"] as const)
    : (["indents", "background"] as const);
  const [page, setPage] = useState<"section" | "indents" | "background">(pageIds[0]);
  const labels = {
    section: localization.GetText("writer.sections.section", "Section"),
    indents: localization.GetText("writer.sections.indents", "Indents"),
    background: localization.GetText("writer.sections.background", "Background"),
  };
  const [draft, setDraft] = useState(options);
  const [resetKey, setResetKey] = useState(0);
  const tabs = useRef<Partial<Record<typeof page, HTMLButtonElement>>>({});
  const title = section
    ? localization.GetText("writer.sections.insert-title", "Insert Section")
    : localization.GetText("writer.sections.options", "Options");
  const maximum = Math.round((99.99 * 1440) / 2.54);

  /** Restores the current tab to its state on entry to this dialog. @returns Nothing. */
  function reset(): void {
    if (page === "indents") {
      setDraft({ ...draft, before: options.before, after: options.after });
      setResetKey(resetKey + 1);
    } else if (page === "background") setDraft({ ...draft, background: options.background });
  }

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-writer-modal="true"
      className="fixed inset-0 z-[51] grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Returns to the outer draft on Escape. @param event - Native key. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-lg bg-white"
        onSubmit={
          /** Accepts the represented page values in the outer draft. @param event - Native submit event. @returns Nothing. */
          (event) => {
            event.preventDefault();
            if (!section || section.valid) onSubmit(draft);
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onCancel} />
        <div className="writer-dialog-content flex gap-4">
          <div
            role="tablist"
            aria-orientation="vertical"
            className="grid shrink-0 content-start gap-1"
          >
            {pageIds.map(
              /** Provides vertical notebook navigation for each supported page. @param tab - Tab identity. @returns Accessible tab. */
              (tab) => (
                <button
                  key={tab}
                  type="button"
                  role="tab"
                  id={`${id}-${tab}`}
                  aria-controls={`${id}-${tab}-panel`}
                  aria-selected={tab === page}
                  tabIndex={tab === page ? 0 : -1}
                  className="writer-dialog-secondary text-left aria-selected:bg-slate-200"
                  ref={
                    /** Retains the tab focus target. @param button - Mounted tab. @returns Nothing. */
                    (button) => {
                      if (button) tabs.current[tab] = button;
                    }
                  }
                  onClick={
                    /** Activates the selected page. @returns Nothing. */
                    () => setPage(tab)
                  }
                  onKeyDown={
                    /** Moves focus within the vertical notebook. @param event - Key event. @returns Nothing. */
                    (event) => {
                      const current = pageIds.findIndex(
                        /** Locates the active notebook tab. @param id - Tab identity. @returns Whether this is the pressed tab. */
                        (id) => id === tab,
                      );
                      const next =
                        event.key === "Home"
                          ? pageIds[0]
                          : event.key === "End"
                            ? pageIds.at(-1)
                            : event.key === "ArrowDown"
                              ? pageIds[(current + 1) % pageIds.length]
                              : event.key === "ArrowUp"
                                ? pageIds[(current + pageIds.length - 1) % pageIds.length]
                                : undefined;
                      if (!next) return;
                      event.preventDefault();
                      setPage(next);
                      tabs.current[next]?.focus();
                    }
                  }
                >
                  {labels[tab]}
                </button>
              ),
            )}
          </div>
          {section && (
            <div
              id={`${id}-section-panel`}
              role="tabpanel"
              aria-labelledby={`${id}-section`}
              hidden={page !== "section"}
              className="min-w-0 flex-1"
            >
              {section.content}
            </div>
          )}
          <div
            id={`${id}-indents-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-indents`}
            hidden={page !== "indents"}
            className="min-w-0 flex-1"
          >
            {(["before", "after"] as const).map(
              /** Binds the original metric fields to the format draft. @param side - Section side. @returns Labeled metric field. */
              (side) => {
                const label =
                  side === "before"
                    ? localization.GetText("writer.sections.before", "Before section")
                    : localization.GetText("writer.sections.after", "After section");
                return (
                  <label key={side} className="mb-2 grid gap-1">
                    {label}
                    <MetricSpinButton
                      aria-label={label}
                      className="min-w-0 flex-1 rounded border border-slate-300 px-2 py-1"
                      autoFocus={!section && side === "before"}
                      unit={unit}
                      value={draft[side]}
                      minimum={-maximum}
                      maximum={maximum}
                      resetKey={resetKey}
                      onValueChange={
                        /** Stores a parsed native twip measure. @param value - Twips. @returns Nothing. */
                        (value) => setDraft({ ...draft, [side]: value })
                      }
                    />
                  </label>
                );
              },
            )}
            <div
              aria-hidden="true"
              className="mt-4 grid gap-1 overflow-hidden border border-slate-200 p-3"
            >
              <div
                className="grid gap-1"
                style={{
                  marginLeft: `${(100 * draft.before) / pageWidth}%`,
                  marginRight: `${(100 * draft.after) / pageWidth}%`,
                }}
              >
                <div className="h-1 bg-slate-400" />
                <div className="h-1 bg-slate-400" />
                <div className="h-1 bg-slate-400" />
              </div>
            </div>
          </div>
          <div
            id={`${id}-background-panel`}
            role="tabpanel"
            aria-labelledby={`${id}-background`}
            hidden={page !== "background"}
            className="min-w-0 flex-1"
          >
            <div className="flex gap-2">
              <button
                type="button"
                className="writer-dialog-secondary aria-pressed:bg-slate-200"
                aria-pressed={draft.background === "transparent"}
                onClick={
                  /** Selects no section fill. @returns Nothing. */
                  () => setDraft({ ...draft, background: "transparent" })
                }
              >
                {localization.GetText("writer.common.none", "None")}
              </button>
              <button
                type="button"
                className="writer-dialog-secondary aria-pressed:bg-slate-200"
                aria-pressed={draft.background !== "transparent"}
                onClick={
                  /** Selects a solid brush color. @returns Nothing. */
                  () =>
                    setDraft({
                      ...draft,
                      background: draft.background === "transparent" ? "#ffffff" : draft.background,
                    })
                }
              >
                {localization.GetText("writer.common.color", "Color")}
              </button>
            </div>
            {draft.background !== "transparent" && (
              <input
                type="color"
                aria-label={localization.GetText(
                  "writer.sections.background-color",
                  "Background color",
                )}
                className="mt-3 h-10 w-16"
                value={pickerColor(draft.background)}
                onChange={
                  /** Retains the selected RGB brush. @param event - Color input. @returns Nothing. */
                  (event) => setDraft({ ...draft, background: event.currentTarget.value })
                }
              />
            )}
          </div>
        </div>
        <div className="writer-dialog-footer">
          <button type="button" className="writer-dialog-secondary mr-auto" onClick={reset}>
            {localization.GetText("writer.common.reset", "Reset")}
          </button>
          <button type="button" className="writer-dialog-secondary" onClick={onCancel}>
            {localization.GetText("writer.common.cancel", "Cancel")}
          </button>
          <button
            type="submit"
            className="writer-dialog-primary"
            disabled={section?.valid === false}
          >
            {section
              ? localization.GetText("writer.common.insert", "Insert")
              : localization.GetText("writer.common.ok", "OK")}
          </button>
        </div>
      </form>
    </div>
  );
}
