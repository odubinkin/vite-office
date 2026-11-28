/** @fileoverview Enumerates the original connected text and graphic fly formats from docfly.cxx. */
import type { SfxItemSet } from "../../../../svl/source/items/itemset";
import { SwUndoFormatAttrHelper } from "../undo/unattr";
import type { SwDoc } from "./doc";
import { SwFlyFrameFormat } from "../layout/atrfrm";
import type { SwTextNode } from "../txtnode/ndtxt";

/** Represents the native FlyCntType branches with implemented document and layout owners. */
export type SwNavigatorFlyType = "frame" | "graphic";

/** Native fly content and its text anchor, available independently of the browser paint. */
export interface SwNavigatorFly {
  readonly format: SwFlyFrameFormat;
  readonly type: SwNavigatorFlyType;
  readonly anchor: SwTextNode;
}

/** Enumerates connected represented fly formats, classifying graphic content from its section. @param document - Native document. @returns Original fly owners. */
export function GetFlyFrameFormats(document: SwDoc): SwNavigatorFly[] {
  const result: SwNavigatorFly[] = [];
  const nodes = document.GetNodes();
  for (const format of document.GetSpzFrameFormats()) {
    if (!(format instanceof SwFlyFrameFormat)) continue;
    const anchor = format.GetAnchor().GetAnchorNode()?.GetTextNode();
    const start = format.GetContent().GetContentIdx()?.GetNode();
    if (!anchor || !start?.IsStartNode() || nodes.indexOfOrUndefined(start) === undefined) continue;
    const first = nodes.at(start.GetIndex() + 1);
    if (first === start.EndOfSectionNode()) continue;
    result.push({ format, type: first.GetGrfNode() ? "graphic" : "frame", anchor });
  }
  return result;
}

/** Applies the Navigator's unique-name admission before the registered native fly rename. @param format - Connected fly format. @param name - Proposed label. @returns Whether the document changed. */
export function RenameFlyFormat(format: SwFlyFrameFormat, name: string): boolean {
  const document = format.GetDoc();
  const formats = document.GetSpzFrameFormats();
  if (
    !name ||
    name === format.GetName() ||
    !formats.IsAlive(format) ||
    formats.FindFormatByName(name)
  )
    return false;
  return document.RunModelTransaction(
    /** Broadcasts the native registered filename and marks the document modified. @returns Whether changed. */
    () => {
      format.SetFormatName(name, true);
      document.NotifyModelChange({ kind: "document-modified", modified: true });
      return true;
    },
  );
}

/** Applies admitted native fly wrap items and captures the original format notification for history. @param format - Selected fly. @param items - Native surround and opaque items. @returns Whether the format changed. */
export function SetFlyWrapAttr(format: SwFlyFrameFormat, items: SfxItemSet): boolean {
  const document = format.GetDoc();
  const undo = document.GetUndoManager();
  const helper = undo.DoesUndo() ? new SwUndoFormatAttrHelper(format) : undefined;
  try {
    if (!format.SetFormatAttrSet(items)) return false;
    const action = helper?.ReleaseUndo();
    if (action) undo.AddUndoAction(action);
    const anchor = format.GetAnchor().GetAnchorNode();
    if (anchor)
      document.NotifyModelChange({ kind: "node-content-changed", nodeIndex: anchor.GetIndex() });
    return true;
  } finally {
    helper?.Dispose();
  }
}
