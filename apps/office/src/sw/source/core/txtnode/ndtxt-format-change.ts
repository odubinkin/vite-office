/** @fileoverview Ports the anonymous-namespace format-change numbering helpers from pinned sw/source/core/txtnode/ndtxt.cxx; split from ndtxt.ts to preserve the module-size gate. */
import type { UpdateAttrHint } from "../../../inc/hints";
import {
  RES_BREAK,
  RES_KEEP,
  RES_PAGEDESC,
  RES_PARATR_SPLIT,
  RES_PARATR_LIST_ID,
  RES_PARATR_LIST_LEVEL,
  RES_PARATR_LIST_ISRESTART,
  RES_PARATR_LIST_RESTARTVALUE,
  RES_PARATR_LIST_ISCOUNTED,
  RES_PARATR_OUTLINELEVEL,
  RES_PARATR_NUMRULE,
} from "../../../inc/hintids";
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { SwNumRule } from "../doc/number";
import type { SwTextNode } from "./ndtxt";

/** Tests native outline direct-level preservation when a collection follows itself. @param node - Original paragraph. @returns Whether its directly assigned list level must survive. */
export function CopyDirectListLevel(node: SwTextNode): boolean {
  const collection = node.GetTextFormatColl();
  return (
    collection.GetNextTextFormatColl() === collection &&
    collection.IsAssignedToListLevelOfOutlineStyle() &&
    node.HasAttrListLevel()
  );
}

/** Applies represented MakeNewTextNode and SplitContentNode formatting defaults to logical paragraphs. @param prefix - Leading paragraph retaining original items. @param suffix - Prepared continuation. @param atEnd - Whether the split reaches the original text end. @param restoring - Whether redo is reusing a detached continuation. @returns Nothing. */
export function PrepareSplitTextNodeFormat(
  prefix: SwTextNode,
  suffix: SwTextNode,
  atEnd: boolean,
  restoring: boolean,
): void {
  if (restoring) {
    suffix.ResetAllAttr();
    suffix.ChgFormatColl(prefix.GetTextFormatColl(), false);
  }
  const direct = prefix.GetpSwAttrSet();
  if (direct) suffix.SetAttr(direct);
  // Direct flow attributes belong to the leading paragraph after MakeNewTextNode.
  for (const which of [RES_PAGEDESC, RES_BREAK, RES_KEEP, RES_PARATR_SPLIT])
    suffix.ResetAttr(which);
  const collection = prefix.GetTextFormatColl(),
    parentIsOutline = prefix.IsOutline(),
    setListLevel = !CopyDirectListLevel(prefix);
  prefix.ChgFormatColl(collection, setListLevel);
  if (atEnd) {
    const following = collection.GetNextTextFormatColl();
    if (following !== collection && parentIsOutline && suffix.GetNumRule() !== undefined)
      suffix.ResetAttr(RES_PARATR_NUMRULE);
    suffix.ChgFormatColl(following, setListLevel);
  }
  for (const which of [
    RES_PARATR_LIST_ISRESTART,
    RES_PARATR_LIST_RESTARTVALUE,
    RES_PARATR_LIST_ISCOUNTED,
  ])
    suffix.ResetAttr(which);
  if (suffix.GetNumRule() === undefined || (parentIsOutline && !suffix.IsOutline())) {
    suffix.ResetAttr(RES_PARATR_LIST_ID);
    suffix.ResetAttr(RES_PARATR_LIST_LEVEL);
  }
}

/** Resets the five paragraph list attributes after leaving a list style. @param node - Changed paragraph. @returns Nothing. */
function lcl_ResetParAttrs(node: SwTextNode): void {
  for (const which of [
    RES_PARATR_LIST_ID,
    RES_PARATR_LIST_LEVEL,
    RES_PARATR_LIST_ISRESTART,
    RES_PARATR_LIST_RESTARTVALUE,
    RES_PARATR_LIST_ISCOUNTED,
  ])
    node.ResetAttr(which);
}

/** Applies the source-owned transition after a numbering or paragraph style change. @param node - Changed paragraph. @param rule - Effective rule name. @param oldRule - Retained record's former rule name. @param ruleSet - Whether a rule is set. @param paragraphStyleChanged - Whether to reset paragraph attributes. @returns Nothing. */
export function HandleApplyTextNodeFormatChange(
  node: SwTextNode,
  rule: string,
  oldRule: string,
  ruleSet: boolean,
  paragraphStyleChanged: boolean,
): void {
  if (rule !== oldRule) {
    if (ruleSet) {
      if (rule.length === 0) {
        node.RemoveFromList();
        if (paragraphStyleChanged) lcl_ResetParAttrs(node);
      } else {
        node.RemoveFromList();
        if (rule === SwNumRule.GetOutlineRuleName()) {
          const level = node.GetTextFormatColl().GetAssignedOutlineStyleLevel();
          if (level >= 0 && level < 10) node.SetAttrListLevel(level);
        }
        node.AddToList();
      }
    } else {
      node.RemoveFromList();
      if (paragraphStyleChanged) {
        lcl_ResetParAttrs(node);
        if ((node.GetAttr(RES_PARATR_OUTLINELEVEL, false) as SfxUInt16Item).GetValue() > 0)
          node.SetEmptyListStyleDueToSetOutlineLevelAttr();
      }
    }
  } else if (rule.length > 0 && !node.IsInList()) node.AddToList();
}

/** Resolves owned and effective rules after explicit collection reparenting. @param node - Changed paragraph. @returns Nothing. */
export function HandleModifyAtTextNodeFormatChange(node: SwTextNode): void {
  let ruleSet = false;
  let rule = "";
  let oldRule = "";
  if (node.GetNodes().IsDocNodes()) {
    oldRule = node.GetNum()?.GetNumRule()?.GetName() ?? "";
    if (
      node.IsEmptyListStyleDueToSetOutlineLevelAttr() &&
      node.GetTextFormatColl().GetNumRule().GetValue().length > 0
    )
      node.ResetEmptyListStyleDueToResetOutlineLevelAttr();
    const effectiveRule = node.GetNumRule();
    if (effectiveRule !== undefined) {
      ruleSet = true;
      rule = effectiveRule.GetName();
    }
  }
  HandleApplyTextNodeFormatChange(node, rule, oldRule, ruleSet, true);
}

/** Native DontExpandFormat boundary flags, optionally moving paragraph character items into text attributes at EOF. @param node - Native text owner. @param index - Content boundary. @param flag - New expansion flag. @param formatToText - Whether to move paragraph items at EOF. @returns Whether any flag changed. */
export function DontExpandFormat(
  node: SwTextNode,
  index: number,
  flag = true,
  formatToText = true,
): boolean {
  if (formatToText && index === node.Len()) node.FormatToTextAttr(node);
  const hints = node.GetpSwpHints();
  let changed = false;
  if (hints !== undefined) {
    for (let i = hints.GetLastPosSortedByEnd(index); i >= 0; i--) {
      const hint = hints.GetSortedByEnd(i),
        end = hint.End();
      if (end === undefined) continue;
      if (end !== index) break;
      if (flag !== hint.DontExpand() && !hint.IsLockExpandFlag() && end > hint.GetStart()) {
        hint.SetDontExpand(flag);
        changed = true;
      }
    }
  }
  return changed;
}

/** Runs the original generic range-notification branch against the actual node and outline owner, followed by the existing document projection binding. @param node - Canonical node. @param hint - Native borrowed range hint. @returns Nothing. */
export function TriggerTextNodeUpdate(node: SwTextNode, hint: UpdateAttrHint): void {
  node.CallSwClientNotify(hint);
  node.GetDoc().NotifyModelChange({
    kind: "attribute-set-changed",
    nodeIndex: node.GetNodes().indexOfOrUndefined(node),
  });
  if (!node.GetDoc().IsInDtor()) node.GetNodes().UpdateOutlineNode(node);
}
