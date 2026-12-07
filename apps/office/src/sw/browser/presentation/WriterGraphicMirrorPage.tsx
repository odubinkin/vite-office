/** @fileoverview Flip controls of the original Writer Image properties page. */
import { useEffect, useRef } from "react";
import type { Graphic } from "../../../vcl/source/gdi/graph";
import type { SwGraphicMirrorDraft } from "../../source/ui/frmdlg/frmpage-graphic";

const pages = [
  ["all", "On all pages"],
  ["left", "On left pages"],
  ["right", "On right pages"],
] as const;

/** Presents the native flip axes, horizontal page choices and image preview. @param props - Original mirror draft and raster. @returns Flip controls. */
export function WriterGraphicMirrorPage({
  draft,
  change,
  angle,
  changeAngle,
  image,
  disabled,
}: Readonly<{
  draft: SwGraphicMirrorDraft;
  change: (value: SwGraphicMirrorDraft) => void;
  angle: number;
  changeAngle: (value: number) => void;
  image: Graphic;
  disabled: boolean;
}>): React.JSX.Element {
  const preview = useRef<HTMLImageElement>(null);
  useEffect(
    /** Supplies the editable preview with its original encoded image. @returns URL cleanup. */
    () => {
      const element = preview.current;
      if (!element || typeof URL.createObjectURL !== "function") return;
      const bytes = Uint8Array.from(image.GetNativeData());
      const url = URL.createObjectURL(new Blob([bytes], { type: image.mediaType }));
      element.src = url;
      return /** Releases the browser raster URL. @returns Nothing. */ () =>
        URL.revokeObjectURL(url);
    },
    [image],
  );
  return (
    <div className="grid gap-4">
      <fieldset disabled={disabled} className="grid grid-cols-[1fr_1fr] gap-3">
        <legend>Flip</legend>
        <div className="grid gap-2">
          <label>
            <input
              type="checkbox"
              checked={draft.vertical}
              onChange={
                /** Changes the vertical reflection. @returns Nothing. */ () =>
                  change({ ...draft, vertical: !draft.vertical })
              }
            />
            Vertically
          </label>
          <label>
            <input
              type="checkbox"
              checked={draft.horizontal}
              onChange={
                /** Changes whether page-side horizontal reflection is active. @returns Nothing. */ () =>
                  change({ ...draft, horizontal: !draft.horizontal })
              }
            />
            Horizontally
          </label>
          {pages.map(
            /** Renders one native physical page side. @param option - Page side and native label. @returns Radio option. */
            ([side, label]) => (
              <label key={side} className="pl-4">
                <input
                  name="graphic-mirror-pages"
                  type="radio"
                  checked={draft.pages === side}
                  disabled={!draft.horizontal}
                  onChange={
                    /** Chooses this physical page side. @returns Nothing. */ () =>
                      change({ ...draft, pages: side })
                  }
                />
                {label}
              </label>
            ),
          )}
        </div>
        <img
          ref={preview}
          alt="Image preview"
          className="max-h-40 max-w-full object-contain"
          style={{
            transform: `rotate(${-angle / 100}deg) scale(${draft.horizontal ? -1 : 1}, ${draft.vertical ? -1 : 1})`,
          }}
        />
      </fieldset>
      <fieldset disabled={disabled} className="grid gap-2">
        <legend>Rotation Angle</legend>
        <label>
          Angle
          <input
            aria-label="Angle"
            type="number"
            min={0}
            max={359.99}
            step={0.01}
            value={angle / 100}
            onChange={
              /** Sets the original precision of the degree entry. @param event - Browser spin field. @returns Nothing. */
              (event) => {
                const degrees = event.currentTarget.valueAsNumber;
                if (Number.isFinite(degrees)) changeAngle(Math.round(degrees * 100));
              }
            }
          />
        </label>
        <label>
          Default settings
          <input
            type="range"
            min={0}
            max={35999}
            step={1}
            value={angle}
            aria-valuetext={`${angle / 100}°`}
            onChange={
              /** Moves the original angle control. @param event - Browser range control. @returns Nothing. */
              (event) => changeAngle(event.currentTarget.valueAsNumber)
            }
          />
        </label>
      </fieldset>
    </div>
  );
}
