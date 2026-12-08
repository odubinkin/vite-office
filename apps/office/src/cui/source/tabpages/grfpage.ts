/** @fileoverview Original shared crop tab's geometry exchange. */
import type { GraphicCropValues } from "../../../svx/source/items/grfitem";

/** Absolute twip size or integer magnification on each axis. */
type CropSize = readonly [width: number, height: number];

const axisSides = [
  [0, 1],
  [2, 3],
] as const;
const oppositeSides = [1, 0, 3, 2] as const;

/** Native crop page draft with original and effective image metrics. */
export interface GraphicCropPageState {
  readonly crop: GraphicCropValues;
  readonly size: CropSize;
  readonly scale: CropSize;
  readonly keepScale: boolean;
  readonly originalSize: boolean;
}

/** Row, original bounds, and paper bounds of the shared crop page. */
export interface GraphicCropPageInput {
  readonly crop: GraphicCropValues;
  readonly original: CropSize;
  readonly paper: CropSize;
  readonly keepScale: boolean;
}

/** Sets one element of a native size pair. @param size - Current pair. @param axis - Width or height. @param value - New dimension. @returns Independent pair. */
function setDimension(size: CropSize, axis: 0 | 1, value: number): CropSize {
  return axis === 0 ? [value, size[1]] : [size[0], value];
}

/** Returns uncropped image extent on an axis. @param input - Image context. @param crop - Current edges. @param axis - Width or height. @returns Retained extent. */
function retained(input: GraphicCropPageInput, crop: GraphicCropValues, axis: 0 | 1): number {
  const [start, end] = axisSides[axis];
  return input.original[axis] - crop[start] - crop[end];
}

/** Clamps the native scale spin range after its unsigned-short conversion. @param scale - Original computed zoom. @returns Displayed scale. */
function constrainScale(scale: number): number {
  return Math.max(1, Math.min(9999, scale & 0xffff));
}

/** Calculates zoom fields with native rounding and invalid-width fallback. @param input - Image context. @param state - Current page. @returns Updated page. */
function calcZoom(input: GraphicCropPageInput, state: GraphicCropPageState): GraphicCropPageState {
  const width = retained(input, state.crop, 0);
  const height = retained(input, state.crop, 1);
  const horizontal =
    width > 0 ? Math.trunc((Math.trunc((state.size[0] * 1000) / width) + 5) / 10) : 0;
  const vertical =
    height > 0 ? Math.trunc((Math.trunc((state.size[1] * 1000) / height) + 5) / 10) : 0;
  return { ...state, scale: [constrainScale(horizontal), constrainScale(vertical)] };
}

/** Activates the shared page with the current frame size and pending crop. @param input - Original image and viewer preference. @param size - Latest exchanged frame dimensions. @param resume - Pending crop state between tabs. @returns Active page. */
export function ActivateGraphicCropPage(
  input: GraphicCropPageInput,
  size: CropSize,
  resume?: GraphicCropPageState,
): GraphicCropPageState {
  const crop: [number, number, number, number] = [...(resume?.crop ?? input.crop)];
  for (const axis of [0, 1] as const) {
    const [left, right] = axisSides[axis];
    if (crop[left] + crop[right] < -input.original[axis])
      crop[left] = crop[right] = Math.trunc(input.original[axis] / -3);
  }
  return calcZoom(input, {
    crop,
    size,
    keepScale: resume?.keepScale ?? input.keepScale,
    originalSize: false,
    scale: [100, 100],
  });
}

/** Calculates the native maximum crop at an edge. @param input - Image context. @param state - Current fields. @param side - Image edge. @returns Maximum crop in twips. */
export function GetGraphicCropMaximum(
  input: GraphicCropPageInput,
  state: GraphicCropPageState,
  side: 0 | 1 | 2 | 3,
): number {
  return (
    Math.trunc((input.original[side < 2 ? 0 : 1] * 10) / 11) -
    Math.max(0, state.crop[oppositeSides[side]])
  );
}

/** Applies the native zoom spin handler. @param input - Image context. @param state - Current fields. @param axis - Width or height. @param value - Percent. @returns New page. */
export function ChangeGraphicCropScale(
  input: GraphicCropPageInput,
  state: GraphicCropPageState,
  axis: 0 | 1,
  value: number,
): GraphicCropPageState {
  const scale = constrainScale(value);
  const size = Math.max(
    23,
    Math.min(input.paper[axis], Math.trunc((retained(input, state.crop, axis) * scale) / 100)),
  );
  return {
    ...state,
    scale: setDimension(state.scale, axis, scale),
    size: setDimension(state.size, axis, size),
  };
}

/** Applies the native image size spin handler. @param input - Image context. @param state - Current fields. @param axis - Width or height. @param value - New length. @returns New page. */
export function ChangeGraphicCropSize(
  input: GraphicCropPageInput,
  state: GraphicCropPageState,
  axis: 0 | 1,
  value: number,
): GraphicCropPageState {
  const scale = constrainScale(
    Math.trunc((value * 100) / (retained(input, state.crop, axis) || 1)),
  );
  return {
    ...state,
    size: setDimension(state.size, axis, value),
    scale: setDimension(state.scale, axis, scale),
  };
}

/** Applies the native crop handler for the edited edge. @param input - Image context. @param state - Current fields. @param side - Image edge. @param value - Crop in twips. @returns New page. */
export function ChangeGraphicCrop(
  input: GraphicCropPageInput,
  state: GraphicCropPageState,
  side: 0 | 1 | 2 | 3,
  value: number,
): GraphicCropPageState {
  const axis = side < 2 ? 0 : 1;
  const crop: [number, number, number, number] = [...state.crop];
  crop[side] = Math.min(value, GetGraphicCropMaximum(input, state, side));
  const zoom = state.scale[axis];
  if (
    state.keepScale &&
    Math.trunc((retained(input, crop, axis) * zoom) / 100) >= input.paper[axis]
  )
    crop[side] =
      input.original[axis] -
      Math.trunc((input.paper[axis] * 100) / zoom) -
      crop[oppositeSides[side]];
  const next = { ...state, crop };
  return state.keepScale ? ChangeGraphicCropScale(input, next, axis, zoom) : calcZoom(input, next);
}

/** Restores the uncropped extent while retaining both zoom values. @param input - Image context. @param state - Current fields. @returns New page. */
export function ResetGraphicCrop(
  input: GraphicCropPageInput,
  state: GraphicCropPageState,
): GraphicCropPageState {
  return ChangeGraphicCropScale(
    input,
    ChangeGraphicCropScale(input, { ...state, crop: [0, 0, 0, 0] }, 0, state.scale[0]),
    1,
    state.scale[1],
  );
}

/** Sets the original cropped size and 100 percent scale. @param input - Image context. @param state - Current fields. @returns New page. */
export function SetOriginalGraphicCropSize(
  input: GraphicCropPageInput,
  state: GraphicCropPageState,
): GraphicCropPageState {
  return {
    ...ChangeGraphicCropScale(input, ChangeGraphicCropScale(input, state, 0, 100), 1, 100),
    originalSize: true,
  };
}
