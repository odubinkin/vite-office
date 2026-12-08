/** @fileoverview Browser device controls for Writer's native embedded-image insertion dialog. */
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { readBrowserFile } from "../../../vcl/browser/browser-file";
import { Graphic } from "../../../vcl/source/gdi/graph";
import { SvXMLGraphicHelper } from "../../../xmloff/source/core/xmlgrhlp";
import { Size } from "../../../tools/inc/gen";
import type { SwInsertGraphicInput, SwInsertGraphicResult } from "../../source/uibase/uiview/view2";
import { WriterDialogHeader } from "./WriterDialogHeader";

/** Decodes a locally selected image using the browser raster device. @param file - Chosen image file. @returns Opaque graphic payload and native dimensions. */
async function ReadGraphic(file: File): Promise<Graphic> {
  const encoded = new SvXMLGraphicHelper().loadGraphicFromBase64(await readBrowserFile(file));
  if (!encoded) throw new Error("Unsupported encoded image.");
  const bitmap = await createImageBitmap(file);
  try {
    const twipsPerCssPixel = 1440 / 96;
    return new Graphic(
      encoded.bytes,
      encoded.mediaType,
      new Size(bitmap.width * twipsPerCssPixel, bitmap.height * twipsPerCssPixel),
      new Size(bitmap.width, bitmap.height),
    );
  } finally {
    bitmap.close();
  }
}

/** Presents local image selection, optional preview, and native frame style. @param props - Original dialog input and completion. @returns Insert Image modal. */
export function WriterInsertGraphicDialog({
  input,
  close,
}: Readonly<{
  input: SwInsertGraphicInput;
  close: (result?: SwInsertGraphicResult) => void;
}>): React.JSX.Element {
  const fileInput = useRef<HTMLInputElement>(null);
  const previewImage = useRef<HTMLImageElement>(null);
  const [file, setFile] = useState<File>();
  const [frameStyle, setFrameStyle] = useState(input.defaultStyle);
  const [preview, setPreview] = useState(false);
  const [pending, setPending] = useState(false);
  const [error, setError] = useState(false);
  useLayoutEffect(
    /** Focuses the input used by the source file chooser. @returns Nothing. */
    () => fileInput.current?.focus(),
    [],
  );
  useEffect(
    /** Binds the temporary raster preview to the selected local file. @returns URL cleanup. */
    () => {
      const image = previewImage.current;
      if (!image || !file) return;
      const url = URL.createObjectURL(file);
      image.src = url;
      return /** Releases the local image preview. @returns Nothing. */ () =>
        URL.revokeObjectURL(url);
    },
    [preview, file],
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label="Insert Image"
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Cancels the view request on Escape. @param event - Original browser key. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.preventDefault();
          event.stopPropagation();
          close();
        }
      }
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-lg bg-white"
        onSubmit={
          /** Decodes the chosen graphic once and resolves the original request. @param event - Native form submit. @returns Completion. */
          async (event) => {
            event.preventDefault();
            if (!file || pending) return;
            setPending(true);
            setError(false);
            try {
              close({ graphic: await ReadGraphic(file), frameStyle });
            } catch {
              setError(true);
              setPending(false);
            }
          }
        }
      >
        <WriterDialogHeader title="Insert Image" onClose={close} />
        <div className="writer-dialog-content grid gap-3 p-4">
          <label className="grid gap-1">
            Image file
            <input
              ref={fileInput}
              type="file"
              accept="image/png,image/jpeg,.png,.jpg,.jpeg"
              disabled={pending}
              onChange={
                /** Records only the currently chosen image. @param event - File input. @returns Nothing. */
                (event) => {
                  setFile(event.currentTarget.files?.[0]);
                  setError(false);
                }
              }
            />
          </label>
          <label className="grid gap-1">
            Style
            <select
              className="rounded border p-1"
              disabled={pending}
              value={frameStyle}
              onChange={
                /** Selects the original frame style. @param event - Style choice. @returns Nothing. */
                (event) => setFrameStyle(event.currentTarget.value)
              }
            >
              {input.styles.map(
                /** Projects an available native frame style. @param name - Style name. @returns Select option. */
                (name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ),
              )}
            </select>
          </label>
          <label className="flex items-center gap-2">
            <input
              type="checkbox"
              checked={preview}
              onChange={
                /** Toggles the file picker preview. @param event - Preview check. @returns Nothing. */
                (event) => setPreview(event.currentTarget.checked)
              }
            />
            Preview
          </label>
          {preview && file && (
            <img
              ref={previewImage}
              alt={file.name}
              className="max-h-48 max-w-full object-contain"
            />
          )}
          {error && <p role="alert">Choose a PNG or JPEG image that can be opened.</p>}
        </div>
        <div className="writer-dialog-actions">
          <button
            type="button"
            className="writer-dialog-secondary"
            onClick={
              /** Cancels image insertion. @returns Nothing. */
              () => close()
            }
          >
            Cancel
          </button>
          <button type="submit" className="writer-dialog-primary" disabled={!file || pending}>
            Open
          </button>
        </div>
      </form>
    </div>
  );
}
