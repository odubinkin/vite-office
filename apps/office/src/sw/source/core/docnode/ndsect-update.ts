/** @fileoverview Applies the native Writer section visibility and protection properties. */
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { RES_PROTECT } from "../../../inc/hintids";
import { CheckNodesRange } from "../crsr/pam";
import type { SwSectionNode } from "./ndsect";
import type { SwTextNode } from "../txtnode/ndtxt";

/** Section flags exchanged by native UpdateSection and SwUndoUpdateSection. */
export interface SectionFlags {
  readonly name: string;
  readonly condition: string;
  readonly hidden: boolean;
  readonly condHidden: boolean;
  readonly protected: boolean | undefined;
}

/** Captures the authored flags and direct protection item. @param region - Native section node. @returns Exact owned flags. */
export function GetSectionFlags(region: SwSectionNode): SectionFlags {
  const section = region.GetSection();
  const { name, condition, hidden, condHidden } = section.GetSectionData();
  const item = section.GetFormat().GetAttrSet().GetItemIfSet(RES_PROTECT, false);
  return {
    name,
    condition,
    hidden,
    condHidden,
    protected: item instanceof SvxProtectItem ? item.IsContentProtected() : undefined,
  };
}

/** Finds an admissible visible paragraph outside the section in the same story and cell. @param region - Section whose layout is to be hidden. @returns A surviving paragraph, if one exists. */
export function FindVisibleOutsideSection(region: SwSectionNode): SwTextNode | undefined {
  const nodes = region.GetNodes();
  const table = region.GetTableBox();
  const fly = region.FindFlyStartNode();
  for (const forward of [false, true]) {
    const boundary = forward ? region.EndOfSectionNode() : region;
    for (
      let i = boundary.GetIndex() + (forward ? 1 : -1);
      i >= 0 && i < nodes.Count();
      i += forward ? 1 : -1
    ) {
      const text = nodes.at(i).GetTextNode();
      if (!text) continue;
      if (
        !CheckNodesRange(boundary, text, true) ||
        fly !== text.FindFlyStartNode() ||
        (table && table !== text.GetTableBox())
      )
        break;
      if (!text.IsInHiddenSection()) return text;
    }
  }
  return undefined;
}

/** Commits the admitted section flags and invalidates the layout and modified state. @param region - Connected section. @param flags - Accepted flag values. @returns Nothing. */
export function ApplySectionFlags(region: SwSectionNode, flags: SectionFlags): void {
  const section = region.GetSection();
  const data = section.GetSectionData();
  const previous = GetSectionFlags(region);
  if (previous.name !== flags.name) {
    data.name = flags.name;
    section.GetFormat().SetFormatName(flags.name, true);
  }
  data.condition = flags.condition;
  data.hidden = flags.hidden;
  data.condHidden = flags.condHidden;
  if (flags.protected !== previous.protected) {
    if (flags.protected === undefined) section.GetFormat().ResetFormatAttr(RES_PROTECT);
    else section.SetProtect(flags.protected);
  }
  region
    .GetDoc()
    .NotifyModelChange({ kind: "attribute-set-changed", nodeIndex: region.GetIndex() });
}
