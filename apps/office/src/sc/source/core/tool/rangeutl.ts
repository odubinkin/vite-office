/** @fileoverview Native Calc range string conversion and named-area lookup over the document reference owners. */
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { ScAddress, ScRange, ScRefFlags } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScRangeList } from "../../../inc/rangelst";
import type { AddressConvention } from "../../../../formula/inc/grammar";

/** Original single-sheet source area used by Calc consolidation. */
export class ScArea {
  /** Initializes the native coordinates. @param nTab - Sheet. @param nColStart - First column. @param nRowStart - First row. @param nColEnd - Last column. @param nRowEnd - Last row. @returns The initialized ScArea instance. */
  constructor(
    public nTab = 0,
    public nColStart = 0,
    public nRowStart = 0,
    public nColEnd = 0,
    public nRowEnd = 0,
  ) {}

  /** Copies the original stored coordinates. @returns Independent area value. */
  clone(): ScArea {
    return new ScArea(this.nTab, this.nColStart, this.nRowStart, this.nColEnd, this.nRowEnd);
  }

  /** Compares native area coordinates. @param other - Compared area. @returns Equality. */
  equals(other: ScArea): boolean {
    return (
      this.nTab === other.nTab &&
      this.nColStart === other.nColStart &&
      this.nRowStart === other.nRowStart &&
      this.nColEnd === other.nColEnd &&
      this.nRowEnd === other.nRowEnd
    );
  }
}

/** Enumerates valid global names followed by named database ranges. @param doc - Active workbook. @returns Native area names and coordinates. */
export function* ScAreaNameIterator(doc: ScDocument): IterableIterator<readonly [string, ScRange]> {
  for (const entry of doc.GetRangeName() ?? []) {
    const range = new ScRange();
    if (entry.IsValidReference(range)) yield [entry.name, range];
  }
  for (const entry of doc.GetDBCollection().getNamedDBs()) yield [entry.GetName(), entry.GetArea()];
}

/** Original static token and reference conversion members; unconsumed naming/API/formatting members remain unported. */
export const ScRangeStringConverter = {
  /** Reads a single-sheet area, retaining the destination value on failure. @param area - Destination. @param source - Range list. @param doc - Workbook. @param convention - Address convention. @param offset - In/out token offset. @returns Whether the area was assigned. */
  GetAreaFromString(
    area: ScArea,
    source: string,
    doc: ScDocument,
    convention: AddressConvention,
    offset: [number],
  ): boolean {
    const range = new ScRange();
    if (!this.GetRangeFromString(range, source, doc, convention, offset) || offset[0] < 0)
      return false;
    area.nTab = range.aStart.Tab();
    area.nColStart = range.aStart.Col();
    area.nRowStart = range.aStart.Row();
    area.nColEnd = range.aEnd.Col();
    area.nRowEnd = range.aEnd.Row();
    return true;
  },
  /** Writes an address in the original workbook convention with the native sheet qualifier. @param address - Native cell position. @param doc - Workbook. @param convention - Output convention. @returns Address or an empty string when its sheet is absent. */
  GetStringFromAddress(address: ScAddress, doc: ScDocument, convention: AddressConvention): string {
    if (!doc.FetchTable(address.Tab())) return "";
    const output = address.Format(
      ScRefFlags.VALID | ScRefFlags.TAB_3D,
      doc,
      new ScAddress.Details(convention),
    );
    try {
      return text(output);
    } finally {
      output.dispose();
    }
  },
  /** Formats both endpoints with their native sheet qualifiers, including a repeated single-cell endpoint. @param range - Native range. @param doc - Workbook. @param convention - Output convention. @returns Formatted range or an empty string when its first sheet is absent. */
  GetStringFromRange(range: ScRange, doc: ScDocument, convention: AddressConvention): string {
    if (!doc.FetchTable(range.aStart.Tab())) return "";
    const details = new ScAddress.Details(convention);
    const flags = ScRefFlags.VALID | ScRefFlags.TAB_3D;
    const start = range.aStart.Format(flags, doc, details);
    const end = range.aEnd.Format(flags, doc, details);
    try {
      return text(start) + ":" + text(end);
    } finally {
      end.dispose();
      start.dispose();
    }
  },
  /** Writes both endpoints with their respective sheet qualifiers, as the ODF print-range attribute requires. @param ranges - Sheet areas. @param doc - Actual workbook. @param convention - Original output convention. @returns Space-delimited range addresses. */
  GetStringFromRangeList(
    ranges: Iterable<ScRange>,
    doc: ScDocument,
    convention: AddressConvention,
  ): string {
    const parts: string[] = [];
    for (const range of ranges) {
      const address = this.GetStringFromRange(range, doc, convention);
      if (address) parts.push(address);
    }
    return parts.join(" ");
  },
  /** Original append-only list conversion retains valid tokens even when another token fails. @param ranges - Actual output list. @param source - UTF16 view. @param doc - Actual document. @param convention - Requested convention. @param separator - Default space. @param quote - Default apostrophe. @returns Whether every encountered token parsed. */
  GetRangeListFromString(
    ranges: ScRangeList,
    source: string,
    doc: ScDocument,
    convention: AddressConvention,
    separator = 32,
    quote = 39,
  ): boolean {
    let result = true;
    const offset: [number] = [0];
    while (offset[0] >= 0) {
      const range = new ScRange();
      if (
        this.GetRangeFromString(range, source, doc, convention, offset, separator, quote) &&
        offset[0] >= 0
      )
        ranges.push_back(range);
      else if (offset[0] > -1) result = false;
    }
    return result;
  },
  /** Original quote-toggling search; negative offsets retain their native value. @param source - UTF16 view. @param search - Unicode code unit. @param offset - Signed32 offset. @param quote - Quote unit, default apostrophe. @returns Matching offset or native negative sentinel. */
  IndexOf(source: string, search: number, offset: number, quote = 39): number {
    search &= 0xffff;
    quote &= 0xffff;
    let index = offset | 0,
      quoted = false,
      exit = false;
    while (!exit && index >= 0 && index < source.length) {
      const code = source.charCodeAt(index);
      exit = code === search && !quoted;
      quoted = quoted !== (code === quote);
      if (!exit) ++index;
    }
    return index < source.length ? index : -1;
  },
  /** Original run-of-separator skip, including unchanged negative input offsets. @param source - UTF16 view. @param search - Separator code unit. @param offset - Signed32 offset. @returns First different unit or negative sentinel. */
  IndexOfDifferent(source: string, search: number, offset: number): number {
    search &= 0xffff;
    let index = offset | 0,
      exit = false;
    while (!exit && index >= 0 && index < source.length) {
      exit = source.charCodeAt(index) !== search;
      if (!exit) ++index;
    }
    return index < source.length ? index : -1;
  },
  /** Original output-reference tokenization: final token leaves offset at length, next call clears it. Valid substring offsets are caller preconditions. @param token - Actual Unicode output owner. @param source - UTF16 view. @param offset - Native signed32 in/out reference. @param separator - Default space. @param quote - Default apostrophe. @returns Nothing. */
  GetTokenByOffset(
    token: OUString,
    source: string,
    offset: [number],
    separator = 32,
    quote = 39,
  ): void {
    offset[0] |= 0;
    if (offset[0] === -1 || offset[0] >= source.length) {
      token.clear();
      offset[0] = -1;
    } else {
      let end = this.IndexOf(source, separator, offset[0], quote);
      if (end < 0) end = source.length;
      const value = unicode(source.substring(offset[0], end));
      try {
        token.assign(value);
      } finally {
        value.dispose();
      }
      const next = this.IndexOfDifferent(source, separator, end);
      offset[0] = next < 0 ? source.length : next;
    }
  },
  /** Original argument order deliberately passes apostrophe as separator and the requested separator as quote. @param source - UTF16 view. @param separator - Requested code unit, default space. @returns Original token count. */
  GetTokenCount(source: string, separator = 32): number {
    const token = new OUString(),
      offset: [number] = [0];
    let count = 0;
    try {
      while (offset[0] >= 0) {
        this.GetTokenByOffset(token, source, offset, 39, separator);
        if (offset[0] >= 0) ++count;
      }
      return count;
    } finally {
      token.dispose();
    }
  },
  /** Original token parse followed by the actual document UI-convention retry. Exceptions from unported owner services remain explicit. @param address - Actual output owner. @param source - UTF16 view. @param doc - Actual document. @param convention - Requested convention. @param offset - Native in/out offset. @param separator - Default space. @param quote - Default apostrophe. @returns Native validity. */
  GetAddressFromString(
    address: ScAddress,
    source: string,
    doc: ScDocument,
    convention: AddressConvention,
    offset: [number],
    separator = 32,
    quote = 39,
  ): boolean {
    const token = new OUString();
    try {
      this.GetTokenByOffset(token, source, offset, separator, quote);
      if (offset[0] >= 0) {
        if (address.Parse(token, doc, new ScAddress.Details(convention)) & ScRefFlags.VALID)
          return true;
        const ui = doc.GetAddressConvention();
        if (convention !== ui)
          return !!(address.Parse(token, doc, new ScAddress.Details(ui)) & ScRefFlags.VALID);
      }
      return false;
    } finally {
      token.dispose();
    }
  },
  /** Original range parse, leading-dot removal and two-address/chart fallback with short-circuit mutation. @param range - Actual output owner. @param source - UTF16 view. @param doc - Actual document. @param convention - Requested convention. @param offset - Native in/out offset. @param separator - Default space. @param quote - Default apostrophe. @returns Original validity; failed parsing may modify endpoints. */
  GetRangeFromString(
    range: ScRange,
    source: string,
    doc: ScDocument,
    convention: AddressConvention,
    offset: [number],
    separator = 32,
    quote = 39,
  ): boolean {
    const token = new OUString();
    try {
      this.GetTokenByOffset(token, source, offset, separator, quote);
      if (offset[0] < 0) return false;
      let uiString = text(token),
        index = this.IndexOf(uiString, 58, 0, quote);
      const details = new ScAddress.Details(convention);
      if (index < 0) {
        if (uiString[0] === ".") uiString = uiString.substring(1);
        const value = unicode(uiString);
        try {
          let result = !!(range.aStart.Parse(value, doc, details) & ScRefFlags.VALID);
          const ui = doc.GetAddressConvention();
          if (!result && convention !== ui)
            result = !!(
              range.aStart.Parse(value, doc, new ScAddress.Details(ui)) & ScRefFlags.VALID
            );
          range.aEnd.assign(range.aStart);
          return result;
        } finally {
          value.dispose();
        }
      }
      if (uiString[0] === ".") {
        uiString = uiString.substring(1);
        --index;
      }
      if (index < uiString.length - 1 && uiString[index + 1] === ".")
        uiString = uiString.substring(0, index + 1) + uiString.substring(index + 2);
      const value = unicode(uiString);
      try {
        let result = !!(range.Parse(value, doc, details) & ScRefFlags.VALID);
        if (!result) {
          const first = value.copy(0, index),
            last = value.copy(index + 1);
          try {
            result =
              !!(range.aStart.Parse(first, doc, details) & ScRefFlags.VALID) &&
              !!(range.aEnd.Parse(last, doc, details) & ScRefFlags.VALID);
            const ui = doc.GetAddressConvention();
            if (!result && convention !== ui) {
              const uiDetails = new ScAddress.Details(ui);
              result =
                !!(range.aStart.Parse(first, doc, uiDetails) & ScRefFlags.VALID) &&
                !!(range.aEnd.Parse(last, doc, uiDetails) & ScRefFlags.VALID);
            }
          } finally {
            first.dispose();
            last.dispose();
          }
        }
        return result;
      } finally {
        value.dispose();
      }
    } finally {
      token.dispose();
    }
  },
};

/** Named range scopes used by the native range utility. */
export enum RutlNameScope {
  None,
  Names,
  NamesLocal,
  NamesGlobal,
  Database,
}

/** Native named-reference lookup for the current sheet and position. */
export const ScRangeUtil = {
  /** Retains the original first-colon cut used by the Consolidate destination. @param source - Range text. @returns Leading position text. */
  CutPosString(source: string): string {
    const colon = source.indexOf(":");
    return colon < 0 ? source : source.slice(0, colon);
  },

  /** Projects the original sheet-qualified reference onto each sheet between its endpoints. @param source - Original input. @param doc - Source workbook. @returns Ordered areas or undefined if the qualified parse fails. */
  IsAbsTabArea(source: string, doc: ScDocument): ScArea[] | undefined {
    if (!source.includes(".")) return;
    const separator = source.indexOf(":");
    const first = separator < 0 ? source : source.slice(0, separator);
    const last = separator < 0 ? source : source.slice(separator + 1);
    const start = this.IsAbsPos(first, doc, 0)?.range.aStart;
    if (!start) return;
    const end = this.IsAbsPos(last, doc, start.Tab())?.range.aStart;
    if (!end) return;
    const areas: ScArea[] = [];
    for (let tab = start.Tab(); tab <= end.Tab(); ++tab)
      areas.push(new ScArea(tab, start.Col(), start.Row(), end.Col(), end.Row()));
    return areas;
  },

  /** Reads an already normalized Consolidate list entry into its original source area. @param source - List reference. @param doc - Workbook. @param tab - Current sheet. @returns Parsed area or the native default on failure. */
  MakeArea(source: string, doc: ScDocument, tab: number): ScArea {
    const point = source.indexOf(".");
    const expanded =
      point >= 0 && !source.includes(":") ? source + ":" + source.slice(point + 1) : source;
    const range = this.IsAbsArea(expanded, doc, tab)?.range;
    return range
      ? new ScArea(
          range.aStart.Tab(),
          range.aStart.Col(),
          range.aStart.Row(),
          range.aEnd.Col(),
          range.aEnd.Row(),
        )
      : new ScArea();
  },

  /** Resolves and formats an absolute range relative to the default sheet. @param source - Original range reference. @param doc - Reference workbook. @param tab - Default sheet. @param details - Workbook address convention. @returns Coordinates and normalized text. */
  IsAbsArea(
    source: string,
    doc: ScDocument,
    tab: number,
    details: Readonly<InstanceType<typeof ScAddress.Details>> = new ScAddress.Details(
      doc.GetAddressConvention(),
    ),
  ): { range: ScRange; text: string } | undefined {
    if (ScRangeStringConverter.IndexOf(source, 35, 0) >= 0) return;
    const range = new ScRange(0, 0, tab);
    const value = unicode(source);
    try {
      if (!(range.Parse(value, doc, details) & ScRefFlags.VALID)) return;
      const start = range.aStart.Format(
        ScRefFlags.VALID |
          ScRefFlags.COL_ABS |
          ScRefFlags.ROW_ABS |
          ScRefFlags.TAB_ABS |
          ScRefFlags.TAB_3D,
        doc,
        details,
      );
      try {
        const end = range.aEnd.Format(
          ScRefFlags.VALID |
            ScRefFlags.COL_ABS |
            ScRefFlags.ROW_ABS |
            ScRefFlags.TAB_ABS |
            (range.aEnd.Tab() === tab ? 0 : ScRefFlags.TAB_3D),
          doc,
          details,
        );
        try {
          return { range, text: text(start) + ":" + text(end) };
        } finally {
          end.dispose();
        }
      } finally {
        start.dispose();
      }
    } finally {
      value.dispose();
    }
  },

  /** Resolves and formats a single absolute cell relative to the default sheet. @param source - Original cell reference. @param doc - Reference workbook. @param tab - Current sheet. @param details - Workbook address convention. @returns Coordinate and normalized text. */
  IsAbsPos(
    source: string,
    doc: ScDocument,
    tab: number,
    details: Readonly<InstanceType<typeof ScAddress.Details>> = new ScAddress.Details(
      doc.GetAddressConvention(),
    ),
  ): { range: ScRange; text: string } | undefined {
    if (ScRangeStringConverter.IndexOf(source, 35, 0) >= 0) return;
    const address = new ScAddress(0, 0, tab);
    const value = unicode(source);
    try {
      if (!(address.Parse(value, doc, details) & ScRefFlags.VALID)) return;
      const output = address.Format(
        ScRefFlags.VALID |
          ScRefFlags.COL_ABS |
          ScRefFlags.ROW_ABS |
          ScRefFlags.TAB_ABS |
          ScRefFlags.TAB_3D,
        doc,
        details,
      );
      try {
        return { range: new ScRange(address), text: text(output) };
      } finally {
        output.dispose();
      }
    } finally {
      value.dispose();
    }
  },

  /** Resolves a named or database area, retaining the output on failure. @param name - Name box spelling. @param doc - Workbook. @param current - Current cell. @param range - Output range. @param scope - Native lookup scope. @param useCurrent - Resolve relative coordinates from the cursor. @returns Whether the name is a valid reference. */
  MakeRangeFromName(
    name: string,
    doc: ScDocument,
    current: ScAddress,
    range: ScRange,
    scope: RutlNameScope,
    useCurrent = false,
  ): boolean {
    if (!name || scope === RutlNameScope.None) return false;
    if (scope === RutlNameScope.Database) {
      const data = doc.GetDBCollection().getNamedDBs().findByUpperName(name.toUpperCase());
      if (!data) return false;
      data.GetArea(range);
      return true;
    }

    const tab: [number] = [current.Tab()];
    if (scope !== RutlNameScope.NamesGlobal && name.endsWith(")")) {
      const split = name.indexOf(" (");
      if (split !== -1) {
        const sheet = unicode(name.slice(split + 2, -1));
        try {
          if (doc.GetTable(sheet, tab)) {
            name = name.slice(0, split);
            scope = RutlNameScope.NamesLocal;
          } else tab[0] = current.Tab();
        } finally {
          sheet.dispose();
        }
      }
    }
    const upper = name.toUpperCase();
    const local =
      scope === RutlNameScope.NamesGlobal
        ? undefined
        : doc.GetRangeName(tab[0])?.findByUpperName(upper);
    const data =
      local ??
      (scope === RutlNameScope.NamesLocal ? undefined : doc.GetRangeName()?.findByUpperName(upper));
    const resolved = new ScRange();
    if (!data?.IsReference(resolved, useCurrent ? current : data.pos) || !resolved.IsValid())
      return false;
    resolved.SetTab(resolved.aStart.Tab());
    range.assign(resolved);
    return true;
  },
};
