/** @fileoverview Browser paragraph dialog driven by one Writer controller request. */
import { AreaTabPage } from "../../../cui/browser/tabpages/AreaTabPage";
import { TransparencyTabPage } from "../../../cui/browser/tabpages/TransparencyTabPage";
import { SvxAreaTabPage } from "../../../cui/source/tabpages/tparea";
import { SvxTransparenceTabPage } from "../../../cui/source/tabpages/tptrans";
import { FillStyle } from "../../../offapi/com/sun/star/drawing/FillStyle";
import {
  SvxIndentValue,
  type SvxTextLeftMarginItem,
  type SvxRightMarginItem,
} from "../../../editeng/inc/lrspitem";
import { MetricSpinButton } from "../../../svtools/browser/control/MetricSpinButton";
import { TabulatorDialogSession } from "../../../cui/browser/tabpages/tabstpge-session";
import { WriterCharacterDialog } from "./WriterCharacterDialog";
import type { WriterCharacterStylePage } from "./writer-character-dialog-pages";
import { putParagraphStyleChanges } from "../../source/uibase/shells/txtattr-paragraph";
import { TabulatorTabPage } from "../../../cui/browser/tabpages/TabulatorTabPage";
import { FieldUnit } from "../../../tools/inc/fldunit";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { SvxHyphenZoneItem } from "../../../editeng/source/items/paraitem";
import { WriterFrameBorderPage } from "./WriterFrameBorderPage";
import { SwParaConnectBorderItem, SwRegisterItem } from "../../source/core/para/paratr";
import { SvxBorderTabPage } from "../../../cui/source/tabpages/border";
import {
  RES_BOX,
  RES_MARGIN_TEXTLEFT,
  RES_MARGIN_RIGHT,
  RES_PARATR_CONNECT_BORDER,
  RES_PARATR_HYPHENZONE,
  RES_PARATR_REGISTER,
} from "../../inc/hintids";
import { SfxItemState, type SfxItemSet } from "../../../svl/inc/itemset";
import type { SfxBoolItem } from "../../../svl/inc/eitem";
import { WriterAsianTypographyPage } from "./WriterAsianTypographyPage";
import { WriterParagraphOutlinePage } from "./WriterParagraphOutlinePage";
import { WriterParagraphAlignmentPage } from "./WriterParagraphAlignmentPage";
import { WriterHyphenationControls } from "./WriterHyphenationControls";
import { WriterListStyleDialog } from "./WriterListStyleDialog";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { SvxExtParagraphTabPage } from "../../../cui/source/tabpages/paragrph";
import { WriterParagraphBreakControls } from "./WriterParagraphBreakControls";
import { WriterParagraphSplitControls } from "./WriterParagraphSplitControls";
import { tabControlDirection } from "../../../vcl/source/control/tabctrl";
import { useEffect, useId, useRef, useState } from "react";
import type { WriterParagraphFormatValue } from "../../source/uibase/shells/textsh1";
import type {
  WriterListStyleTemplateRequest,
  WriterParagraphDialogRequest,
  WriterParagraphDialogResult,
} from "../../source/uibase/dialog/writer-dialog-controller";

/** Original paragraph page identity, also used by the named style template. */
export type WriterParagraphPage =
  | "organizer"
  | "font"
  | "fonteffects"
  | "spacing"
  | "alignment"
  | "flow"
  | "asiantypo"
  | "outline"
  | "tabs"
  | "borders"
  | "area"
  | "transparence"
  | "position"
  | "background";

/** Original template actions serviced by the named style exchange. */
export type WriterParagraphStyleAction = "parent" | "reset" | "inherit" | "apply" | "accept";

/** Binds General and the native format draft to the existing paragraph pages. */
export interface WriterParagraphStyleBinding {
  readonly title: string;
  readonly organizer: React.ReactNode;
  readonly error?: React.ReactNode;
  readonly page: WriterParagraphPage;
  readonly exchange: (
    action: WriterParagraphStyleAction,
    page: WriterParagraphPage,
    output: SfxItemSet,
    parent?: string,
  ) => void;
}

/** Presents a single accepted or cancelled Writer paragraph request. @param props - Current controller request and browser callbacks. @returns Dialog. */
export function WriterParagraphDialog({
  dialogRequest,
  fontSizePt,
  unit = FieldUnit.CM,
  onDialogCancel,
  onDialogSubmit,
  style,
}: Readonly<{
  dialogRequest: Readonly<{ id: number; request: WriterParagraphDialogRequest }>;
  fontSizePt: number;
  unit?: FieldUnit;
  style?: WriterParagraphStyleBinding;
  onDialogCancel: (id: number) => void;
  onDialogSubmit: (id: number, value: WriterParagraphDialogResult) => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const { pageInput, initialValue } = dialogRequest.request;
  const [listStyle, setListStyle] = useState<{
    readonly request: WriterListStyleTemplateRequest;
    readonly invoker: HTMLButtonElement;
    readonly renamed: (previous: string, next: string) => void;
  }>();
  const [listStyleNames, setListStyleNames] = useState(dialogRequest.request.listStyleNames ?? []);
  /** Opens the child template without committing the paragraph draft. @param name - Selected style name. @param invoker - Parent edit button. @param renamed - Selection and pending item update. @returns Nothing. */
  function openListStyle(
    name: string,
    invoker: HTMLButtonElement,
    renamed: (previous: string, next: string) => void,
  ): void {
    const request = dialogRequest.request.editListStyle?.(name);
    if (request) setListStyle({ request, invoker, renamed });
  }
  const hyphenation = pageInput.GetItem(RES_PARATR_HYPHENZONE);
  const hyphenationDefault = pageInput.GetPool().GetUserOrPoolDefaultItem(RES_PARATR_HYPHENZONE);
  /** Looks up the original paragraph dialog field names. @param key - Resource key. @param fallback - English resource text. @returns Localized text. */
  function label(key: string, fallback: string): string {
    return localization.GetText(`writer.paragraph.${key}`, fallback);
  }
  const directPages: readonly WriterParagraphPage[] = [
    "spacing",
    "alignment",
    "flow",
    "asiantypo",
    "outline",
    "tabs",
    "borders",
    "area",
    "transparence",
  ];
  const stylePages: readonly WriterParagraphPage[] = [
    "organizer",
    "font",
    "fonteffects",
    "flow",
    "alignment",
    "spacing",
    "position",
    "background",
    "area",
    "transparence",
    "borders",
    "tabs",
    "outline",
  ];
  const tabIds = style ? stylePages : directPages;
  const title = style?.title ?? "Paragraph";
  const form = useRef<HTMLFormElement>(null);
  const collectCharacter = useRef<(element: HTMLFormElement) => SfxItemSet>(null);
  const [activeTab, setActiveTab] = useState<WriterParagraphPage>(style?.page ?? "spacing");
  const tabIdentity = useId(),
    tabRefs = useRef<Partial<Record<(typeof tabIds)[number], HTMLButtonElement | null>>>({});
  useEffect(
    /** Focuses the opening or restored native tab. @returns Nothing. */ () => {
      tabRefs.current[style?.page ?? "spacing"]?.focus();
    },
    [style?.page],
  );
  const [showLineNumbersDraft, setShowLineNumbersDraft] = useState(
    dialogRequest.request.paintLineNumbers,
  );
  const [draft, setDraft] = useState<WriterParagraphFormatValue>(
    /** Handles Writer formatting state.  @returns Callback result. */ () =>
      dialogRequest.request.initialValue,
  );
  const [flow] = useState(
    /** Creates original definite paragraph split controls for this request. @returns Native page. */ () =>
      new SvxExtParagraphTabPage(
        dialogRequest.request.initialValue,
        dialogRequest.request.pageStyleNames,
      ),
  );
  /** Borrows one native border page over the current paragraph input. @returns Border page. */
  function createBorders(): SvxBorderTabPage {
    return new SvxBorderTabPage(pageInput, RES_BOX, RES_PARATR_CONNECT_BORDER, undefined, {
      mergeDefault: new SwParaConnectBorderItem(),
    });
  }
  const [borders, setBorders] = useState<SvxBorderTabPage | undefined>(
    /** Restores the active Borders page after a template exchange. @returns Initial border page. */
    () => (style?.page === "borders" ? createBorders() : undefined),
  );
  const [tabs] = useState(
    /** Retains a lazy native page and accumulated exchange output for this request. @returns Session. */
    () => new TabulatorDialogSession(pageInput, unit),
  );
  const named = style !== undefined;
  useEffect(
    /** Releases the named template's accumulated page items after every draft exchange. @returns Cleanup for named styles. */
    () =>
      named
        ? /** Deletes items owned by the retired draft. @returns Nothing. */ () =>
            tabs.output.Dispose()
        : undefined,
    [named, tabs],
  );
  const [area] = useState(
    /** Captures the active paragraph's native fill selection. @returns Owned Area page state. */ () =>
      new SvxAreaTabPage(pageInput),
  );
  const [transparence] = useState(
    /** Captures the active paragraph's native transparency selection. @returns Owned Transparency page state. */ () =>
      new SvxTransparenceTabPage(pageInput),
  );
  const [, refreshFill] = useState(0);

  /** Exchanges one page's deltas and repaints its browser controls. @param page - Page that changed. @returns Nothing. */
  function changeFill(page: SvxAreaTabPage | SvxTransparenceTabPage): void {
    page.FillItemSet(tabs.output);
    refreshFill(
      /** Invalidates the browser fill widgets. @param version - Current render version. @returns Next version. */ (
        version,
      ) => version + 1,
    );
  }
  /** Runs original tab deactivation before changing the active page. @param next - Original tab identity. @returns Nothing. */
  function activate(next: (typeof tabIds)[number]): void {
    if (next === activeTab) return;
    if (activeTab === "tabs") tabs.Deactivate(draft.firstLineIndentPt ?? 0);
    if (next === "borders" && borders === undefined) setBorders(createBorders());
    setActiveTab(next);
  }
  /** Collects the General template and native formatting page exchange. @param action - Requested style action. @param parent - Optional new inheritance source. @returns Nothing. */
  function exchangeStyle(action: WriterParagraphStyleAction, parent?: string): void {
    if (!style || !form.current) return;
    if (activeTab === "tabs") tabs.Deactivate(draft.firstLineIndentPt ?? 0);
    const output = tabs.output.Clone();
    const character = collectCharacter.current?.(form.current);
    try {
      if (character) output.PutSet(character);
      putParagraphStyleChanges(
        pageInput,
        initialValue,
        { ...draft, ...flow.FillItemSet() },
        output,
      );
      style.exchange(action, activeTab, output, parent);
    } finally {
      character?.Dispose();
      output.Dispose();
    }
  }

  /** Accepts original request values through the existing controller port. @returns Nothing. */
  function accept(): void {
    if (activeTab === "tabs") tabs.Deactivate(draft.firstLineIndentPt ?? 0);
    const paragraphFormat = { ...draft, ...flow.FillItemSet() };
    const paragraphFormatChanged = (
      Object.keys(paragraphFormat) as (keyof WriterParagraphFormatValue)[]
    ).some(
      /** Compares stored scalar dialog values against the original snapshot. @param key - Dialog property. @returns Whether edited. */
      (key) => paragraphFormat[key] !== initialValue[key],
    );
    onDialogSubmit(dialogRequest.id, {
      pageItems: tabs.output,
      paragraphFormat,
      paragraphFormatChanged,
      paintLineNumbers: showLineNumbersDraft,
    });
  }
  return (
    <div
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-black/40 p-4"
      onMouseDown={
        /** Keeps a backdrop click from stealing the active modal control focus. @param event - Actual pointer input. @returns Nothing. */ (
          event,
        ) => {
          if (event.target === event.currentTarget) event.preventDefault();
        }
      }
    >
      <form
        ref={form}
        onChange={
          /** Updates inheritance before opening another template page. @param event - Native organizer edit. @returns Nothing. */
          (event) => {
            if (
              style &&
              event.target instanceof HTMLSelectElement &&
              event.target.name === "style-parent"
            )
              exchangeStyle("parent", event.target.value);
          }
        }
        onSubmit={
          /** Uses native browser default-button acceptance for input Enter. @param event - Form submission. @returns Nothing. */ (
            event,
          ) => {
            event.preventDefault();
            if (style) exchangeStyle("accept");
            else accept();
          }
        }
        onKeyDownCapture={
          /** Gives original tab shortcuts priority over page spin keys. @param event - Key input. @returns Nothing. */ (
            event,
          ) => {
            const direction = tabControlDirection(
              event.key,
              event.ctrlKey || event.metaKey,
              event.shiftKey,
              (event.target as HTMLElement).getAttribute("role") === "tab",
            );
            if (direction === undefined) return;
            event.preventDefault();
            event.stopPropagation();
            const next = tabIds[
              (tabIds.indexOf(activeTab) + direction + tabIds.length) % tabIds.length
            ] as (typeof tabIds)[number];
            activate(next);
            tabRefs.current[next]?.focus();
          }
        }
        onKeyDown={
          /** Cancels only unconsumed Escape from this modal. @param event - Key input. @returns Nothing. */ (
            event,
          ) => {
            if (event.key === "Escape" && !event.defaultPrevented) {
              event.stopPropagation();
              onDialogCancel(dialogRequest.id);
            }
          }
        }
        inert={listStyle !== undefined}
        aria-label={title}
        aria-modal="true"
        data-writer-modal-panel="true"
        className="w-full max-w-3xl bg-white"
        role="dialog"
      >
        <WriterDialogHeader
          title={title}
          onClose={
            /** Cancels this paragraph request from the heading. @returns Nothing. */ () =>
              onDialogCancel(dialogRequest.id)
          }
        />
        {style?.error}
        <div className="writer-dialog-content writer-dialog-tabbed">
          <div className="writer-dialog-tabs-layout">
            <div
              aria-label="Paragraph settings"
              className="writer-dialog-tablist flex shrink-0 border-b border-slate-300 sm:w-44 sm:flex-col sm:border-b-0 sm:border-r"
              role="tablist"
            >
              {tabIds.map(
                /** Handles Writer formatting state. @param input1 - Input value. @returns Callback result. */ (
                  id,
                ) => (
                  <button
                    id={`${tabIdentity}-${id}`}
                    aria-controls={`${tabIdentity}-panel`}
                    tabIndex={activeTab === id ? 0 : -1}
                    ref={
                      /** Retains only the actual mounted tab control. @param element - Button. @returns Nothing. */ (
                        element,
                      ) => {
                        tabRefs.current[id] = element;
                      }
                    }
                    aria-selected={activeTab === id}
                    className={`shrink-0 border-b-2 px-3 py-2 text-left text-sm sm:border-b-0 sm:border-r-2 ${activeTab === id ? "border-indigo-700 font-semibold" : "border-transparent"}`}
                    key={id}
                    onClick={
                      /** Handles Writer formatting state.  @returns Callback result. */ () => {
                        activate(id);
                      }
                    }
                    role="tab"
                    type="button"
                  >
                    {
                      {
                        organizer: localization.GetText("writer.style.general", "General"),
                        font: localization.GetText("writer.character.tab.0", "Font"),
                        fonteffects: localization.GetText("writer.character.tab.1", "Font Effects"),
                        position: localization.GetText("writer.character.tab.2", "Position"),
                        background: localization.GetText(
                          "writer.character.highlighting",
                          "Highlighting",
                        ),
                        spacing: "Indents & Spacing",
                        alignment: "Alignment",
                        flow: "Text Flow",
                        asiantypo: label("asian-typography", "Asian Typography"),
                        outline: label("outline-and-list", "Outline & List"),
                        tabs: "Tabs",
                        borders: label("borders", "Borders"),
                        area: label("area", "Area"),
                        transparence: label("transparency", "Transparency"),
                      }[id]
                    }
                  </button>
                ),
              )}
            </div>
            <div
              className="writer-dialog-scroll grid min-w-0 grid-cols-1 content-start gap-3 text-sm sm:grid-cols-2"
              id={`${tabIdentity}-panel`}
              aria-labelledby={`${tabIdentity}-${activeTab}`}
              role="tabpanel"
            >
              {style && (
                <>
                  {activeTab === "organizer" && style.organizer}
                  <div
                    className="sm:col-span-2"
                    hidden={!["font", "fonteffects", "position", "background"].includes(activeTab)}
                  >
                    <WriterCharacterDialog
                      input={pageInput}
                      unit={unit}
                      mode="standard"
                      embedded={{
                        page: activeTab as WriterCharacterStylePage,
                        collect: collectCharacter,
                      }}
                      onCancel={
                        /** The surrounding template owns cancellation. @returns Nothing. */ () =>
                          undefined
                      }
                      onSubmit={
                        /** It collects page output directly. @param output - Unused output set. @returns Nothing. */ (
                          output,
                        ) => output.Dispose()
                      }
                    />
                  </div>
                </>
              )}
              {style && (
                <div hidden={activeTab !== "spacing"} className="sm:col-span-2">
                  <ParagraphStyleMargins input={pageInput} output={tabs.output} unit={unit} />
                </div>
              )}
              {activeTab === "spacing" ? (
                <>
                  <ParagraphMetricField
                    unit={unit}
                    label="First line indent"
                    value={draft.firstLineIndentPt ?? 0}
                    min={-1638.35}
                    onChange={
                      /** Changes the authored first-line offset. @param value - Point offset. @returns Nothing. */ (
                        value,
                      ) => setDraft({ ...draft, firstLineIndentPt: value })
                    }
                  />
                  <label className="flex items-center gap-2">
                    <input
                      checked={draft.autoTextIndent ?? false}
                      onChange={
                        /** Switches Writer's font-based first-line indent. @param event - Checkbox change. @returns Nothing. */ (
                          event,
                        ) => setDraft({ ...draft, autoTextIndent: event.target.checked })
                      }
                      type="checkbox"
                    />
                    Automatic first-line indent
                  </label>
                  <ParagraphMetricField
                    unit={unit === FieldUnit.CHAR ? FieldUnit.LINE : unit}
                    label="Above paragraph"
                    value={draft.upperPt}
                    min={0}
                    onChange={
                      /** Handles Writer formatting state. @param value - Input value. @returns Callback result. */ (
                        value,
                      ) => setDraft({ ...draft, upperPt: value })
                    }
                  />
                  <ParagraphMetricField
                    unit={unit === FieldUnit.CHAR ? FieldUnit.LINE : unit}
                    label="Below paragraph"
                    value={draft.lowerPt}
                    min={0}
                    onChange={
                      /** Handles Writer formatting state. @param value - Input value. @returns Callback result. */ (
                        value,
                      ) => setDraft({ ...draft, lowerPt: value })
                    }
                  />
                  <label className="sm:col-span-2 flex items-center gap-2">
                    <input
                      checked={draft.contextual}
                      onChange={
                        /** Handles Writer formatting state. @param event - Input value. @returns Callback result. */ (
                          event,
                        ) => setDraft({ ...draft, contextual: event.target.checked })
                      }
                      type="checkbox"
                    />
                    Do not add space between paragraphs of the same style
                  </label>
                  <label className="flex flex-col gap-1">
                    Line spacing
                    <select
                      className="rounded border px-2 py-1"
                      value={
                        draft.lineMode === "proportional" &&
                        [100, 115, 150, 200].includes(draft.lineValue)
                          ? `preset-${draft.lineValue}`
                          : draft.lineMode
                      }
                      onChange={
                        /** Handles Writer formatting state. @param event - Input value. @returns Callback result. */ (
                          event,
                        ) => {
                          const value = event.target.value;
                          setDraft({
                            ...draft,
                            lineMode: value.startsWith("preset-")
                              ? "proportional"
                              : (value as WriterParagraphFormatValue["lineMode"]),
                            lineValue: value.startsWith("preset-")
                              ? Number(value.slice(7))
                              : value === "proportional"
                                ? 100
                                : fontSizePt * 20,
                          });
                        }
                      }
                    >
                      <option value="preset-100">Single</option>
                      <option value="preset-115">1.15 Lines</option>
                      <option value="preset-150">1.5 Lines</option>
                      <option value="preset-200">Double</option>
                      <option value="proportional">Proportional</option>
                      <option value="fixed">Fixed</option>
                      <option value="minimum">At least</option>
                      <option value="leading">Leading</option>
                    </select>
                  </label>
                  {draft.lineMode === "proportional" ? (
                    <NumberField
                      label="Value (%)"
                      value={draft.lineValue}
                      min={0}
                      onChange={
                        /** Changes proportional line spacing. @param value - Percent. @returns Nothing. */
                        (value) => setDraft({ ...draft, lineValue: value })
                      }
                    />
                  ) : (
                    <ParagraphMetricField
                      label="Value"
                      unit={unit === FieldUnit.CHAR ? FieldUnit.POINT : unit}
                      value={draft.lineValue / 20}
                      min={0}
                      onChange={
                        /** Changes dimensional line spacing. @param value - Points. @returns Nothing. */
                        (value) => setDraft({ ...draft, lineValue: Math.round(value * 20) })
                      }
                    />
                  )}
                  <ParagraphRegisterCheckbox
                    input={pageInput}
                    output={tabs.output}
                    label={label("activate-page-line-spacing", "Activate page line-spacing")}
                  />
                </>
              ) : null}
              {activeTab === "asiantypo" && (
                <div className="sm:col-span-2">
                  <WriterAsianTypographyPage input={pageInput} output={tabs.output} label={label} />
                </div>
              )}
              <div hidden={activeTab !== "outline"} className="sm:col-span-2">
                <WriterParagraphOutlinePage
                  input={pageInput}
                  output={tabs.output}
                  label={label}
                  listStyleNames={listStyleNames}
                  outlineLocked={dialogRequest.request.outlineLocked ?? false}
                  template={style !== undefined}
                  onEditListStyle={openListStyle}
                />
              </div>
              {activeTab === "tabs" ? <TabulatorTabPage session={tabs} /> : null}
              {activeTab === "borders" && borders && (
                <WriterFrameBorderPage
                  page={borders}
                  input={pageInput}
                  output={tabs.output}
                  unit={unit}
                  label={label}
                />
              )}
              {activeTab === "area" && (
                <AreaTabPage
                  page={area}
                  label={label}
                  changed={/** Publishes area items. @returns Nothing. */ () => changeFill(area)}
                />
              )}
              {activeTab === "transparence" && (
                <TransparencyTabPage
                  page={transparence}
                  color={area.GetFillStyle() === FillStyle.SOLID ? area.GetColor() : undefined}
                  label={label}
                  changed={
                    /** Publishes uniform transparency. @returns Nothing. */ () =>
                      changeFill(transparence)
                  }
                />
              )}
              <div hidden={activeTab !== "alignment"} className="sm:col-span-2">
                <WriterParagraphAlignmentPage
                  input={pageInput}
                  output={tabs.output}
                  label={label}
                />
              </div>
              {hyphenationDefault instanceof SvxHyphenZoneItem && (
                <div hidden={activeTab !== "flow"} className="sm:col-span-2">
                  <WriterHyphenationControls
                    initial={hyphenation instanceof SvxHyphenZoneItem ? hyphenation : undefined}
                    poolDefault={hyphenationDefault}
                    unit={unit}
                    label={label}
                    onChange={
                      /** Retains the native Text Flow item in the shared dialog output. @param item - Edited value, or undefined after restoring the original. @returns Nothing. */
                      (item) => {
                        if (item) tabs.output.Put(item, true);
                        else tabs.output.ClearItem(RES_PARATR_HYPHENZONE);
                      }
                    }
                  />
                </div>
              )}
              {activeTab === "flow" ? (
                <>
                  <WriterParagraphBreakControls page={flow} />
                  <WriterParagraphSplitControls page={flow} />
                  <label className="sm:col-span-2 flex items-center gap-2">
                    <input
                      checked={draft.keepWithNext}
                      onChange={
                        /** Handles Writer formatting state. @param event - Input value. @returns Callback result. */ (
                          event,
                        ) => setDraft({ ...draft, keepWithNext: event.target.checked })
                      }
                      type="checkbox"
                    />
                    Keep with next paragraph
                  </label>
                  {!style && (
                    <label className="sm:col-span-2 flex items-center gap-2">
                      <input
                        checked={showLineNumbersDraft}
                        onChange={
                          /** Handles Writer formatting state. @param event - Input value. @returns Callback result. */ (
                            event,
                          ) => setShowLineNumbersDraft(event.target.checked)
                        }
                        type="checkbox"
                      />
                      Show line numbers
                    </label>
                  )}
                </>
              ) : null}
            </div>
          </div>
        </div>
        <div className="writer-dialog-actions">
          {style && (
            <>
              <button
                type="button"
                disabled={activeTab === "organizer"}
                onClick={
                  /** Stages inherited values for the active page. @returns Nothing. */
                  () => exchangeStyle("inherit")
                }
              >
                {localization.GetText("writer.style.reset-to-parent", "Reset to Parent")}
              </button>
              <button
                type="button"
                className="mr-auto"
                onClick={
                  /** Reverts active page edits. @returns Nothing. */ () => exchangeStyle("reset")
                }
              >
                {localization.GetText("writer.character.reset", "Reset")}
              </button>
            </>
          )}
          <button
            className="rounded border px-3 py-1"
            onClick={
              /** Handles Writer formatting state.  @returns Callback result. */ () =>
                onDialogCancel(dialogRequest.id)
            }
            type="button"
          >
            Cancel
          </button>
          {style && (
            <button
              type="button"
              onClick={
                /** Applies without changing the form's default OK action. @returns Nothing. */
                () => {
                  if (form.current?.reportValidity()) exchangeStyle("apply");
                }
              }
            >
              {localization.GetText("writer.style.apply", "Apply")}
            </button>
          )}
          <button className="writer-dialog-primary" type="submit" value="ok">
            OK
          </button>
        </div>
      </form>
      {listStyle && (
        <WriterListStyleDialog
          request={listStyle.request}
          invoker={listStyle.invoker}
          unit={unit}
          onRename={
            /** Updates the parent's live list names and pending assignment. @param previous - Prior name. @param next - Applied name. @returns Nothing. */
            (previous, next) => {
              setListStyleNames(
                /** Changes this entry and restores the chooser's original sort order. @param names - Previous choices. @returns Updated names. */
                (names) =>
                  names
                    .map(
                      /** Updates the selected style's name. @param name - Choice. @returns Current name. */
                      (name) => (name === previous ? next : name),
                    )
                    .sort(),
              );
              listStyle.renamed(previous, next);
            }
          }
          onClose={
            /** Returns to the still-open paragraph draft. @returns Nothing. */
            () => setListStyle(undefined)
          }
        />
      )}
    </div>
  );
}

/** Reuses Writer margin items for the Before text and After text fields of a named style. @param props - Native item sets and current metric. @returns Margin controls. */
function ParagraphStyleMargins({
  input,
  output,
  unit,
}: Readonly<{ input: SfxItemSet; output: SfxItemSet; unit: FieldUnit }>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const left = input.Get(RES_MARGIN_TEXTLEFT) as SvxTextLeftMarginItem;
  const right = input.Get(RES_MARGIN_RIGHT) as SvxRightMarginItem;
  const before = left.ResolveTextLeft() / 20;
  const after = right.ResolveRight() / 20;
  const [leftPt, setLeftPt] = useState(before);
  const [rightPt, setRightPt] = useState(after);
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <ParagraphMetricField
        unit={unit}
        label={localization.GetText("writer.paragraph.before-text", "Before text")}
        value={leftPt}
        min={-1638.35}
        onChange={
          /** Writes an explicit native left margin change. @param value - Points. @returns Nothing. */
          (value) => {
            setLeftPt(value);
            if (value === before) output.ClearItem(RES_MARGIN_TEXTLEFT);
            else {
              const item = left.Clone();
              item.SetTextLeft(SvxIndentValue.twips(Math.round(value * 20)));
              output.Put(item, true);
            }
          }
        }
      />
      <ParagraphMetricField
        unit={unit}
        label={localization.GetText("writer.paragraph.after-text", "After text")}
        value={rightPt}
        min={-1638.35}
        onChange={
          /** Writes an explicit native right margin change. @param value - Points. @returns Nothing. */
          (value) => {
            setRightPt(value);
            if (value === after) output.ClearItem(RES_MARGIN_RIGHT);
            else {
              const item = right.Clone();
              item.SetRight(SvxIndentValue.twips(Math.round(value * 20)));
              output.Put(item, true);
            }
          }
        }
      />
    </div>
  );
}

/** Exchanges the native register flag for the active paragraph selection. @param props - Input and output and original checkbox label. @returns Paragraph register control. */
function ParagraphRegisterCheckbox({
  input,
  output,
  label,
}: Readonly<{
  input: SfxItemSet;
  output: SfxItemSet;
  label: string;
}>): React.JSX.Element {
  const state = input.GetItemState(RES_PARATR_REGISTER);
  const initial =
    state >= SfxItemState.DEFAULT
      ? (input.Get(RES_PARATR_REGISTER) as SfxBoolItem).GetValue()
      : undefined;
  const edited = output.GetItemIfSet(RES_PARATR_REGISTER, false) as SfxBoolItem | undefined;
  const [draft, setDraft] = useState(edited?.GetValue() ?? initial);
  return (
    <label className="flex items-center gap-2 sm:col-span-2">
      <input
        type="checkbox"
        checked={draft ?? false}
        disabled={state === SfxItemState.UNKNOWN || state === SfxItemState.DISABLED}
        ref={
          /** Restores the original mixed selection state on the native checkbox. @param control - Mounted checkbox. @returns Nothing. */
          (control) => {
            if (control)
              control.indeterminate = draft === undefined && state === SfxItemState.INVALID;
          }
        }
        onChange={
          /** Writes a typed paragraph register item for the accepted range. @param event - Checkbox edit. @returns Nothing. */
          (event) => {
            const active = event.currentTarget.checked;
            if (active === initial) output.ClearItem(RES_PARATR_REGISTER);
            else output.Put(new SwRegisterItem(active), true);
            setDraft(active);
          }
        }
      />
      {label}
    </label>
  );
}

/** Renders one numeric paragraph field. @param props - Field value and callback. @returns Number input. */
function NumberField({
  label,
  value,
  min,
  onChange,
}: Readonly<{
  label: string;
  value: number;
  min: number;
  onChange: (value: number) => void;
}>): React.JSX.Element {
  return (
    <label className="flex flex-col gap-1">
      {label}
      <input
        className="rounded border px-2 py-1"
        min={min}
        onChange={
          /** Handles Writer formatting state. @param event - Input value. @returns Callback result. */ (
            event,
          ) => onChange(Math.max(min, Number(event.target.value)))
        }
        step="0.05"
        type="number"
        value={value}
      />
    </label>
  );
}

/** Presents a physical paragraph value through the native metric owner. @param props - Point contract and module display unit. @returns Metric entry. */
function ParagraphMetricField({
  label,
  value,
  min,
  unit,
  onChange,
}: Readonly<{
  label: string;
  value: number;
  min: number;
  unit: FieldUnit;
  onChange: (value: number) => void;
}>): React.JSX.Element {
  const suffix =
    unit === FieldUnit.INCH
      ? "in"
      : unit === FieldUnit.POINT
        ? "pt"
        : FieldUnit[unit].toLowerCase();
  return (
    <label className="flex flex-col gap-1">
      {`${label} (${suffix})`}
      <MetricSpinButton
        aria-label={`${label} (${suffix})`}
        className="min-w-0 rounded border px-2 py-1"
        unit={unit}
        value={Math.round(value * 20)}
        minimum={Math.round(min * 20)}
        maximum={65535}
        onValueChange={
          /** Preserves the paragraph controller's point contract. @param twips - Native physical value. @returns Nothing. */
          (twips) => onChange(twips / 20)
        }
      />
    </label>
  );
}
