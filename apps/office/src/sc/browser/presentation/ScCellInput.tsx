/** @fileoverview Browser edit controls for the worksheet's active Calc EditView. */
import {
  useLayoutEffect,
  useRef,
  type CSSProperties,
  type KeyboardEvent,
  type SyntheticEvent,
} from "react";
import type { ScCellEscapement } from "../editor/cell-escapement";

import { readSelection, setCellInputSelection } from "./cell-input-selection";

/** Actual worksheet editor bindings. */
interface ScCellInputProps {
  readonly label: string;
  readonly value: string;
  readonly style: CSSProperties | undefined;
  readonly className: string;
  readonly selection: readonly [number, number] | undefined;
  readonly escapement: readonly ScCellEscapement[] | undefined;
  readonly onInput: (value: string, selection: readonly [number, number]) => void;
  readonly onInputPointerDown?: (() => void) | undefined;
  readonly onInputCommand?: ((event: SyntheticEvent<HTMLElement>) => void) | undefined;
  readonly onInputSelection?: ((start: number, end: number, value: string) => void) | undefined;
  readonly onInputKeyDown: (event: KeyboardEvent<HTMLElement>) => void;
}

/** Paints the owned editor text and sets native DOM selection after a model edit. @param editor - Editable surface. @param value - Actual draft. @param portions - Character escapement portions. @returns Nothing. */
function paintText(
  editor: HTMLElement,
  value: string,
  portions: readonly ScCellEscapement[],
): void {
  const doc = editor.ownerDocument;
  const content = doc.createDocumentFragment();
  const points = Number.parseFloat(editor.style.fontSize) || 10;
  let position = 0;
  for (const portion of portions) {
    if (portion.start > position) content.append(value.slice(position, portion.start));
    const span = doc.createElement("span");
    span.textContent = value.slice(portion.start, portion.end);
    span.style.fontSize = `${(points * portion.size) / 100}pt`;
    span.style.verticalAlign = `${(points * portion.offset) / 100}pt`;
    content.append(span);
    position = portion.end;
  }
  if (position < value.length) content.append(value.slice(position));
  editor.replaceChildren(content);
}

/** Native DOM control for either the scalar cell draft or the formatted edit-engine view. @param props - Editor bindings. @returns Active cell textbox. */
export function ScCellInput(props: ScCellInputProps): React.JSX.Element {
  const { onInputSelection, value: draft, label } = props;
  const plain = useRef<HTMLInputElement>(null);
  const rich = useRef<HTMLDivElement>(null);
  const composing = useRef(false);
  const lastPaint = useRef("");
  const formatted = props.escapement !== undefined;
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
      if (!editor || !props.escapement || composing.current) {
        lastPaint.current = "";
        return;
      }
      const state = JSON.stringify([props.value, props.escapement, props.style?.fontSize]);
      if (lastPaint.current === state) return;
      lastPaint.current = state;
      paintText(editor, props.value, props.escapement);
      if (editor.ownerDocument.activeElement === editor && props.selection)
        setCellInputSelection(editor, props.selection);
    },
    [props.escapement, props.selection, props.value, props.style?.fontSize],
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
        const range = readSelection(editor);
        if (range) onInputSelection?.(...range, value);
      }
      doc.addEventListener("selectionchange", changed);
      return /** Releases the native selection observer. @returns Nothing. */ () =>
        doc.removeEventListener("selectionchange", changed);
    },
    [formatted, draft, onInputSelection],
  );
  /** Reads native browser input after the DOM has handled composition, deletion or insertion. @param editor - Actual control. @returns Nothing. */
  function applyInput(editor: HTMLElement): void {
    const value = editor.innerText ?? editor.textContent ?? "";
    lastPaint.current = "";
    props.onInput(value, readSelection(editor) ?? [value.length, value.length]);
  }
  if (formatted)
    return (
      <div
        ref={rich}
        role="textbox"
        aria-label={props.label}
        aria-multiline="true"
        contentEditable="plaintext-only"
        onInput={
          /** Forwards committed browser edits. @param event - Native editor event. @returns Nothing. */
          (event) => {
            if (!composing.current) applyInput(event.currentTarget);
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
        style={props.style}
        className={props.className + " whitespace-pre overflow-auto"}
      />
    );
  return (
    <input
      ref={plain}
      aria-label={props.label}
      value={props.value}
      onChange={
        /** Forwards native input text and selection. @param event - Input event. @returns Nothing. */
        (event) => {
          const editor = event.currentTarget;
          props.onInput(editor.value, [editor.selectionStart ?? 0, editor.selectionEnd ?? 0]);
        }
      }
      onPointerDown={props.onInputPointerDown}
      onCompositionStart={props.onInputCommand}
      onPaste={props.onInputCommand}
      onSelect={
        /** Forwards native input selection. @param event - Selection event. @returns Nothing. */
        (event) => {
          const editor = event.currentTarget;
          props.onInputSelection?.(
            editor.selectionStart ?? 0,
            editor.selectionEnd ?? 0,
            editor.value,
          );
        }
      }
      onKeyDown={props.onInputKeyDown}
      style={props.style}
      className={props.className}
    />
  );
}
