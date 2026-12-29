/** @fileoverview Presents Writer's native Wrap tab with Settings, Spacing and Options. */
import {
  useId,
  useLayoutEffect,
  useRef,
  useState,
  type Dispatch,
  type SetStateAction,
} from "react";
import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import type { SfxItemSet } from "../../../svl/inc/itemset";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import { WrapTextMode as W } from "../../../offapi/com/sun/star/text/WrapTextMode";
import { RndStdIds } from "../../../svx/inc/swframetypes";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import {
  ChangeWrapSpacing,
  FillWrapItemSet,
  IsAnchorOnlyEnabled,
  IsContourEnabled,
  IsWrapModeEnabled,
  ResetWrapPage,
  type SwWrapPageInput,
  type SwWrapPageValues,
} from "../../source/ui/frmdlg/wrap";
import { WriterDialogHeader } from "./WriterDialogHeader";

const settings = [
  [W.NONE, "none", "Wrap Off"],
  [W.LEFT, "before", "Before"],
  [W.RIGHT, "after", "After"],
  [W.PARALLEL, "parallel", "Parallel"],
  [W.THROUGH, "through", "Through"],
  [W.DYNAMIC, "optimal", "Optimal"],
] as const;
const spacing = [
  ["left", "Left"],
  ["right", "Right"],
  ["top", "Top"],
  ["bottom", "Bottom"],
] as const;

/** Presents and submits the actual Writer wrap attributes. @param props - Native dialog input, current field unit and lifecycle callbacks. @returns Selected frame's Wrap page. */
export function WriterFrameWrapDialog({
  input,
  unit,
  onCancel,
  onSubmit,
}: Readonly<{
  input: SwWrapPageInput;
  unit: FieldUnit;
  onCancel: () => void;
  onSubmit: (items: SfxItemSet) => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const title = input.graphic
    ? localization.GetText("writer.picture-dialog.title", "Image")
    : localization.GetText("writer.frame-dialog.title", "Frame");
  const [draft, setDraft] = useState(
    /** Loads native page values once. @returns Fresh controls. */ () => ResetWrapPage(input),
  );
  const [resetKey, setResetKey] = useState(0);
  const id = useId();
  const tab = useRef<HTMLButtonElement>(null);
  useLayoutEffect(
    /** Transfers keyboard ownership to the opened Wrap page. @returns Nothing. */
    () => tab.current?.focus(),
    [],
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={title}
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Cancels the owning Wrap request. @param event - Key event. @returns Nothing. */
        (event) => {
          if (event.key === "Escape" && !event.defaultPrevented) {
            event.preventDefault();
            event.stopPropagation();
            onCancel();
          }
        }
      }
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-2xl bg-white"
        onSubmit={
          /** Returns the changed native item set. @param event - Submit action. @returns Nothing. */
          (event) => {
            event.preventDefault();
            onSubmit(FillWrapItemSet(input, draft));
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onCancel} />
        <div
          role="tablist"
          aria-label={title}
          className="flex shrink-0 gap-1 overflow-x-auto whitespace-nowrap border-b border-slate-200 px-4 py-2 sm:flex-wrap"
        >
          <button
            type="button"
            role="tab"
            ref={tab}
            id={`${id}-tab`}
            aria-selected="true"
            aria-controls={`${id}-page`}
            className="shrink-0 rounded-lg border border-transparent px-2 py-1 text-sm font-semibold text-slate-500 hover:bg-slate-100 aria-selected:border-indigo-600 aria-selected:bg-indigo-50 aria-selected:text-indigo-700"
          >
            {localization.GetText("writer.wrap-page.title", "Wrap")}
          </button>
        </div>
        <div
          role="tabpanel"
          id={`${id}-page`}
          aria-labelledby={`${id}-tab`}
          className="writer-dialog-content grid-cols-1"
        >
          <WriterFrameWrapPage
            input={input}
            unit={unit}
            draft={draft}
            setDraft={setDraft}
            resetKey={resetKey}
          />
        </div>
        <div className="writer-dialog-actions">
          <button
            type="button"
            className="mr-auto rounded border border-slate-300 px-3 py-1 text-sm"
            onClick={
              /** Resets the Wrap page to the original item snapshot. @returns Nothing. */
              () => {
                setDraft(ResetWrapPage(input));
                setResetKey(resetKey + 1);
              }
            }
          >
            {localization.GetText("office.reset", "Reset")}
          </button>
          <button
            type="button"
            onClick={onCancel}
            className="rounded border border-slate-300 px-3 py-1 text-sm"
          >
            {localization.GetText("office.cancel", "Cancel")}
          </button>
          <button type="submit" className="writer-dialog-primary">
            {localization.GetText("office.ok", "OK")}
          </button>
        </div>
      </form>
    </div>
  );
}

/** Presents the original Wrap page without owning its tab host. @param props - Native wrap input, draft, metric unit, and change callback. @returns Wrap controls. */
export function WriterFrameWrapPage({
  input,
  unit,
  draft,
  setDraft,
  resetKey,
}: Readonly<{
  input: SwWrapPageInput;
  unit: FieldUnit;
  draft: SwWrapPageValues;
  setDraft: Dispatch<SetStateAction<SwWrapPageValues>>;
  resetKey: number;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const id = useId();
  const contour = IsContourEnabled(input, draft.mode);
  const options = [
    ["anchorOnly", "First paragraph", IsAnchorOnlyEnabled(input, draft.mode), true],
    [
      "transparent",
      "In background",
      draft.mode === W.THROUGH && !input.htmlMode && input.anchor !== RndStdIds.FLY_AS_CHAR,
      true,
    ],
    ["contour", "Contour", contour, input.graphic && !input.htmlMode],
    ["outside", "Outside only", contour && draft.contour, input.graphic && !input.htmlMode],
    ["overlap", "Allow overlap", true, true],
  ] as const;

  return (
    <>
      <fieldset className="grid grid-cols-3 gap-2 border border-slate-300 p-3 sm:grid-cols-6">
        <legend className="px-1 text-sm font-semibold">
          {localization.GetText("writer.wrap-page.settings", "Settings")}
        </legend>
        {settings.map(
          /** Renders one original wrap radio with its mode preview. @param option - Native control definition. @returns Radio choice. */
          ([mode, key, fallback]) => (
            <label key={key} className="grid justify-items-center gap-1 text-center text-sm">
              <WrapPreview mode={mode} />
              <span>
                <input
                  type="radio"
                  name={`${id}-mode`}
                  disabled={!IsWrapModeEnabled(input, mode)}
                  checked={draft.mode === mode}
                  onChange={
                    /** Changes the selected native surround mode. @returns Nothing. */
                    () => setDraft({ ...draft, mode })
                  }
                />{" "}
                {localization.GetText(`writer.wrap-page.${key}`, fallback)}
              </span>
            </label>
          ),
        )}
      </fieldset>
      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        <fieldset className="grid gap-2 border border-slate-300 p-3">
          <legend className="px-1 text-sm font-semibold">
            {localization.GetText("writer.wrap-page.spacing", "Spacing")}
          </legend>
          {spacing.map(
            /** Renders a native metric spacing control. @param item - Side and native label. @returns Entry. */
            ([side, fallback]) => {
              const label = localization.GetText(`writer.wrap-page.${side}`, fallback);
              return (
                <label key={side} className="grid grid-cols-[1fr_7rem] items-center gap-2 text-sm">
                  {label}:
                  <MetricSpinButton
                    aria-label={label}
                    className="w-full min-w-0 border border-slate-300 px-2 py-1"
                    unit={unit}
                    resetKey={resetKey}
                    maximum={
                      side === "left" || side === "right" ? input.maxHorizontal : input.maxVertical
                    }
                    value={draft[side]}
                    onValueChange={
                      /** Applies the opposite margin's native range constraint. @param twips - Edited measurement. @returns Nothing. */
                      (twips) =>
                        setDraft(
                          /** Uses the latest opposite margin. @param current - Current page controls. @returns Revised spacing. */
                          (current) => ChangeWrapSpacing(input, current, side, twips),
                        )
                    }
                  />
                </label>
              );
            },
          )}
        </fieldset>
        <fieldset className="grid content-start gap-2 border border-slate-300 p-3">
          <legend className="px-1 text-sm font-semibold">
            {localization.GetText("writer.wrap-page.options", "Options")}
          </legend>
          {options.map(
            /** Renders an original option when the selected frame kind supports it. @param option - Option, label and admission. @returns Checkbox or nothing. */
            ([key, fallback, enabled, visible]) =>
              visible ? (
                <label key={key} className="flex items-center gap-2 text-sm">
                  <input
                    type="checkbox"
                    checked={draft[key]}
                    disabled={!enabled}
                    onChange={
                      /** Reads the option before further control state is resolved. @param event - Checkbox change. @returns Nothing. */
                      (event) => setDraft({ ...draft, [key]: event.target.checked })
                    }
                  />
                  {localization.GetText(`writer.wrap-page.${key}`, fallback)}
                </label>
              ) : null,
          )}
        </fieldset>
      </div>
    </>
  );
}

/** Shows the text flow on both sides of the object in the corresponding radio option. @param props - Native mode. @returns Decorative text-flow preview. */
function WrapPreview({ mode }: Readonly<{ mode: W }>): React.JSX.Element {
  const left = mode === W.LEFT || mode === W.PARALLEL || mode === W.DYNAMIC;
  const right = mode === W.RIGHT || mode === W.PARALLEL;
  return (
    <span
      aria-hidden="true"
      className="relative grid h-10 w-12 grid-cols-3 grid-rows-[1fr_3fr_1fr] gap-px rounded border border-slate-300 p-1"
    >
      <span className="col-span-3 my-px bg-slate-400" />
      <span
        className={
          left
            ? "bg-[repeating-linear-gradient(to_bottom,#94a3b8_0_1px,transparent_1px_4px)]"
            : undefined
        }
      />
      <span className={mode === W.THROUGH ? "bg-indigo-300/60" : "bg-indigo-300"} />
      <span
        className={
          right
            ? "bg-[repeating-linear-gradient(to_bottom,#94a3b8_0_1px,transparent_1px_4px)]"
            : undefined
        }
      />
      <span className="col-span-3 my-px bg-slate-400" />
    </span>
  );
}
