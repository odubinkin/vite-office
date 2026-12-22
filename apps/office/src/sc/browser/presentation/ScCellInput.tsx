/** @fileoverview Browser edit controls for the worksheet's active Calc EditView. */
import type { ScInputTyping } from "../../source/ui/app/inputhdl";
import {
  useLayoutEffect,
  useMemo,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";
import { getCalcEditPaintScript } from "../controller/calc-selection-script";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import {
  cellEmphasisStyle,
  cellEditTextDefaults,
  type ScCellRunAttributes,
  type ScCellTextRun,
} from "../editor/cell-text-runs";
import { COL_BLACK, type Color } from "../../../tools/inc/color";
import { browserColor } from "../../../vcl/browser/color";
import { specialTextInlineStyle } from "../../../vcl/browser/special-text-paint";
import { bindCharacterWidth } from "../../../vcl/browser/character-width";
import type { ScPatternAttr } from "../../inc/patattr";
import { ScAutoFontColorMode } from "../../source/core/data/patattr";
import { cellFontColor } from "./calc-cell-text-layout";

import { FontLineStyle, FontStrikeout } from "../../../tools/inc/fontenum";
import { GetInputTyping, readSelection, setCellInputSelection } from "./cell-input-selection";

/** Actual worksheet editor bindings. */
interface ScCellInputProps {
  readonly label: string;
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

/** Source cell typography and resolved automatic foreground for the edit surface. */
interface ScCellInputDefaults extends ScCellRunAttributes {
  readonly automaticColor?: Readonly<Color>;
}

/** Paints the owned editor text and sets native DOM selection after a model edit. @param editor - Editable surface. @param value - Actual draft. @param portions - Character portions. @param defaults - Inherited cell formatting. @param zoom - Current sheet scale. @returns Retained measurements. */
function paintText(
  editor: HTMLElement,
  value: string,
  portions: readonly ScCellTextRun[],
  defaults: ScCellInputDefaults,
  zoom: number,
): (() => void)[] {
  const doc = editor.ownerDocument;
  const content = doc.createDocumentFragment();
  const points = Number.parseFloat(editor.style.fontSize) / zoom || 10;
  const native = unicode(value);
  try {
    const units = native.getStr().subarray(0, native.getLength());
    let index = 0;
    for (let pos = 0; pos < units.length;) {
      let next = portions[index];
      while (next && next.end <= pos) next = portions[++index];
      const portion = next && next.start <= pos ? next : undefined;
      const [script, scriptEnd] = getCalcEditPaintScript(units, pos);
      const end = Math.min(scriptEnd, portion?.end ?? next?.start ?? scriptEnd);
      const text = value.slice(pos, end);
      const words = portion?.wordMode ?? defaults.wordMode;
      const segments =
        words || portion?.width ? (text.match(/\r\n|\r|\n|[^\S\r\n]+|\S+/gu) ?? []) : [text];
      for (const segment of segments)
        content.append(paintRun(doc, segment, points, script, defaults, zoom, portion));
      pos = end;
    }
    // A terminal LF alone has no following line box in contenteditable.
    // Give the empty paragraph a caret without adding a model character.
    if (value.endsWith("\n")) {
      const br = doc.createElement("br");
      br.dataset.editPlaceholder = "";
      content.append(br);
    }
    editor.replaceChildren(content);
    const subscriptions: (() => void)[] = [];
    for (const run of editor.querySelectorAll<HTMLElement>("[data-font-width]")) {
      const unbind = bindCharacterWidth(run, Number(run.dataset.fontWidth));
      if (unbind) subscriptions.push(unbind);
    }
    return subscriptions;
  } finally {
    native.dispose();
  }
}

/** Applies direct run properties over the editor's current cell typography. @param doc - Browser document. @param value - Display segment. @param points - Inherited font height. @param script - Original script value. @param defaults - Fallback cell attributes. @param zoom - Current sheet scale. @param portion - Optional native run. @returns Rendered text. */
function paintRun(
  doc: Document,
  value: string,
  points: number,
  script: number,
  defaults: ScCellInputDefaults,
  zoom: number,
  portion?: ScCellTextRun,
): Node {
  const span = doc.createElement("span");
  span.textContent = value;
  const position = portion?.escapement;
  const size = (portion?.points?.[script] ?? defaults.points?.[script] ?? points) * zoom;
  const glyphSize = (size * (position?.size ?? 100)) / 100;
  span.style.fontSize = `${glyphSize}pt`;
  if (position) span.style.verticalAlign = `${(size * position.offset) / 100}pt`;
  const family = portion?.family?.[script] ?? defaults.family?.[script];
  if (family) span.style.fontFamily = family;
  const color = portion?.color === null ? defaults.automaticColor : portion?.color;
  if (color) span.style.color = browserColor(color);
  const effects = specialTextInlineStyle(
    color ?? defaults.color ?? COL_BLACK,
    (glyphSize * 4) / 3,
    portion?.contour ?? defaults.contour ?? false,
    portion?.shadow ?? defaults.shadow ?? false,
    portion?.relief ?? defaults.relief,
  );
  if (effects.textShadow) span.style.textShadow = effects.textShadow;
  if (effects.WebkitTextFillColor)
    span.style.setProperty("-webkit-text-fill-color", effects.WebkitTextFillColor);
  if (portion?.spacing !== undefined) span.style.letterSpacing = `${portion.spacing * zoom}pt`;
  if (portion?.pairKerning !== undefined)
    span.style.fontKerning = portion.pairKerning ? "normal" : "none";
  if (portion?.opticalSizing !== undefined)
    span.style.fontOpticalSizing = portion.opticalSizing ? "auto" : "none";
  if (portion?.width && portion.width !== 100 && !/[\r\n]/u.test(value))
    span.dataset.fontWidth = String(portion.width);
  Object.assign(span.style, cellEmphasisStyle(portion?.emphasis ?? defaults.emphasis));
  const weight = portion?.weight?.[script] ?? defaults.weight?.[script];
  if (weight !== undefined)
    span.style.fontWeight = String([400, 100, 200, 300, 350, 400, 500, 600, 700, 800, 900][weight]);
  const italic = portion?.italic?.[script] ?? defaults.italic?.[script];
  if (italic !== undefined)
    span.style.fontStyle = ["normal", "oblique", "italic"][italic] ?? "normal";
  const underline = portion?.underline ?? defaults.underline;
  const overline = portion?.overline ?? defaults.overline;
  const strikeout = portion?.strikeout ?? defaults.strikeout;
  if ((portion?.wordMode ?? defaults.wordMode) && !/\S/u.test(value)) return span;
  let result = span;
  if (underline?.line) result = paintLine(result, "underline", underline.line, underline.color);
  if (overline?.line) result = paintLine(result, "overline", overline.line, overline.color);
  if (strikeout)
    result = paintLine(
      result,
      "line-through",
      strikeout === FontStrikeout.STRIKEOUT_DOUBLE
        ? FontLineStyle.LINESTYLE_DOUBLE
        : FontLineStyle.LINESTYLE_SINGLE,
    );
  return result;
}

/** Places each decoration on its own inline box so line styles and colors compose. @param child - Existing glyph or decoration. @param type - CSS line position. @param line - Native line style. @param color - Resolved line color. @returns Decorated inline box. */
function paintLine(
  child: HTMLSpanElement,
  type: "underline" | "overline" | "line-through",
  line: FontLineStyle,
  color?: string,
): HTMLSpanElement {
  const span = child.ownerDocument.createElement("span");
  span.style.textDecorationLine = type;
  span.style.textDecorationStyle =
    line === FontLineStyle.LINESTYLE_DOUBLE
      ? "double"
      : line === FontLineStyle.LINESTYLE_DOTTED
        ? "dotted"
        : "solid";
  if (color) span.style.textDecorationColor = color;
  span.append(child);
  return span;
}

/** Native DOM control for either the scalar cell draft or the formatted edit-engine view. @param props - Editor bindings. @returns Active cell textbox. */
export function ScCellInput(props: ScCellInputProps): React.JSX.Element {
  const { onInputSelection, value: draft, label, pattern, zoom = 1 } = props;
  const defaults = useMemo<ScCellInputDefaults | undefined>(
    /** Reads browser paint defaults from the active cell pattern. @returns Resolved cell defaults. */ () =>
      pattern
        ? {
            ...cellEditTextDefaults(pattern),
            color: cellFontColor(pattern).getFinalColor(),
            automaticColor: cellFontColor(
              pattern,
              undefined,
              ScAutoFontColorMode.IgnoreFont,
            ).getFinalColor(),
          }
        : undefined,
    [pattern],
  );
  const plain = useRef<HTMLInputElement>(null);
  const rich = useRef<HTMLDivElement>(null);
  const composing = useRef(false);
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
      if (!editor || !props.runs || composing.current) {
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
    /** Tracks changes in the browser selection while the editable owns focus. @returns Listener cleanup. */ () => {
      const editor = rich.current;
      if (!editor) return;
      const doc = editor.ownerDocument;
      /** Publishes the live DOM selection, excluding the browser's in-progress composition. @returns Nothing. */
      function changed(): void {
        if (!editor || doc.activeElement !== editor || composing.current) return;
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
  /** Reads native browser input after the DOM has handled composition, deletion or insertion. @param editor - Actual control. @param typing - Optional native key classification. @returns Nothing. */
  function applyInput(editor: HTMLElement, typing: ReturnType<typeof GetInputTyping> = []): void {
    const value = editor.querySelector("br[data-edit-placeholder]")
      ? (editor.textContent ?? "")
      : (editor.innerText ?? editor.textContent ?? "");
    lastPaint.current = "";
    props.onInput(value, readSelection(editor) ?? [value.length, value.length], ...typing);
  }
  if (formatted)
    return (
      <div
        ref={rich}
        role="textbox"
        aria-label={props.label}
        data-office-retain-editor-focus=""
        aria-multiline="true"
        contentEditable="plaintext-only"
        onInput={
          /** Forwards committed browser edits. @param event - Native editor event. @returns Nothing. */
          (event) => {
            if (!composing.current)
              applyInput(event.currentTarget, GetInputTyping(event.nativeEvent as InputEvent));
          }
        }
        onCompositionStart={
          /** Lets the browser own the composition until it commits. @param event - Native composition event. @returns Nothing. */
          (event) => {
            composing.current = true;
            props.onInputCommand?.(event);
          }
        }
        onCompositionEnd={
          /** Forwards a finished browser composition. @param event - Native composition event. @returns Nothing. */
          (event) => {
            composing.current = false;
            applyInput(event.currentTarget);
          }
        }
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
      aria-label={props.label}
      data-office-retain-editor-focus=""
      value={props.value}
      onChange={
        /** Forwards native input text and selection. @param event - Input event. @returns Nothing. */
        (event) => {
          const editor = event.currentTarget;
          const native = event.nativeEvent as InputEvent;
          props.onInput(
            editor.value,
            [editor.selectionStart ?? 0, editor.selectionEnd ?? 0],
            ...GetInputTyping(native),
          );
        }
      }
      onPointerDown={props.onInputPointerDown}
      onCompositionStart={props.onInputCommand}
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
