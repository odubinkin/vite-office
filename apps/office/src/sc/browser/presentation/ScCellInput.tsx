/** @fileoverview Browser edit controls for the worksheet's active Calc EditView. */
import type { ScInputTyping } from "../../source/ui/app/inputhdl";
import {
  useLayoutEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type CompositionEvent,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";
import { cellEditTextDefaults, type ScCellTextRun } from "../editor/cell-text-runs";
import { COL_BLACK } from "../../../tools/inc/color";
import { specialTextInlineStyle } from "../../../vcl/browser/special-text-paint";
import type { ScPatternAttr } from "../../inc/patattr";
import { ScAutoFontColorMode } from "../../source/core/data/patattr";
import { cellFontColor } from "./calc-cell-text-layout";
import { paintText, type ScCellInputDefaults } from "./calc-cell-edit-paint";
import {
  GetInputTyping,
  mirrorInputSelection,
  readSelection,
  setCellInputSelection,
} from "./cell-input-selection";

/** Actual worksheet editor bindings. */
interface ScCellInputProps {
  readonly label: string;
  readonly direction: "auto" | "rtl" | "ltr";
  readonly growWidth: ((editor: HTMLElement) => void) | undefined;
  readonly growEditor: ((required: number) => number) | undefined;
  readonly value: string;
  readonly zoom?: number;
  readonly style: CSSProperties | undefined;
  readonly className: string;
  readonly selection: readonly [number, number] | undefined;
  readonly runs: readonly ScCellTextRun[] | undefined;
  readonly pattern: ScPatternAttr | undefined;
  readonly onInput: (
    value: string,
    selection: readonly [number, number],
    typed?: ScInputTyping,
  ) => void;
  readonly onInputPointerDown?: (() => void) | undefined;
  readonly onInputCommand?: ((event: SyntheticEvent<HTMLElement>) => void) | undefined;
  readonly onInputSelection?: ((start: number, end: number, value: string) => void) | undefined;
  readonly onInputKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

/** Native DOM control for either the scalar cell draft or the formatted edit-engine view. @param props - Editor bindings. @returns Active cell textbox. */
export function ScCellInput(props: ScCellInputProps): React.JSX.Element {
  const { growWidth, growEditor, onInputSelection, value: draft, label, pattern, zoom = 1 } = props;
  const defaults = useMemo(() => editDefaults(pattern), [pattern]);
  const plain = useRef<HTMLInputElement>(null);
  const rich = useRef<HTMLDivElement>(null);
  const lastPaint = useRef("");
  const widthBindings = useRef<(() => void)[]>([]);
  const formatted = props.runs !== undefined;
  useLayoutEffect(
    /** Releases bindings when the rich edit surface is removed. @returns Cleanup. */ () =>
      /** Disconnects measurements for removed runs. @returns Nothing. */ () => {
        for (const unbind of widthBindings.current) unbind();
        widthBindings.current = [];
      },
    [formatted],
  );
  useLayoutEffect(
    /** Gives the new edit surface focus when the edit view switches. @returns Nothing. */ () => {
      const editor = formatted ? rich.current : plain.current;
      editor?.focus({ preventScroll: true });
      if (editor instanceof HTMLInputElement)
        editor.setSelectionRange(editor.value.length, editor.value.length);
    },
    [formatted, label],
  );
  useLayoutEffect(
    /** Projects the native EditEngine text and selection without replacing a live composition. @returns Nothing. */ () => {
      const editor = rich.current;
      if (!editor || !props.runs || editor.dataset.calcComposing) {
        lastPaint.current = "";
        return;
      }
      const state = JSON.stringify([
        props.value,
        props.runs,
        props.style?.fontSize,
        defaults,
        zoom,
      ]);
      if (lastPaint.current === state) return;
      lastPaint.current = state;
      for (const unbind of widthBindings.current) unbind();
      widthBindings.current = paintText(editor, props.value, props.runs, defaults ?? {}, zoom);
      if (editor.ownerDocument.activeElement === editor && props.selection)
        setCellInputSelection(editor, props.selection);
    },
    [props.runs, props.selection, props.value, props.style?.fontSize, defaults, zoom],
  );
  useLayoutEffect(
    /** Size the live draft in the active pane before painting it. @returns Nothing. */ () => {
      const editor = rich.current ?? plain.current;
      if (!editor) return;
      if (growWidth) growWidth(editor);
      else {
        editor.style.minWidth = "";
        editor.style.marginLeft = "";
        editor.style.marginRight = "";
      }
      if (!rich.current) return;
      editor.style.minHeight = growEditor ? `${growEditor(editor.scrollHeight)}px` : "";
    },
    [growWidth, growEditor, props.value, props.runs],
  );
  useLayoutEffect(
    /** Tracks changes in the browser selection while the editable owns focus. @returns Listener cleanup. */ () => {
      const editor = rich.current;
      if (!editor) return;
      const doc = editor.ownerDocument;
      /** Publishes the live DOM selection, excluding the browser's in-progress composition. @returns Nothing. */
      function changed(): void {
        if (!editor || doc.activeElement !== editor || editor.dataset.calcComposing) return;
        const value = editor.textContent ?? "";
        if (value !== draft) return;
        const range = readSelection(editor, true);
        if (range) onInputSelection?.(...range, value);
      }
      doc.addEventListener("selectionchange", changed);
      return /** Releases the native selection observer. @returns Nothing. */ () =>
        doc.removeEventListener("selectionchange", changed);
    },
    [formatted, draft, onInputSelection],
  );
  /** Publishes both provisional and committed drafts while preserving the browser's live composition. @param editor - Active control. @param typing - Native typing classification. @returns Nothing. */
  function applyInput(editor: HTMLElement, typing: ReturnType<typeof GetInputTyping> = []): void {
    const value =
      editor instanceof HTMLInputElement
        ? editor.value
        : editor.querySelector("br[data-edit-placeholder]")
          ? (editor.textContent ?? "")
          : (editor.innerText ?? editor.textContent ?? "");
    lastPaint.current = "";
    props.onInput(value, readSelection(editor) ?? [value.length, value.length], ...typing);
  }
  /** Leaves the provisional selection under IME control. @param event - Composition start. @returns Nothing. */
  function startComposition(event: CompositionEvent<HTMLElement>): void {
    props.onInputCommand?.(event);
    event.currentTarget.dataset.calcComposing = "true";
  }
  /** ScInputHandler tries AutoInput only after EndExtTextInput. @param event - Confirmed or cancelled composition. @returns Nothing. */
  function endComposition(event: CompositionEvent<HTMLElement>): void {
    delete event.currentTarget.dataset.calcComposing;
    applyInput(event.currentTarget, event.data ? [true] : []);
  }
  if (formatted)
    return (
      <div
        ref={rich}
        dir={props.direction}
        role="textbox"
        aria-label={props.label}
        data-office-retain-editor-focus=""
        aria-multiline="true"
        contentEditable="plaintext-only"
        onInput={
          /** Mirrors live input into the formula line. @param event - Browser edit. @returns Nothing. */
          (event) =>
            applyInput(event.currentTarget, GetInputTyping(event.nativeEvent as InputEvent))
        }
        onCompositionStart={startComposition}
        onCompositionEnd={endComposition}
        onPaste={props.onInputCommand}
        onPointerDown={props.onInputPointerDown}
        onKeyDown={props.onInputKeyDown}
        style={{ ...props.style, textDecorationLine: "none" }}
        className={props.className + " whitespace-pre overflow-auto"}
      />
    );
  return (
    <input
      ref={plain}
      dir={props.direction}
      aria-label={props.label}
      data-office-retain-editor-focus=""
      value={props.value}
      onChange={
        /** Mirrors live input into the formula line. @param event - Browser edit. @returns Nothing. */
        (event) => applyInput(event.currentTarget, GetInputTyping(event.nativeEvent as InputEvent))
      }
      onPointerDown={props.onInputPointerDown}
      onCompositionStart={startComposition}
      onCompositionEnd={endComposition}
      onPaste={props.onInputCommand}
      onSelect={
        /** Forwards native input selection. @param event - Selection event. @returns Nothing. */
        (event) => {
          const editor = event.currentTarget;
          const selection = readSelection(editor, true);
          if (selection) props.onInputSelection?.(...selection, editor.value);
        }
      }
      onKeyDown={props.onInputKeyDown}
      style={{
        ...props.style,
        ...specialTextInlineStyle(
          defaults?.color ?? COL_BLACK,
          ((defaults?.points?.[1] ?? 10) * zoom * 4) / 3,
          defaults?.contour ?? false,
          defaults?.shadow ?? false,
          defaults?.relief,
        ),
      }}
      className={props.className}
    />
  );
}

/** Reads paint defaults for every view of one EditEngine. @param pattern - Edited cell pattern. @returns Resolved text defaults. */
function editDefaults(pattern: ScPatternAttr | undefined): ScCellInputDefaults | undefined {
  return pattern
    ? {
        ...cellEditTextDefaults(pattern),
        color: cellFontColor(pattern).getFinalColor(),
        automaticColor: cellFontColor(
          pattern,
          undefined,
          ScAutoFontColorMode.IgnoreFont,
        ).getFinalColor(),
      }
    : undefined;
}

/** Paints a second view of the same draft without another keyboard or selection owner. @param props - Pane layout and live edit data. @returns Passive view. */
export function ScCellInputMirror(
  props: Pick<
    ScCellInputProps,
    | "selection"
    | "direction"
    | "growWidth"
    | "growEditor"
    | "value"
    | "zoom"
    | "style"
    | "runs"
    | "pattern"
  > & { readonly pane: number },
): React.JSX.Element {
  const ref = useRef<HTMLDivElement>(null);
  const { value, runs, pattern, zoom, growWidth, growEditor, selection } = props;
  useLayoutEffect(() => {
    const surface = ref.current;
    if (!surface) return;
    const bindings = paintText(surface, value, runs ?? [], editDefaults(pattern) ?? {}, zoom ?? 1);
    surface.style.minWidth = "";
    surface.style.marginLeft = "";
    surface.style.marginRight = "";
    surface.style.minHeight = "";
    growWidth?.(surface);
    if (growEditor) surface.style.minHeight = `${growEditor(surface.scrollHeight)}px`;
    const clear = selection && mirrorInputSelection(surface, selection);
    return () => {
      clear?.();
      for (const unbind of bindings) unbind();
    };
  }, [value, runs, pattern, zoom, growWidth, growEditor, selection]);
  return (
    <div
      ref={ref}
      dir={props.direction}
      data-calc-edit-mirror={props.pane}
      aria-hidden="true"
      className="pointer-events-none absolute z-[2] overflow-hidden whitespace-pre bg-white px-[2px] text-left"
      style={{ ...props.style, textDecorationLine: "none" }}
    />
  );
}
