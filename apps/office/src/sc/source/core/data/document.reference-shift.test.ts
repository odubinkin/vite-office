/** @fileoverview Pinned structural reference dispatch through the actual Calc workbook owners. */
import { assert, expect, it } from "vitest";
import { SvxFontHeightItem } from "../../../../editeng/inc/fhgtitem";
import { unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { SvBaseLinkObjectType } from "../../../../sfx2/source/appl/lnkbase2";
import { ScAddress, ScRange, ScRangePair } from "../../../inc/address";
import { ScQueryConnect, ScQueryOp } from "../../../inc/global";
import { ScRangeList } from "../../../inc/rangelst";
import { ScDocument } from "../../../inc/document";
import { ScPatternAttr } from "../../../inc/patattr";
import { RefUpdateContext } from "../../../inc/refupdatecontext";
import { ATTR_FONT_HEIGHT } from "../../../inc/scitems";
import { ScSingleRefToken } from "../../../inc/token";
import { ScAreaLink } from "../../ui/docshell/arealink";
import { ScDBData } from "../tool/dbdata";
import { ScQueryParam } from "../tool/queryparam";
import { ScRangeData } from "../tool/rangenam";
import { ScConditionMode } from "./conditio.entry";
import { ScTableProtection } from "./tabprotection";
import { ScValidationData, ScValidationMode } from "./validat";
import { StartNeededListeners } from "./document10";

/** Creates the native shifted region beginning at the first surviving row. @param doc - Workbook. @param tab - Edited sheet. @param row - Boundary. @param delta - Signed displacement. @param end - Last shifted row. @returns Shift context. */
function rows(
  doc: ScDocument,
  tab: number,
  row: number,
  delta: number,
  end = doc.MaxRow(),
): RefUpdateContext {
  const context = new RefUpdateContext(doc);
  context.maRange.assign(new ScRange(0, row, tab, doc.MaxCol(), end, tab));
  context.mnRowDelta = delta;
  return context;
}

/** Adopts original named data using the workbook's compiler. @param doc - Workbook. @param name - Definition name. @param source - Original expression. @param tab - Local scope or global. @returns Native definition. */
function define(doc: ScDocument, name: string, source: string, tab = -1): ScRangeData {
  const definition = new ScRangeData(doc, name, new ScAddress(0, 0, Math.max(0, tab)));
  definition.CompileRangeData(source, doc.GetGrammar());
  const scope = doc.GetRangeName(tab);
  assert(scope);
  expect(scope.insert(definition)).toBe(true);
  return definition;
}

it("ports the absolute-name shift from testFormulaRefUpdateName through workbook dispatch", /** Recompiles a live dependent only after the named range has shifted. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  doc.InsertTab(1, unicode("Other"));
  const name = define(doc, "MyRange", "$Data.$B$10:$B$12");
  for (let row = 9; row <= 11; ++row) doc.SetValue(new ScAddress(1, row, 0), row + 1);
  const at = new ScAddress(0, 0, 1);
  doc.SetFormula(at, unicode("=SUM(MyRange)"), doc.GetGrammar());
  expect(doc.GetValue(at)).toBe(33);
  const formula = doc.GetFormulaCell(at);
  const table = doc.FetchTable(0),
    other = doc.FetchTable(1);
  assert(formula && table && other);
  const data = table.FetchColumn(1),
    dependent = other.FetchColumn(0);
  assert(data && dependent);

  const shift = rows(doc, 0, 8, 2);
  doc.UpdateReference(shift);
  const reference = new ScRange();
  expect(name.IsValidReference(reference)).toBe(true);
  expect(reference.GetVars()).toEqual([1, 11, 0, 1, 13, 0]);
  expect(name.IsModified()).toBe(true);
  expect(shift.maUpdatedNames.isNameUpdated(-1, name.GetIndex())).toBe(true);

  data.InsertRow(8, 2);
  StartNeededListeners.call(doc);
  dependent.SetDirtyIfPostponed();
  expect(doc.GetValue(at)).toBe(33);
  doc.SetValue(new ScAddress(1, 11, 0), 20);
  expect(doc.GetValue(at)).toBe(43);
});

it("presents virtual last-row deletion to local and global names", /** Matches the source convention for a nonexistent last shifted row. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const max = doc.MaxRow(),
    absolute = `$A$${max + 1}`;
  const global = define(doc, "GlobalEnd", absolute);
  const local = define(doc, "LocalEnd", absolute, 0);
  const relative = define(doc, "RelativeEnd", `A${max + 1}`);
  const shift = rows(doc, 0, max + 1, -1, max + 1);
  doc.UpdateReference(shift);
  expect(global.IsModified()).toBe(true);
  expect(local.IsModified()).toBe(true);
  expect(relative.IsModified()).toBe(false);
  const token = [...local.GetCode().Tokens()][0] as ScSingleRefToken;
  expect(token.GetSingleRef().IsRowDeleted()).toBe(true);
  expect(shift.maUpdatedNames.isNameUpdated(0, local.GetIndex())).toBe(true);
  expect(shift.maUpdatedNames.isNameUpdated(-1, global.GetIndex())).toBe(true);
});

it("moves label pairs, database areas, and print titles through their existing owners", /** Keeps actual metadata linked to edited sheet coordinates. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("First"));
  doc.InsertTab(1, unicode("Edited"));
  const table = doc.FetchTable(1);
  assert(table);
  table.AddPrintRange(new ScRange(1, 3, 1, 4, 7, 1));
  table.SetRepeatRowRange(new ScRange(0, 3, 1, doc.MaxCol(), 4, 1));
  const database = new ScDBData("DataRows", new ScRange(1, 3, 1, 4, 7, 1));
  database.SetAdvancedQuerySource(new ScRange(0, 4, 1, 0, 5, 1));
  expect(doc.GetDBCollection().getNamedDBs().insert(database)).toBe(true);
  const labels = doc.GetColNameRanges();
  labels.Append(new ScRangePair(new ScRange(1, 3, 1, 1, 3, 1), new ScRange(1, 4, 1, 1, 7, 1)));
  doc.UpdateReference(rows(doc, 1, 2, 2));
  expect(table.GetPrintRange(0)?.GetVars()).toEqual([1, 5, 0, 4, 9, 0]);
  expect(table.GetRepeatRowRange()?.GetVars()).toEqual([0, 5, 0, doc.MaxCol(), 6, 0]);
  expect(database.GetArea().GetVars()).toEqual([1, 5, 1, 4, 9, 1]);
  expect(database.GetAdvancedQuerySource()?.GetVars()).toEqual([0, 6, 1, 0, 7, 1]);
  expect(database.IsModified()).toBe(true);
  expect(labels.at(0).GetRange(0).aStart.Row()).toBe(5);
  expect(labels.at(0).GetRange(1).aEnd.Row()).toBe(9);
});

it("keeps the later registered area link when a deletion brings their anchors together", /** Exercises the duplicate handling after all references have moved. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const manager = doc.GetLinkManager();
  const early = new ScAreaLink(
    "file:///one.ods",
    "calc8",
    "",
    "One",
    new ScRange(0, 3, 0, 0, 6, 0),
    0,
  );
  const late = new ScAreaLink(
    "file:///two.ods",
    "calc8",
    "",
    "Two",
    new ScRange(0, 4, 0, 0, 6, 0),
    0,
  );
  manager.InsertFileLink(early, SvBaseLinkObjectType.ClientFile, early.GetFile());
  manager.InsertFileLink(late, SvBaseLinkObjectType.ClientFile, late.GetFile());
  doc.UpdateReference(rows(doc, 0, 4, -2));
  expect(manager.GetLinks()).toEqual([late]);
  expect(late.GetDestArea().GetVars()).toEqual([0, 2, 0, 0, 4, 0]);
});

it("updates validation operands whose reference moves while the validation base stays fixed", /** Uses an existing document-owned validation rule and actual formula tokens. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const at = new ScAddress();
  const rule = new ScValidationData(
    ScValidationMode.Whole,
    ScConditionMode.Less,
    ["$B$4"],
    doc,
    at,
    doc.GetGrammar(),
  );
  const key = doc.AddValidationEntry(rule);
  doc.UpdateReference(rows(doc, 0, 2, 2));
  const actual = doc.GetValidationEntry(key);
  expect(actual?.GetSrcPos().equals(at)).toBe(true);
  expect(actual?.GetExpression(at, 0, doc.GetGrammar())).toBe("$B$6");
});

it("retains the original row deletion of default-column formatting on an unaffected sheet", /** Records the sheet-wide non-copy dispatch edge documented in CALC-1002. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Edited"));
  doc.InsertTab(1, unicode("Other"));
  const other = doc.FetchTable(1);
  assert(other);
  const owner = other.GetDefaultColumnData();
  const delta = new ScPatternAttr(doc.getCellAttributeHelper());
  delta.ItemSetPut(new SvxFontHeightItem(480, 100, ATTR_FONT_HEIGHT));
  owner.ApplyPatternArea(5, 5, delta);
  delta.Dispose();
  doc.UpdateReference(rows(doc, 0, 4, -2));
  const height = owner.GetPattern(3)?.GetItem(ATTR_FONT_HEIGHT) as SvxFontHeightItem;
  expect(height.GetHeight()).toBe(480);
});

it("expands an adjacent absolute name even when the inserted row strip is in other columns", /** Records the named-expression expansion boundary documented in CALC-1003. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  doc.SetExpandRefs(true);
  const name = define(doc, "NameSpan", "$A$2:$A$3");
  const context = rows(doc, 0, 3, 1);
  context.maRange.aStart.SetCol(2);
  context.maRange.aEnd.SetCol(2);
  doc.UpdateReference(context);
  const range = new ScRange();
  expect(name.IsValidReference(range)).toBe(true);
  expect(range.GetVars()).toEqual([0, 1, 0, 0, 3, 0]);
});

it("preserves the per-criterion filter boundary adjustment when both column edges change", /** Records the native MoveTo ordering in CALC-1004. @returns Nothing. */ () => {
  const database = new ScDBData("DataRows", new ScRange(2, 0, 0, 8, 7, 0));
  const query = new ScQueryParam();
  for (const nField of [4, 5, 6])
    query.entries.push({
      nField,
      eConnect: ScQueryConnect.SC_AND,
      eOp: ScQueryOp.SC_EQUAL,
      items: [{ type: "number", value: nField }],
    });
  database.SetQueryParam(query);
  database.MoveTo(new ScRange(1, 0, 0, 6, 7, 0), 6);
  expect(
    database.GetQueryParam().entries.map(
      /** Reads actual native field indexes. @param entry - Retained criterion. @returns Field index. */
      (entry) => entry.nField,
    ),
  ).toEqual([2, 3]);
});

it("retargets existing editable exceptions on a protected sheet", /** Applies the structural dispatch to the actual enhanced protection ranges. @returns Nothing. */ () => {
  const doc = new ScDocument();
  doc.InsertTab(0, unicode("Data"));
  const protection = new ScTableProtection();
  protection.setProtected(true);
  const original = new ScRange(1, 4, 0, 1, 6, 0);
  protection.setEnhancedProtection([
    {
      ranges: new ScRangeList(original),
      title: "Editable",
      securityDescriptor: "",
      passwordVerifier: 0,
      passwordHash: { algorithmName: "", hashValue: "", saltValue: "", spinCount: 0 },
    },
  ]);
  doc.SetTabProtection(0, protection);
  doc.UpdateReference(rows(doc, 0, 4, 3));
  const live = doc.GetTabProtection(0);
  expect(live?.isProtected()).toBe(true);
  expect(live?.isBlockEditable(original)).toBe(false);
  expect(live?.isBlockEditable(new ScRange(1, 7, 0, 1, 9, 0))).toBe(true);
});
