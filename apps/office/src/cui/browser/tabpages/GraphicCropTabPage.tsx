/** @fileoverview Browser controls for the native shared crop tab. */
import type { FieldUnit } from "../../../tools/inc/fldunit";
import type { Graphic } from "../../../vcl/source/gdi/graph";
import { graphicImageSource } from "../../../vcl/browser/graphic-image-source";
import {
  ChangeGraphicCrop,
  ChangeGraphicCropScale,
  ChangeGraphicCropSize,
  GetGraphicCropMaximum,
  ResetGraphicCrop,
  SetOriginalGraphicCropSize,
  type GraphicCropPageInput,
  type GraphicCropPageState,
} from "../../source/tabpages/grfpage";

const sides = ["Left", "Right", "Top", "Bottom"] as const;
const axes = ["Width", "Height"] as const;

/** Presents the native Crop, Scale, and Image Size groups. @param props - Image, page state, and physical display unit. @returns Original page controls. */
export function GraphicCropTabPage({
  input,
  state,
  change,
  image,
  unit,
  disabled,
  MetricField,
  formatExtent,
}: Readonly<{
  input: GraphicCropPageInput;
  state: GraphicCropPageState;
  change: (state: GraphicCropPageState) => void;
  image: Graphic;
  unit: FieldUnit;
  disabled: boolean;
  MetricField: React.ComponentType<{
    "aria-label": string;
    value: number;
    minimum: number;
    maximum: number;
    unit: FieldUnit;
    onValueChange: (value: number) => void;
  }>;
  formatExtent: (value: number) => string;
}>): React.JSX.Element {
  const [width, height] = input.original;
  const [left, right, top, bottom] = state.crop;
  const pixels = image.GetSizePixel();
  const xPpi = Math.round((pixels.Width() * 1440) / width);
  const yPpi = Math.round((pixels.Height() * 1440) / height);
  return (
    <div className="grid gap-4">
      <fieldset disabled={disabled || !width || !height}>
        <legend>Crop</legend>
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
          <div className="grid gap-2">
            <label>
              <input
                name="graphic-crop-mode"
                type="radio"
                checked={state.keepScale}
                onChange={
                  /** Keeps the current scale when crop fields change. @returns Nothing. */ () =>
                    change({ ...state, keepScale: true })
                }
              />
              Keep scale
            </label>
            <label>
              <input
                name="graphic-crop-mode"
                type="radio"
                checked={!state.keepScale}
                onChange={
                  /** Keeps the frame extent when crop fields change. @returns Nothing. */ () =>
                    change({ ...state, keepScale: false })
                }
              />
              Keep image size
            </label>
            {([0, 1, 2, 3] as const).map(
              /** Presents one native crop edge. @param side - Edge index. @returns Crop spin. */ (
                side,
              ) => (
                <label key={side} className="grid gap-1">
                  {sides[side]}
                  <MetricField
                    unit={unit}
                    aria-label={sides[side]}
                    value={state.crop[side]}
                    minimum={-56687}
                    maximum={GetGraphicCropMaximum(input, state, side)}
                    onValueChange={
                      /** Applies this original edge change. @param value - Twip crop. @returns Nothing. */ (
                        value,
                      ) => change(ChangeGraphicCrop(input, state, side, value))
                    }
                  />
                </label>
              ),
            )}
          </div>
          {width > 0 && height > 0 && (
            <div className="grid content-start gap-2">
              <svg
                viewBox={`${Math.min(0, left)} ${Math.min(0, top)} ${width - Math.min(0, left) - Math.min(0, right)} ${height - Math.min(0, top) - Math.min(0, bottom)}`}
                role="img"
                aria-label="Crop preview"
                className="h-32 w-full"
              >
                <image href={graphicImageSource(image)} width={width} height={height} />
                <rect
                  x={left}
                  y={top}
                  width={Math.max(1, width - left - right)}
                  height={Math.max(1, height - top - bottom)}
                  fill="none"
                  stroke="currentColor"
                  strokeWidth={2}
                  vectorEffect="non-scaling-stroke"
                />
              </svg>
              <div className="flex flex-wrap gap-2">
                <output aria-label="Original image dimensions">
                  {formatExtent(width)} × {formatExtent(height)}
                  {pixels.Width() && pixels.Height() ? (
                    <>
                      {" "}
                      {xPpi}
                      {Math.abs(xPpi - yPpi) > 1 ? ` × ${yPpi}` : ""} PPI
                      <br />
                      {pixels.Width()} × {pixels.Height()} px
                    </>
                  ) : null}
                </output>
                <button
                  type="button"
                  onClick={
                    /** Restores the cropped image's original scale. @returns Nothing. */ () =>
                      change(SetOriginalGraphicCropSize(input, state))
                  }
                >
                  Original Size
                </button>
                <button
                  type="button"
                  onClick={
                    /** Clears all four crop edges. @returns Nothing. */ () =>
                      change(ResetGraphicCrop(input, state))
                  }
                >
                  Reset Crop
                </button>
              </div>
            </div>
          )}
        </div>
      </fieldset>
      <fieldset disabled={disabled || !width || !height} className="grid grid-cols-2 gap-2">
        <legend>Scale</legend>
        {([0, 1] as const).map(
          /** Presents an axis zoom spin. @param axis - Original axis. @returns Zoom field. */ (
            axis,
          ) => (
            <label key={axis}>
              {axes[axis]}{" "}
              <input
                type="number"
                min={1}
                max={9999}
                step={1}
                value={state.scale[axis]}
                onChange={
                  /** Applies native scale zoom. @param event - Number field. @returns Nothing. */ (
                    event,
                  ) => {
                    const value = event.currentTarget.valueAsNumber;
                    if (value >= 1 && value <= 9999)
                      change(ChangeGraphicCropScale(input, state, axis, Math.trunc(value)));
                  }
                }
              />
              %
            </label>
          ),
        )}
      </fieldset>
      <fieldset disabled={disabled || !width || !height} className="grid grid-cols-2 gap-2">
        <legend>Image Size</legend>
        {([0, 1] as const).map(
          /** Presents an axis metric spin. @param axis - Original axis. @returns Metric field. */ (
            axis,
          ) => (
            <label key={axis} className="grid gap-1">
              {axes[axis]}
              <MetricField
                unit={unit}
                aria-label={axes[axis]}
                value={state.size[axis]}
                minimum={23}
                maximum={input.paper[axis]}
                onValueChange={
                  /** Applies the edited image size. @param value - Physical size. @returns Nothing. */ (
                    value,
                  ) => change(ChangeGraphicCropSize(input, state, axis, value))
                }
              />
            </label>
          ),
        )}
      </fieldset>
    </div>
  );
}
