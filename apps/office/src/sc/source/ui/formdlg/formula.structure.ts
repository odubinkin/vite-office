/** @fileoverview Native Function Wizard token tree from FormulaDlg_Impl::MakeTree. */
import type { FormulaCall } from "../../../../formula/source/ui/dlg/FormulaHelper";
import { FormulaError } from "../../../../formula/inc/errorcodes";
import { OpCode } from "../../../../formula/inc/opcode";
import { FormulaFAPToken, type FormulaToken } from "../../../../formula/inc/token";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import type { ScAddress } from "../../../inc/address";
import { ScCompiler } from "../../../inc/compiler";
import type { ScDocument } from "../../../inc/document";
import { ScTokenArray } from "../../../inc/tokenarray";

/** Structure-page node from the actual Calc formula token array. */
export interface ScFormulaTreeNode {
  readonly label: string;
  readonly opcode: OpCode;
  readonly children: readonly ScFormulaTreeNode[];
  readonly call?: FormulaCall | undefined;
}

/** Builds the original formula token tree using the compiler's wizard jump mode. @param doc - Workbook. @param position - Original reference position. @param source - Live formula draft. @param calls - Source call positions. @returns Structure roots. */
export function GetFormulaStructure(
  doc: ScDocument,
  position: ScAddress,
  source: string,
  calls: readonly FormulaCall[],
): readonly ScFormulaTreeNode[] {
  const value = unicode(source.replaceAll("\n", ""));
  let code: ScTokenArray | undefined;
  try {
    const grammar = doc.GetGrammar();
    code = new ScCompiler(doc, position, grammar).CompileString(value);
    if (code.GetCodeError() !== FormulaError.NONE || !code.GetLen()) return [];
    const compiler = new ScCompiler(doc, position, code, grammar);
    compiler.EnableJumpCommandReorder(false);
    compiler.CompileTokenArray();
    const stack: ScFormulaTreeNode[] = [];
    for (const token of code.GetCode() ?? []) {
      const opcode = token.GetOpCode();
      if (opcode === OpCode.ocStop) continue;
      const parameterCount = token.GetParamCount();
      const args = stack.splice(Math.max(0, stack.length - parameterCount));
      const collapse =
        opcode === OpCode.ocAdd || opcode === OpCode.ocMul || opcode === OpCode.ocAmpersand;
      const children = collapse ? FlattenOperator(args, opcode) : args;
      const label = FormatToken(doc, position, token);
      stack.push({ label, opcode, children });
    }
    const positions = new Map<string, FormulaCall[]>();
    for (const call of calls) {
      const name = call.name.toUpperCase();
      const group = positions.get(name) ?? [];
      group.push(call);
      positions.set(name, group);
    }
    return BindStructureCalls(stack.slice(-1), positions);
  } catch (error) {
    if (error instanceof Error && error.message.includes("not implemented")) return [];
    throw error;
  } finally {
    code?.Clear();
    value.dispose();
  }
}

/** Serializes the original token behind a wizard-only FAP token. @param doc - Original workbook. @param position - Original reference position. @param token - Parsed token. @returns Token label. */
function FormatToken(doc: ScDocument, position: ScAddress, token: FormulaToken): string {
  const original = token instanceof FormulaFAPToken ? token.GetFAPOrigToken() : token;
  if (!original) return "";
  const value = new OUString();
  const owner = new ScTokenArray(doc);
  try {
    owner.AddToken(original);
    new ScCompiler(doc, position, owner, doc.GetGrammar()).CreateStringFromTokenArray(value);
    return text(value);
  } finally {
    owner.Clear();
    value.dispose();
  }
}

/** Collapses repeated associative operators into the original Structure group. @param nodes - Parsed operands. @param opcode - Current operator. @returns Group children. */
function FlattenOperator(nodes: readonly ScFormulaTreeNode[], opcode: OpCode): ScFormulaTreeNode[] {
  return nodes.flatMap(
    /** Projects the same-opcode children or retains an independent node. @param node - Operand tree. @returns Displayed nodes. */
    (node) => (node.opcode === opcode ? node.children : [node]),
  );
}

/** Assigns lexical call locations in the original tree traversal order. @param nodes - Token nodes. @param positions - Remaining source calls by name. @returns Nodes associated with editable function locations. */
function BindStructureCalls(
  nodes: readonly ScFormulaTreeNode[],
  positions: ReadonlyMap<string, FormulaCall[]>,
): ScFormulaTreeNode[] {
  return nodes.map(
    /** Adds the matching original occurrence to a token node. @param node - Token tree. @returns Editable tree node. */
    (node) => ({
      ...node,
      call: positions.get(node.label.toUpperCase())?.shift(),
      children: BindStructureCalls(node.children, positions),
    }),
  );
}
