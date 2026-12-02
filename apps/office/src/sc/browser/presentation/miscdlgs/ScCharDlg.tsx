/** @fileoverview Calc cell-edit Character dialog over the original three native pages. */
import { useId, useLayoutEffect, useRef, useState } from "react";
import { DialogHeader } from "../../../../framework/browser/presentation/DialogHeader";
import type { SfxPoolItem } from "../../../../svl/source/items/poolitem";
import { EE_CHAR_FONTHEIGHT } from "../../../../editeng/inc/eeitem";
import {
  characterPages,
  editFontEffects,
  editFontGroups,
  type ScCharDlg as ScCharModel,
} from "../../../source/ui/miscdlgs/textdlgs";
import { FontEffectsTabPage } from "../attrdlg/FontEffectsTabPage";
import { FontTabPage } from "../attrdlg/FontTabPage";
import { CharacterPositionTabPage } from "./CharacterPositionTabPage";

/** Presents the native modal notebook and sends the staged result on acceptance. @param props - Dialog model and callbacks. @returns Character dialog. */
export function ScCharDlg({
  model,
  onCancel,
  onSubmit,
}: {
  readonly model: ScCharModel;
  readonly onCancel: () => void;
  readonly onSubmit: () => void;
}): React.JSX.Element {
  const [tab, setTab] = useState(model.effects ? 1 : 0);
  const [resetFont, setResetFont] = useState(0);
  const [resetPosition, setResetPosition] = useState(0);
  const [, refresh] = useState(0);
  const dialog = useRef<HTMLDialogElement>(null);
  const tabList = useRef<HTMLDivElement>(null);
  const id = useId();
  useLayoutEffect(
    /** Opens the native browser modal for this Character request. @returns Nothing. */ () => {
      const element = dialog.current;
      if (element && typeof element.showModal === "function") element.showModal();
      else if (element) element.open = true;
    },
    [],
  );
  useLayoutEffect(
    /** Focuses the selected page after notebook navigation. @returns Nothing. */ () =>
      tabList.current?.querySelector<HTMLButtonElement>('[aria-selected="true"]')?.focus(),
    [tab],
  );

  /** Updates the original item exchange and refreshes controls. @param items - Transferred typed values. @returns Nothing. */
  function stage(items: readonly SfxPoolItem[]): void {
    model.Stage(items);
    refresh(
      /** Advances the render revision. @param current - Previous revision. @returns Next revision. */
      (current) => current + 1,
    );
  }

  /** Restores only the active page. @returns Nothing. */
  function reset(): void {
    model.Reset(tab);
    if (tab === 0) setResetFont(resetFont + 1);
    if (tab === 2) setResetPosition(resetPosition + 1);
    stage([]);
  }

  return (
    <dialog
      ref={dialog}
      aria-label="Character"
      aria-modal="true"
      className="m-auto w-[min(46rem,calc(100%-2rem))] max-w-none overflow-hidden rounded-2xl bg-white p-0 shadow-2xl backdrop:bg-slate-950/50"
      onCancel={
        /** Ends the source request after native Escape. @param event - Cancel event. @returns Nothing. */ (
          event,
        ) => {
          event.preventDefault();
          onCancel();
        }
      }
    >
      <form
        data-office-modal-panel="true"
        className="office-dialog-form flex max-h-[calc(100dvh-2rem)] flex-col"
        onSubmit={
          /** Accepts the current native output set. @param event - Form event. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            onSubmit();
          }
        }
      >
        <DialogHeader title="Character" onClose={onCancel} />
        <div
          ref={tabList}
          role="tablist"
          aria-label="Character tabs"
          className="flex gap-1 border-b border-slate-200 px-4 pt-2"
          onKeyDown={
            /** Selects the adjacent or end tab with the keyboard. @param event - Notebook key. @returns Nothing. */ (
              event,
            ) => {
              const count = characterPages.length;
              const next =
                event.key === "ArrowRight"
                  ? (tab + 1) % count
                  : event.key === "ArrowLeft"
                    ? (tab + count - 1) % count
                    : event.key === "Home"
                      ? 0
                      : event.key === "End"
                        ? count - 1
                        : undefined;
              if (next === undefined) return;
              event.preventDefault();
              setTab(next);
            }
          }
        >
          {characterPages.map(
            /** Places an original notebook tab. @param entry - Native page and label. @param index - Source order. @returns Tab. */ (
              [page, label],
              index,
            ) => (
              <button
                key={page}
                id={id + "-tab-" + page}
                type="button"
                role="tab"
                aria-selected={tab === index}
                aria-controls={id + "-" + page}
                tabIndex={tab === index ? 0 : -1}
                className="rounded-t px-3 py-2 text-sm hover:bg-slate-100 aria-selected:bg-indigo-50 aria-selected:font-semibold aria-selected:text-indigo-900"
                onClick={
                  /** Selects the clicked native page. @returns Nothing. */ () => setTab(index)
                }
              >
                {label}
              </button>
            ),
          )}
        </div>
        <div className="min-h-0 overflow-auto px-4 py-3">
          {characterPages.map(
            /** Retains the stage of each source page. @param entry - Native page. @param index - Source order. @returns Tab panel. */ (
              [page],
              index,
            ) => (
              <div
                key={page}
                role="tabpanel"
                id={id + "-" + page}
                aria-labelledby={id + "-tab-" + page}
                hidden={tab !== index}
              >
                {page === "font" ? (
                  <FontTabPage
                    key={resetFont}
                    model={model}
                    groups={editFontGroups}
                    heightMetric={model.items.GetPool().GetMetric(EE_CHAR_FONTHEIGHT)}
                    onChange={stage}
                  />
                ) : page === "fonteffects" ? (
                  <FontEffectsTabPage model={model} items={editFontEffects} onChange={stage} />
                ) : (
                  <CharacterPositionTabPage key={resetPosition} model={model} onChange={stage} />
                )}
              </div>
            ),
          )}
        </div>
        <div className="flex gap-2 border-t border-slate-200 px-4 py-3">
          <button type="button" className="office-dialog-secondary" onClick={reset}>
            Reset
          </button>
          <button type="button" className="office-dialog-secondary ml-auto" onClick={onCancel}>
            Cancel
          </button>
          <button type="submit" className="office-dialog-primary">
            OK
          </button>
        </div>
      </form>
    </dialog>
  );
}
