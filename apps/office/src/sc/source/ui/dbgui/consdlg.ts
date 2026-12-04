/** @fileoverview Original modeless Calc Consolidate dialog draft and reference validation. */
import { text } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScSubTotalFunc as Func } from "../../../inc/global";
import { ScConsolidateParam } from "../../core/data/global2";
import { ScAreaNameIterator, ScRangeUtil } from "../../core/tool/rangeutl";
import { ScConsolidateItem } from "../app/uiitems.consolidate";
import type { ScViewData } from "../inc/viewdata";
import { FormatNameReference } from "../namedlg/namedefdlg";

/** Original widgets that accept a sheet reference. */
export type ConsolidateField = "source" | "destination";

/** Consolidation function entries in their source UI order. */
export const consolidateFunctions = [
  [Func.SUM, "Sum"],
  [Func.CNT2, "Count"],
  [Func.AVE, "Average"],
  [Func.MAX, "Max"],
  [Func.MIN, "Min"],
  [Func.PROD, "Product"],
  [Func.CNT, "Count (numbers only)"],
  [Func.STD, "StDev (sample)"],
  [Func.STDP, "StDevP (population)"],
  [Func.VAR, "Var (sample)"],
  [Func.VARP, "VarP (population)"],
] as const;

/** Formats the original single-cell destination in the document convention. @param doc - Active workbook. @param position - Pointed cell. @returns Absolute sheet-qualified reference. */
function FormatDestination(doc: ScDocument, position: ScAddress): string {
  const value = position.Format(
    ScRefFlags.ADDR_ABS_3D,
    doc,
    new ScAddress.Details(doc.GetAddressConvention()),
  );
  try {
    return text(value);
  } finally {
    value.dispose();
  }
}

/** Owns the original consolidation reference options until OK. */
export class ScConsolidateDlg {
  readonly document: ScDocument;
  readonly namedAreas = new Map<string, string>();
  readonly ranges: string[] = [];
  readonly options: ScConsolidateParam;
  source = "";
  destination = "";

  /** Loads the saved document parameters or seeds the original selected destination. @param view - Current Calc view. @returns Draft. */
  constructor(private readonly view: ScViewData) {
    this.document = view.GetDocument();
    const saved = this.document.GetConsolidateDlgData();
    this.options = new ScConsolidateParam(saved);
    this.options.eFunction =
      consolidateFunctions.find(
        /** Finds the original function entry. @param entry - Available function. @returns Whether it matches. */
        ([func]) => func === this.options.eFunction,
      )?.[0] ?? Func.SUM;
    if (!saved) {
      const area = new ScRange();
      view.GetSimpleArea(area);
      area.PutInOrder();
      [this.options.nCol, this.options.nRow, this.options.nTab] = area.GetVars();
    }
    const { nCol, nRow, nTab, pDataAreas } = this.options;
    if (this.document.FetchTable(nTab))
      this.destination = FormatDestination(this.document, new ScAddress(nCol, nRow, nTab));
    for (const area of pDataAreas)
      if (this.document.FetchTable(area.nTab))
        this.ranges.push(
          FormatNameReference(
            this.document,
            new ScRange(
              area.nColStart,
              area.nRowStart,
              area.nTab,
              area.nColEnd,
              area.nRowEnd,
              area.nTab,
            ),
          ),
        );
    for (const [name, range] of ScAreaNameIterator(this.document))
      this.namedAreas.set(name, FormatNameReference(this.document, range, ScRefFlags.ADDR_ABS_3D));
  }

  /** Edits the selected reference field. @param field - Original edit identity. @param value - New text. @returns Nothing. */
  SetText(field: ConsolidateField, value: string): void {
    this[field] = value;
  }

  /** Fills a reference edit from the corresponding name list. @param field - Original reference control. @param name - Named entry. @returns Nothing. */
  SelectArea(field: ConsolidateField, name: string): void {
    const value = this.namedAreas.get(name) ?? "";
    this.SetText(field, field === "source" ? value : ScRangeUtil.CutPosString(value));
  }

  /** Transfers the original grid reference to the field receiving it. @param field - Active reference edit. @param range - Grid range. @returns Nothing. */
  SetReference(field: ConsolidateField, range: ScRange): void {
    this.SetText(
      field,
      field === "source"
        ? FormatNameReference(this.document, range)
        : FormatDestination(this.document, range.aStart),
    );
  }

  /** Updates the selected aggregation. @param func - Original function. @returns Nothing. */
  SetFunction(func: Func): void {
    this.options.eFunction = func;
  }

  /** Updates a native consolidation checkbox. @param name - Original parameter. @param value - New checked state. @returns Nothing. */
  SetOption(name: "bByCol" | "bByRow" | "bReferenceData", value: boolean): void {
    this.options[name] = value;
  }

  /** Adds the current source reference according to the two original parsing branches. @returns Native warning message or undefined. */
  Add(): string | undefined {
    if (!this.source) return;
    const areas = ScRangeUtil.IsAbsTabArea(this.source, this.document);
    if (areas) {
      for (const { nTab, nColStart, nRowStart, nColEnd, nRowEnd } of areas) {
        const label = FormatNameReference(
          this.document,
          new ScRange(nColStart, nRowStart, nTab, nColEnd, nRowEnd, nTab),
        );
        if (!this.ranges.includes(label)) this.ranges.push(label);
      }
      return;
    }
    const parsed = ScRangeUtil.IsAbsArea(this.source, this.document, this.view.CurrentTabForData());
    if (!parsed) return "Invalid sheet reference.";
    this.source = parsed.text;
    if (this.ranges.includes(this.source)) return "This range has already been inserted.";
    this.ranges.push(this.source);
  }

  /** Deletes the selected rows from the original multiple-selection list. @param selected - Native selection indexes. @returns Nothing. */
  Remove(selected: ReadonlySet<number>): void {
    for (let at = this.ranges.length - 1; at >= 0; --at)
      if (selected.has(at)) this.ranges.splice(at, 1);
  }

  /** Resolves the original result location and emits the typed item. @returns Item, invalid reference, or no areas. */
  Accept(): ScConsolidateItem | "invalid" | undefined {
    if (!this.ranges.length) return;
    const tab = this.view.CurrentTabForData();
    const destination = ScRangeUtil.IsAbsPos(this.destination, this.document, tab);
    if (!destination) return "invalid";
    const options = new ScConsolidateParam(this.options);
    [options.nCol, options.nRow, options.nTab] = destination.range.GetVars();
    options.SetAreas(
      this.ranges.map(
        /** Reconstitutes the source area from a list entry. @param entry - Original reference string. @returns Native area. */
        (entry) => ScRangeUtil.MakeArea(entry, this.document, tab),
      ),
    );
    return new ScConsolidateItem(options);
  }
}
