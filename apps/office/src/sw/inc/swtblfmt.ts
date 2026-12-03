/** @fileoverview Owns Writer row frame item sets from swtblfmt.hxx and aTableLineSetRange. */
import { SwClient, SwIterator, type SwModify, LegacyModifyHint } from "./calbck";

import { SwFrameFormat } from "../source/core/layout/atrfrm";
import type { SwAttrPool } from "../source/core/attr/swatrset";
import { SwTableBox } from "../source/core/table/swtable";
import {
  SwTableBoxFormula,
  SwTableBoxNumFormat,
  SwTableBoxValue,
  getSwDefaultTextFormat,
} from "../source/core/attr/cellatr";
import { RES_BOXATR_FORMAT, RES_BOXATR_FORMULA, RES_BOXATR_VALUE } from "./hintids";
import { AttrSetChangeHint, type SwModelHint } from "./hints";
import { BoxAttributeChanged } from "../source/core/table/swtable.numformat";
/** Native row frame format shares a document-owned item set among registered clients. */
export class SwTableLineFormat extends SwFrameFormat {
  /** Creates the native row format with exact pinned row WhichId ranges. @param pool - Document pool. @param derivedFrom - Default frame parent. @returns Nothing. */
  public constructor(pool: SwAttrPool, derivedFrom?: SwFrameFormat) {
    super(
      pool,
      "",
      [
        [92, 93],
        [101, 102],
        [108, 108],
        [110, 110],
        [112, 112],
        [115, 117],
        [132, 132],
        [140, 140],
        [163, 163],
      ],
      derivedFrom,
    );
  }
  /** Assigns independent native attributes and inheritance without copying clients or name. @param source - Original frame format. @returns Nothing. */
  public CopyFormatFrom(source: SwTableLineFormat): void {
    this.ResetAllFormatAttr();
    this.SetFormatAttrSet(source.GetAttrSet());
    this.SetDerivedFrom(source.DerivedFrom());
    this.SetAuto(source.IsAuto());
  }
  /** Publishes row format inheritance changes to its clients. @returns Nothing. */
  protected override NotifyFormatInheritance(): void {
    this.CallSwClientNotify({ kind: "format-inheritance-changed", formatId: this.GetName() });
  }
}

/** Native cell frame format shares item sets among original registered box clients. */
export class SwTableBoxFormat extends SwFrameFormat {
  /** Creates exact native box ranges and inheritance. @param pool - Document pool. @param derivedFrom - Native default parent. @returns Nothing. */
  public constructor(pool: SwAttrPool, derivedFrom?: SwFrameFormat) {
    super(
      pool,
      "",
      [
        [92, 93],
        [101, 102],
        [108, 108],
        [110, 110],
        [112, 112],
        [115, 117],
        [130, 130],
        [140, 140],
        [160, 162],
        [163, 163],
      ],
      derivedFrom,
    );
  }
  /** Copies native items and inheritance without copying clients or name. @param source - Original native owner. @returns Nothing. */
  public CopyFormatFrom(source: SwTableBoxFormat): void {
    this.ResetAllFormatAttr();
    this.SetFormatAttrSet(source.GetAttrSet());
    this.SetDerivedFrom(source.DerivedFrom());
    this.SetAuto(source.IsAuto());
  }
  /** Rebinds the stored non-shareable formula after the item set clones it. @returns Nothing. */
  protected override SetModifyAtAttr(): void {
    const formula = this.GetAttrSet().GetItemIfSet(RES_BOXATR_FORMULA, false);
    if (formula instanceof SwTableBoxFormula) formula.ChgDefinedIn(this);
  }
  /** Converts numeric cell content from the original format and value notification. @param source - Native notifier. @param hint - Format notification. @returns Nothing. */
  public override SwClientNotify(source: SwModify, hint: SwModelHint): void {
    if (!this.IsModifyLocked() && source === this) {
      const changes = hint instanceof AttrSetChangeHint ? hint.m_pNew?.GetChgSet() : undefined;
      const legacy = hint instanceof LegacyModifyHint ? hint.m_pNew : undefined;
      const format =
        changes?.GetItemIfSet(RES_BOXATR_FORMAT, false) ??
        (legacy instanceof SwTableBoxNumFormat ? legacy : undefined);
      const formula =
        changes?.GetItemIfSet(RES_BOXATR_FORMULA, false) ??
        (legacy instanceof SwTableBoxFormula ? legacy : undefined);
      const value =
        changes?.GetItemIfSet(RES_BOXATR_VALUE, false) ??
        (legacy instanceof SwTableBoxValue ? legacy : undefined);
      if (format || formula || value) {
        const box = this.GetTableBox();
        if (box) {
          const current = this.GetAttrSet().Get(RES_BOXATR_FORMAT) as SwTableBoxNumFormat;
          const previous =
            hint instanceof AttrSetChangeHint
              ? hint.m_pOld?.GetChgSet().Get(RES_BOXATR_FORMAT)
              : hint instanceof LegacyModifyHint
                ? hint.m_pOld
                : undefined;
          const oldKey =
            value && !this.GetDoc().GetNumberFormatter().IsTextFormat(current.GetValue())
              ? getSwDefaultTextFormat()
              : format instanceof SwTableBoxNumFormat && previous instanceof SwTableBoxNumFormat
                ? previous.GetValue()
                : current.GetValue();
          BoxAttributeChanged(
            box,
            oldKey,
            current.GetValue(),
            formula instanceof SwTableBoxFormula,
          );
        }
      }
    }
    super.SwClientNotify(source, hint);
  }
  /** Reads the first original box client as the native iterator does. @returns Original box or absent. */
  public GetTableBox(): SwTableBox | undefined {
    let box: SwTableBox | undefined;
    for (const client of new SwIterator(SwClient, this)) {
      if (client instanceof SwTableBox) {
        box = client;
        break;
      }
      continue;
    }
    return box;
  }
  /** Publishes native inheritance changes to registered clients. @returns Nothing. */
  protected override NotifyFormatInheritance(): void {
    this.CallSwClientNotify({ kind: "format-inheritance-changed", formatId: this.GetName() });
  }
}
