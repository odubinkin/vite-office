/** @fileoverview Registers original Writer fly and image items and their browser snapshot factories. */
import { Size } from "../../../../tools/inc/gen";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import type { SfxPoolItemFactory } from "../../../../svl/source/items/itempool";
import { SwFormatFlySplit } from "../../../inc/formatflysplit";
import { SwFormatFollowTextFlow } from "../../../inc/fmtfollowtextflow";
import {
  RES_FLY_SPLIT,
  RES_FOLLOW_TEXT_FLOW,
  RES_GRFATR_CROPGRF,
  RES_GRFATR_MIRRORGRF,
  RES_GRFATR_ROTATION,
  RES_RTL_GUTTER,
  RES_WRAP_INFLUENCE_ON_OBJPOS,
} from "../../../inc/hintids";
import { SwCropGrf, SwMirrorGrf, SwRotationGrf } from "../graphic/grfatr";

/** Binds the section's consumed default items through the original Writer pool. @param register - Pool's native registration callback. @returns Nothing. */
export function registerWriterFlyItems(
  register: (which: number, factory?: SfxPoolItemFactory) => void,
): void {
  register(
    RES_FLY_SPLIT,
    /** Restores the original boolean fly split item. @param value - Native wire value. @returns Actual item. */
    (value) => new SwFormatFlySplit(Boolean(value)),
  );
  register(
    RES_FOLLOW_TEXT_FLOW,
    /** Restores the original native containment item. @param value - Native wire value. @returns Actual item. */
    (value) => new SwFormatFollowTextFlow(Boolean(value)),
  );
  register(
    RES_GRFATR_MIRRORGRF,
    /** Restores both mirror item members. @param value - Browser wire tuple. @returns Original item. */
    (value) => {
      const item = new SwMirrorGrf();
      if (!item.PutValue(value)) throw new Error("Stored Writer graphic mirror is invalid.");
      return item;
    },
  );
  register(
    RES_GRFATR_CROPGRF,
    /** Restores an original crop item. @param value - Browser edge values. @returns Native item. */
    (value) => {
      const item = new SwCropGrf();
      if (!item.PutValue(value)) throw new Error("Stored Writer graphic crop is invalid.");
      return item;
    },
  );
  register(
    RES_GRFATR_ROTATION,
    /** Restores the original rotation and unrotated size. @param value - Wire tuple. @returns Actual rotation item. */
    (value) => {
      if (
        !Array.isArray(value) ||
        value.length !== 3 ||
        !Number.isInteger(value[0]) ||
        value[0] < 0 ||
        value[0] > 3600 ||
        !Number.isSafeInteger(value[1]) ||
        !Number.isSafeInteger(value[2])
      )
        throw new Error("Stored Writer graphic rotation is invalid.");
      const item = new SwRotationGrf(0, new Size(value[1], value[2]));
      item.SetValue(value[0]);
      return item;
    },
  );
  register(RES_WRAP_INFLUENCE_ON_OBJPOS);
  register(
    RES_RTL_GUTTER,
    /** Restores the original binding direction item. @param value - Serialized flag. @returns Native item. */
    (value) => {
      if (typeof value !== "boolean") throw new Error("Writer gutter direction is invalid.");
      return new SfxBoolItem(RES_RTL_GUTTER, value);
    },
  );
}
