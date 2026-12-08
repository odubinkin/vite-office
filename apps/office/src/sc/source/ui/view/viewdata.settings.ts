/** @fileoverview Reads and writes the supported native Calc document and sheet view properties. */
import type { ScDocument } from "../../../inc/document";
import { configurationViewOptions } from "../unoobj/confuno";
import { ScGridOptions, ViewOption } from "../../../inc/viewopti";
import { COL_AUTO, Color, ColorTransparency } from "../../../../tools/inc/color";
import { OUString } from "../../../../sal/inc/rtl/ustring";
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import type {
  NamedViewSettings,
  ViewItem,
  ViewSettings,
} from "../../../../xmloff/source/core/DocumentSettingsContext";
import {
  defaultSheetZoom,
  getSheetZoom,
  setSheetZoom,
  getSheetCursor,
  setSheetCursor,
  getSheetPaneLayout,
  setSheetPaneLayout,
  setSheetTabSelected,
  SheetPane,
  SheetSplitMode,
} from "../../core/data/document.sheet-visibility";

import { GetDocumentPageBreakPreview, SetDocumentPageBreakPreview } from "./viewdata.page-break";
import { ReadZoomSettings, WriteZoomSettings } from "./viewdata.zoom-settings";
import { GetDocumentFormulaBarLines, SetDocumentFormulaBarLines } from "./viewdata.formula-bar";

const SC_FORMULABARHEIGHT = "FormulaBarHeight";
const SC_SHOWPAGEBREAKPREVIEW = "ShowPageBreakPreview";
const SC_ACTIVETABLE = "ActiveTable";
const SC_TABLES = "Tables";
const SC_TABLESELECTED = "TableSelected";
const SC_UNO_SHOWGRID = "ShowGrid";
const SC_CURSORPOSITIONX = "CursorPositionX";
const SC_CURSORPOSITIONY = "CursorPositionY";
const SC_UNONAME_TABCOLOR = "TabColor";
const SC_UNO_SNAPTORASTER = "IsSnapToRaster";
const SC_UNO_RASTERVIS = "RasterIsVisible";
const SC_UNO_RASTERRESX = "RasterResolutionX";
const SC_UNO_RASTERRESY = "RasterResolutionY";
const SC_UNO_RASTERSUBX = "RasterSubdivisionX";
const SC_UNO_RASTERSUBY = "RasterSubdivisionY";
const SC_UNO_RASTERSYNC = "IsRasterAxisSynchronized";

const viewOptions = new Map([
  ...configurationViewOptions,
  ["IsValueHighlightingEnabled", ViewOption.SYNTAX] as const,
]);

/** Reads the selected table name from the primary view entry. @param document - Actual document. @param views - Borrowed records. @returns Nothing. */
export function ReadUserDataSequence(document: ScDocument, views: ViewSettings): void {
  const options = document.GetViewOptions();
  const grid = new ScGridOptions(options.GetGridOptions());
  const primary = views[0] ?? [];
  const defaultZoom = ReadZoomSettings(primary);
  let pageBreakPreview = false;
  for (const [key, value, type] of primary) {
    const option = viewOptions.get(key);
    if (key === SC_ACTIVETABLE && typeof value === "string") {
      const name = unicode(value);
      const tab: [number] = [0];
      try {
        if (document.GetTable(name, tab)) document.SetVisibleTab(tab[0]);
      } finally {
        name.dispose();
      }
    } else if (key === SC_FORMULABARHEIGHT && type === "short" && typeof value === "number") {
      SetDocumentFormulaBarLines(document, value);
    } else if (key === SC_SHOWPAGEBREAKPREVIEW) {
      pageBreakPreview = value === true;
    } else if (option !== undefined) {
      options.SetOption(option, value === true);
    } else if (key === SC_TABLES && typeof value === "object") {
      for (const [sheet, items] of value) {
        const name = unicode(sheet);
        const tab: [number] = [0];
        try {
          if (!document.GetTable(name, tab)) continue;
          let [column, row] = getSheetCursor(document, tab[0]);
          let cursorValue = 0;
          for (const [property, scalar] of items) {
            if (property === SC_TABLESELECTED)
              setSheetTabSelected(document, tab[0], scalar === true);
            if (property === SC_UNO_SHOWGRID && typeof scalar === "boolean")
              document.SetSheetShowGrid(tab[0], scalar);
            if (property === SC_UNONAME_TABCOLOR && typeof scalar === "number") {
              const color = new Color(ColorTransparency, scalar, "ColorTransparencyTag");
              if (!color.equals(COL_AUTO)) document.SetTabBgColor(tab[0], color);
            }
            if (property !== SC_CURSORPOSITIONX && property !== SC_CURSORPOSITIONY) continue;
            if (typeof scalar === "number") cursorValue = scalar;
            if (property === SC_CURSORPOSITIONX)
              column = Math.max(0, Math.min((cursorValue << 16) >> 16, document.MaxCol()));
            else row = Math.max(0, Math.min(cursorValue, document.MaxRow()));
          }
          setSheetCursor(document, tab[0], column, row);
          readPanes(document, tab[0], items);
          const zoom = ReadZoomSettings(items);
          if (zoom) setSheetZoom(document, tab[0], zoom);
        } finally {
          name.dispose();
        }
      }
    } else readGridOption(grid, key, value);
  }
  if (defaultZoom)
    for (let tab = 0; tab < document.GetTableCount(); tab++)
      if (!getSheetZoom(document, tab)) setSheetZoom(document, tab, defaultZoom);
  if (primary.length) SetDocumentPageBreakPreview(document, pageBreakPreview);
  options.SetGridOptions(grid);
}

/** Applies one native drawing-grid property using the UNO extraction defaults. @param grid - Drawing grid. @param key - Settings name. @param value - Parsed value. @returns Nothing. */
function readGridOption(grid: ScGridOptions, key: string, value: unknown): void {
  const number = typeof value === "number" ? value : 0;
  switch (key) {
    case SC_UNO_SNAPTORASTER:
      grid.SetUseGridSnap(value === true);
      break;
    case SC_UNO_RASTERVIS:
      grid.SetGridVisible(value === true);
      break;
    case SC_UNO_RASTERRESX:
      grid.SetFieldDrawX(number);
      break;
    case SC_UNO_RASTERRESY:
      grid.SetFieldDrawY(number);
      break;
    case SC_UNO_RASTERSUBX:
      grid.SetFieldDivisionX(number);
      break;
    case SC_UNO_RASTERSUBY:
      grid.SetFieldDivisionY(number);
      break;
    case SC_UNO_RASTERSYNC:
      grid.SetSynchronize(value === true);
      break;
  }
}

/** Records the actual selected sheet by name from the document's view hint. @param document - Actual document. @returns Primary view entries. */
export function WriteUserDataSequence(document: ScDocument): ViewSettings {
  const tab = document.GetVisibleTab();
  const name = new OUString();
  try {
    if (!document.IsVisible(tab) || !document.GetName(tab, name)) return [];
    const active = text(name);
    const sheets: NamedViewSettings[number][] = [];
    for (let index = 0; index < document.GetTableCount(); ++index) {
      if (document.GetName(index, name)) {
        const [column, row] = getSheetCursor(document, index);
        const zoom = getSheetZoom(document, index);
        sheets.push([
          text(name),
          [
            [SC_CURSORPOSITIONX, column],
            [SC_CURSORPOSITIONY, row],
            [SC_UNO_SHOWGRID, document.GetSheetShowGrid(index)],
            ...writePanes(document, index),
            ...(zoom ? WriteZoomSettings(zoom) : []),
          ],
        ]);
      }
    }
    const options = document.GetViewOptions();
    const grid = options.GetGridOptions();
    return [
      [
        ["ViewId", "view1"],
        [SC_TABLES, sheets],
        [SC_ACTIVETABLE, active],
        [SC_FORMULABARHEIGHT, GetDocumentFormulaBarLines(document), "short"],
        ...WriteZoomSettings(getSheetZoom(document, tab) ?? defaultSheetZoom),
        [SC_SHOWPAGEBREAKPREVIEW, GetDocumentPageBreakPreview(document)],
        ...Array.from(
          viewOptions,
          /** Reads one supported view boolean. @param entry - Name and native option. @returns View property. */
          ([key, option]) => [key, options.GetOption(option)] as const,
        ),
        [SC_UNO_SNAPTORASTER, grid.GetUseGridSnap()],
        [SC_UNO_RASTERVIS, grid.GetGridVisible()],
        [SC_UNO_RASTERRESX, grid.GetFieldDrawX() | 0],
        [SC_UNO_RASTERRESY, grid.GetFieldDrawY() | 0],
        [SC_UNO_RASTERSUBX, grid.GetFieldDivisionX() | 0],
        [SC_UNO_RASTERSUBY, grid.GetFieldDivisionY() | 0],
        [SC_UNO_RASTERSYNC, grid.GetSynchronize()],
      ],
    ];
  } finally {
    name.dispose();
  }
}

const HMode = "HorizontalSplitMode";
const VMode = "VerticalSplitMode";
const HPosition = "HorizontalSplitPosition";
const VPosition = "VerticalSplitPosition";
const HTwips = "HorizontalSplitPositionTwips";
const VTwips = "VerticalSplitPositionTwips";
const Active = "ActiveSplitRange";
const Left = "PositionLeft";
const Top = "PositionTop";
const Right = "PositionRight";
const Bottom = "PositionBottom";
const paneProperties = new Set([
  HMode,
  VMode,
  HPosition,
  VPosition,
  HTwips,
  VTwips,
  Active,
  Left,
  Top,
  Right,
  Bottom,
]);

/** Reads the native view settings supplied by ODF, including the twips properties used at the import boundary. @param document - Workbook. @param tab - Native sheet. @param items - Named view data. @returns Nothing. */
function readPanes(document: ScDocument, tab: number, items: readonly ViewItem[]): void {
  const values = new Map<string, number>();
  for (const [name, value, type] of items) {
    const short = name === HMode || name === VMode || name === Active;
    if (
      !paneProperties.has(name) ||
      typeof value !== "number" ||
      !Number.isInteger(value) ||
      (type === "short") !== short
    )
      continue;
    switch (name) {
      case HPosition:
        values.delete(HTwips);
        break;
      case VPosition:
        values.delete(VTwips);
        break;
      case HTwips:
        values.delete(HPosition);
        break;
      case VTwips:
        values.delete(VPosition);
        break;
    }
    values.set(name, value);
  }
  if (!values.size) return;
  const active = values.get(Active) ?? SheetPane.BOTTOMLEFT;
  const [horizontalMode, horizontalPosition] = readAxis(
    values,
    HMode,
    HPosition,
    HTwips,
    document.MaxCol(),
    true,
  );
  const [verticalMode, verticalPosition] = readAxis(
    values,
    VMode,
    VPosition,
    VTwips,
    document.MaxRow(),
  );
  setSheetPaneLayout(document, tab, {
    horizontalMode,
    verticalMode,
    horizontalPosition,
    verticalPosition,
    activePane:
      active >= SheetPane.TOPLEFT && active <= SheetPane.BOTTOMRIGHT
        ? active
        : SheetPane.BOTTOMLEFT,
    first: [
      bound(asColumn(values.get(Left) ?? 0), document.MaxCol()),
      bound(values.get(verticalMode === SheetSplitMode.NONE ? Bottom : Top), document.MaxRow()),
    ],
    second: [
      bound(asColumn(values.get(Right) ?? 0), document.MaxCol()),
      bound(values.get(Bottom), document.MaxRow()),
    ],
  });
}

/** Reads a fixed cell coordinate or split distance at the native view boundary. @param values - Current settings. @param modeKey - Split mode property. @param positionKey - Pixel or fixed coordinate. @param twipsKey - Optional physical distance property. @param maximum - Maximum native row or column. @param column - Whether to narrow as a native column. @returns Mode and supported coordinate. */
function readAxis(
  values: ReadonlyMap<string, number>,
  modeKey: string,
  positionKey: string,
  twipsKey: string,
  maximum: number,
  column = false,
): readonly [SheetSplitMode, number] {
  const mode = values.get(modeKey);
  if (mode === SheetSplitMode.FIX) {
    const raw = values.get(twipsKey) ?? values.get(positionKey) ?? 0;
    const position = bound(column ? asColumn(raw) : raw, maximum);
    if (position) return [mode, position];
  } else if (mode === SheetSplitMode.NORMAL) {
    const position = bound(values.get(twipsKey) ?? (values.get(positionKey) ?? 0) * 15, 0x7fffffff);
    if (position) return [mode, position];
  }
  return [SheetSplitMode.NONE, 0];
}

/** Narrows a raw config integer to Calc's signed column width. @param value - Source coordinate. @returns Narrowed column. */
function asColumn(value: number): number {
  return (value << 16) >> 16;
}

/** Clamps a position to its native domain. @param value - Source position. @param maximum - Inclusive bound. @returns Sanitized coordinate. */
function bound(value: number | undefined, maximum: number): number {
  return Math.max(0, Math.min(value ?? 0, maximum));
}

/** Emits native fixed coordinates or the physical split properties understood by Calc's view reader. @param document - Active workbook. @param tab - Native sheet. @returns Per-sheet view properties. */
function writePanes(document: ScDocument, tab: number): readonly ViewItem[] {
  const panes = getSheetPaneLayout(document, tab);
  if (!panes) return [];
  return [
    [HMode, panes.horizontalMode, "short"],
    [VMode, panes.verticalMode, "short"],
    [panes.horizontalMode === SheetSplitMode.NORMAL ? HTwips : HPosition, panes.horizontalPosition],
    [panes.verticalMode === SheetSplitMode.NORMAL ? VTwips : VPosition, panes.verticalPosition],
    [Active, panes.activePane, "short"],
    [Left, panes.first[0]],
    [Top, panes.verticalMode === SheetSplitMode.NONE ? 0 : panes.first[1]],
    [Right, panes.second[0]],
    [Bottom, panes.second[1]],
  ];
}
