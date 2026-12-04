/** @fileoverview Applies the native Writer section data and format properties. */
import { SvxIndentValue, SvxLRSpaceItem } from "../../../../editeng/inc/lrspitem";
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { SvxBrushItem } from "../../../../editeng/source/items/frmitems.brush";
import { SfxItemSet } from "../../../../svl/source/items/itemset";
import { RES_BACKGROUND, RES_LR_SPACE, RES_PROTECT } from "../../../inc/hintids";
import { writerColorFromPrimitive, writerColorValue } from "../attr/swatrset";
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

/** Values exchanged by the section properties dialog for the represented native items. */
export interface SectionLayoutOptions {
  readonly before: number;
  readonly after: number;
  readonly background: string;
}

/** Options page output keeps the two indents together in one RES_LR_SPACE item. */
export interface SectionLayoutChanges {
  readonly indents?: Pick<SectionLayoutOptions, "before" | "after">;
  readonly background?: string;
}

/** Reads effective section format values through the native attribute set. @param region - Connected section. @returns Section indents in twips and brush color. */
export function GetSectionLayoutOptions(region: SwSectionNode): SectionLayoutOptions {
  const format = region.GetSection().GetFormat();
  const space = format.GetLRSpace();
  const brush = format.GetAttrSet().Get(RES_BACKGROUND) as SvxBrushItem;
  const color = brush.GetColor();
  return {
    before: space.ResolveLeft(),
    after: space.ResolveRight(),
    background: color.IsFullyTransparent() ? "transparent" : writerColorValue(color, "transparent"),
  };
}

/** Resolves the enclosing section frames in the text node's immediate layout container. @param node - Paragraph to lay out. @returns Accumulated physical indents and effective visible brush, if inside a section. */
export function GetParagraphSectionLayout(node: SwTextNode): SectionLayoutOptions | undefined {
  const section = node.StartOfSectionNode().GetSectionNode();
  if (!section) return undefined;
  let { before, after, background } = GetSectionLayoutOptions(section);
  for (
    let parent = section.StartOfSectionNode().GetSectionNode();
    parent;
    parent = parent.StartOfSectionNode().GetSectionNode()
  ) {
    const outer = GetSectionLayoutOptions(parent);
    before += outer.before;
    after += outer.after;
    if (background === "transparent") background = outer.background;
  }
  return { before, after, background };
}

/** Builds the represented native item delta emitted by the Options pages. @param region - Connected section. @param options - Accepted modifications. @returns Owned item set for the section update. */
export function MakeSectionLayoutItems(
  region: SwSectionNode,
  options: SectionLayoutChanges,
): SfxItemSet {
  const items = new SfxItemSet(region.GetDoc().GetAttrPool(), [
    [RES_LR_SPACE, RES_LR_SPACE],
    [RES_BACKGROUND, RES_BACKGROUND],
  ]);
  const { indents, background } = options;
  if (indents)
    items.Put(
      new SvxLRSpaceItem(
        SvxIndentValue.twips(indents.before),
        SvxIndentValue.twips(indents.after),
        SvxIndentValue.zero(),
        RES_LR_SPACE,
      ),
    );
  if (background !== undefined)
    items.Put(
      new SvxBrushItem(writerColorFromPrimitive(background, "transparent"), RES_BACKGROUND),
    );
  return items;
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
