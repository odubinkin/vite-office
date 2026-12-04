/** @fileoverview Native section-parent repair from nodes.cxx. */
import { SwNodeIndex } from "../crsr/pam";
import { SwEndNode, SwStartNode } from "./node";

/** Original shared forward stack walk repairs parents and matching ends until the stack empties at/beyond the supplied boundary, not merely until that index. @param start - Actual starting section index. @param end - Actual lower completion boundary. @returns Nothing. */
export function SectionUpDown(start: SwNodeIndex, end: SwNodeIndex): void {
  const first = start.GetNode();
  if (!(first instanceof SwStartNode)) throw new Error("assert(SectionUpDown section start)");
  const stack: SwStartNode[] = [first],
    current = new SwNodeIndex(start, 1);
  try {
    for (;;) {
      const node = current.GetNode(),
        parent = stack.at(-1);
      if (!parent) throw new Error("assert(SectionUpDown nonempty start stack)");
      node.SetStartOfSection(parent);
      if (node instanceof SwStartNode) stack.push(node);
      else if (node instanceof SwEndNode) {
        parent.setEndOfSection(node);
        stack.pop();
        if (stack.length !== 0) {
          current.Assign(current, 1);
          continue;
        } else if (current.GetIndex() < end.GetIndex()) stack.unshift(parent.StartOfSectionNode());
        else break;
      }
      current.Assign(current, 1);
    }
  } finally {
    current.Dispose();
  }
}
