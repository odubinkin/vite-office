/** @fileoverview Native English function descriptions and argument signatures for the represented Calc formula catalog. */
import { OpCode } from "../../../../formula/inc/opcode";
import {
  ScFunctionResources,
  type ScFunctionParameter,
  type ScFunctionResource,
} from "./funcdesc.data";

/** Native function description used by Calc's arguments and function-name tips. */
export class ScFuncDesc {
  readonly opcode: OpCode;
  readonly name: string;
  readonly description: string;
  readonly category: number;
  private readonly parameters: ScFunctionResource[3];
  private readonly repeating: number;

  /** Adopts one compiled function's native resources. @param resource - Original descriptor fields. @returns Function descriptor. */
  constructor([opcode, name, description, parameters, repeating, category]: ScFunctionResource) {
    this.opcode = opcode;
    this.name = name;
    this.description = description;
    this.parameters = parameters;
    this.repeating = repeating;
    this.category = category;
  }

  /** Returns the initial displayed argument count. @returns Fixed parameters and the first variadic group. */
  GetParameterCount(): number {
    return this.parameters.length;
  }

  /** Returns the native number of arguments in a repeated group. @returns Repeat width. */
  GetVarArgs(): number {
    return this.repeating;
  }

  /** Reads an argument in the expanded native edit dialog. @param index - Actual argument position. @returns Label, description and optional flag. */
  GetParameter(index: number): ScFunctionParameter | undefined {
    const fixed = this.parameters.length - this.repeating;
    if (index < fixed || !this.repeating) return this.parameters[index];
    const relative = index - fixed;
    const parameter = this.parameters[fixed + (relative % this.repeating)];
    return (
      parameter && [
        parameter[0] + (Math.floor(relative / this.repeating) + 1),
        parameter[1],
        parameter[2],
      ]
    );
  }

  /** Reads the argument description shown in the Functions sidebar. @param separator - Native argument separator. @returns Original parameter list. */
  GetParamList(separator: string): string {
    return this.GetSignature(separator).slice(this.name.length + 2, -2);
  }

  /** Builds the native SID_INS_FUNCTION parameter tokens up to the first optional argument. @returns Inserted argument placeholders. */
  GetInsertParameters(): readonly string[] {
    const first = this.parameters[0];
    if (!first) return [];
    const result = [first[0].trim().replaceAll(" ", "_")];
    if (this.parameters.length === this.repeating) return result;
    for (const [label, , optional] of this.parameters.slice(1)) {
      if (optional) break;
      result.push(label.trim().replaceAll(" ", "_"));
    }
    return result;
  }

  /** Formats the original signature, with Calc's optional active argument marker. @param separator - Native grammar argument separator. @param active - Zero-based current argument. @returns Function signature. */
  GetSignature(separator: string, active = -1): string {
    if (!this.parameters.length) return this.name + "()";
    const fixed = this.parameters.length - this.repeating;
    const labels: string[] = [];
    const parameter =
      active < this.parameters.length
        ? active
        : this.repeating
          ? this.parameters.length - 1 - ((active + 1 - this.parameters.length) % this.repeating)
          : this.parameters.length - 1;
    const count = this.parameters.length + this.repeating;
    const marker = Math.min(active, count - Number(!this.repeating));
    for (let i = 0; i < count; i++) {
      const variable = i >= fixed;
      const index = variable ? fixed + ((i - fixed) % this.repeating) : i;
      const label = this.parameters[index]?.[0] ?? "";
      const suffix = variable ? Math.floor((i - fixed) / this.repeating) + 1 : "";
      labels.push((i === marker ? "►" : "") + label + suffix);
    }
    let text = "";
    for (let i = 0; i < labels.length; i++) {
      text += labels[i];
      if (i === labels.length - 1 && !this.repeating) break;
      const paired = this.repeating === 2 && i >= fixed && (i - fixed) % 2 === 0;
      text += separator + (paired ? "" : " ");
    }
    if (this.repeating) text += (marker === count ? "►" : "") + "... ";
    const description = this.parameters[parameter]?.[1];
    return `${this.name}( ${text}\u00a0)` + (description ? " : " + description : "");
  }
}

/** Native function catalog derived only from represented opcodes and the existing EDATE add-in. */
export const ScFunctionList: readonly ScFuncDesc[] = [
  ...ScFunctionResources.map(
    /** Creates the native descriptor of one represented function. @param resource - Source resource. @returns Function descriptor. */
    (resource) => new ScFuncDesc(resource),
  ),
  new ScFuncDesc([
    OpCode.ocExternal,
    "EDATE",
    "Returns the serial number of the date that is a specified number of months before or after the start date",
    [
      ["Start date", "The start date", false],
      ["Months", "Number of months before or after the start date", false],
    ],
    0,
    11,
  ]),
];
