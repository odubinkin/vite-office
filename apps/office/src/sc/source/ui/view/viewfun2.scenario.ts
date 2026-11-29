/** @fileoverview Original scenario membership and cell protection pattern. */
import { ScMergeFlagAttr, ScMF, ScProtectionAttr } from "../../../inc/attrib";
import type { ScDocument } from "../../../inc/document";
import { ScPatternAttr } from "../../../inc/patattr";

/** Builds the original scenario membership and protection delta. @param doc - Workbook pattern owner. @returns Scenario pattern. */
export function CreateScenarioPattern(doc: ScDocument): ScPatternAttr {
  const pattern = new ScPatternAttr(doc.getCellAttributeHelper());
  pattern.ItemSetPut(new ScMergeFlagAttr(ScMF.Scenario));
  pattern.ItemSetPut(new ScProtectionAttr(true));
  return pattern;
}
