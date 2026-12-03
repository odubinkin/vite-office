/** @fileoverview Presents the native modeless Word Count and word-count status field. */
import { useEffect, useRef } from "react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import {
  useBrowserCommandState,
  type BrowserCommandSource,
} from "../../../framework/browser/presentation/command-surface";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import type { SwWordCountValues } from "../../source/uibase/dialog/wordcountwrapper";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { WriterDialogHeader } from "./WriterDialogHeader";

const stateSlot = WRITER_COMMAND_IDS.stateWordCount;

/** Projects the native Word Count status control and executes its original slot. @param props - Bound active view. @returns Status control. */
export function WriterWordCountStatus({
  commandSource,
}: Readonly<{ commandSource: BrowserCommandSource }>): React.JSX.Element | null {
  const state = useBrowserCommandState(commandSource, stateSlot);
  if (!(state.value instanceof SfxStringItem)) return null;
  return (
    <button
      aria-haspopup="dialog"
      className="rounded px-1 text-left hover:bg-white/10 focus-visible:outline"
      disabled={!state.enabled}
      title="Word and character count. Click to open Word Count dialog."
      type="button"
      onClick={
        /** Executes the word-count status slot. @returns Nothing. */ () => {
          commandSource.Execute(stateSlot);
        }
      }
    >
      {state.value.GetValue()}
    </button>
  );
}

/** Displays counts from a retained modeless Writer child without disabling the editor. @param props - Native statistics and child close action. @returns Modeless dialog. */
export function WriterWordCountDialog({
  values,
  onClose,
}: Readonly<{
  values: SwWordCountValues;
  onClose: () => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const title = localization.GetText("writer.word-count.title", "Word Count");
  const numbers = new Intl.NumberFormat(localization.locale);
  const close = useRef<HTMLButtonElement>(null);
  useEffect(
    /** Focuses the standard Close action on first opening the window. @returns Nothing. */ () => {
      close.current?.focus();
    },
    [],
  );
  const entries = [
    ["words", "Words", values.selection.nWord, values.document.nWord],
    ["characters", "Characters including spaces", values.selection.nChar, values.document.nChar],
    [
      "nonspace",
      "Characters excluding spaces",
      values.selection.nCharExcludingSpaces,
      values.document.nCharExcludingSpaces,
    ],
    ...(values.document.nAsianWord
      ? [
          [
            "cjk",
            "Asian characters and Korean words",
            values.selection.nAsianWord,
            values.document.nAsianWord,
          ] as const,
        ]
      : []),
  ] as const;
  return (
    <div
      aria-label={title}
      role="dialog"
      className="fixed top-28 right-4 z-40 w-[min(28rem,calc(100vw-2rem))] rounded-lg border border-slate-300 bg-white shadow-xl"
      onKeyDown={
        /** Closes the modeless child when Escape originates inside it. @param event - Child keyboard event. @returns Nothing. */ (
          event,
        ) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          onClose();
        }
      }
    >
      <WriterDialogHeader title={title} onClose={onClose} />
      <div className="writer-dialog-content">
        <table className="w-full text-sm tabular-nums">
          <thead>
            <tr>
              <td />
              <th scope="col" className="px-2 text-right">
                {localization.GetText("writer.word-count.selection", "Selection")}
              </th>
              <th scope="col" className="px-2 text-right">
                {localization.GetText("writer.word-count.document", "Document")}
              </th>
            </tr>
          </thead>
          <tbody>
            {entries.map(
              /** Displays a native pair of counts in source order. @param entry - Resource key, label and count pair. @returns Count row. */
              ([key, fallback, selection, document]) => (
                <tr key={key}>
                  <th scope="row" className="py-1 text-left font-normal">
                    {localization.GetText(`writer.word-count.${key}`, fallback)}
                  </th>
                  <td className="px-2 text-right">{numbers.format(selection)}</td>
                  <td className="px-2 text-right">{numbers.format(document)}</td>
                </tr>
              ),
            )}
          </tbody>
          <tfoot>
            <tr>
              <th scope="row" className="py-1 text-left font-normal">
                {localization.GetText("writer.word-count.comments", "Comments")}
              </th>
              <td />
              <td className="px-2 text-right">{numbers.format(values.comments)}</td>
            </tr>
            <tr>
              <th scope="row" className="py-1 text-left font-normal">
                {localization.GetText("writer.word-count.cursor", "Words before/after cursor")}
              </th>
              <td colSpan={2} className="px-2 text-right">
                {numbers.format(values.cursor[0])}/{numbers.format(values.cursor[1])}
              </td>
            </tr>
          </tfoot>
        </table>
      </div>
      <div className="writer-dialog-actions">
        <button ref={close} type="button" onClick={onClose}>
          {localization.GetText("writer.word-count.close", "Close")}
        </button>
      </div>
    </div>
  );
}
