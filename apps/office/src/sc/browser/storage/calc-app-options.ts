/** @fileoverview Browser persistence of the native Calc input configuration property. */
import { SvxZoomType } from "../../../sfx2/inc/zoomitem";
import { ScViewCfg } from "../../source/core/tool/viewopti.layout";
import { ScAppCfg } from "../../source/core/tool/appoptio";
import { ScDisplayCfg } from "../../source/core/tool/viewopti.display";
import type { ScWorksheetDisplayProfiles } from "../../source/ui/app/scmod";
import { EditableColorConfig } from "../../../svtools/source/config/colorcfg";
import { ScInputCfg } from "../../source/core/tool/inputopt";
import {
  readOfficeBoolean,
  writeOfficeBoolean,
} from "../../../framework/browser/storage/office-settings";

const layoutZoom = "org.openoffice.Office.Calc/Layout/Zoom/";
const statusBarFunc = "org.openoffice.Office.Calc/Layout/Other/StatusbarMultiFunction";
const lastFunctions = "org.openoffice.Office.Calc/Input/LastFunctions";
const favouriteFunctions = "org.openoffice.Office.Calc/Input/FavouriteFunctions";
const autoInput = "org.openoffice.Office.Calc/Input/AutoInput";
const sortList = "org.openoffice.Office.Calc/SortList/List";
const detectiveAuto = "org.openoffice.Office.Calc/Input/DetectiveAuto";

const duplicateRecords = "org.openoffice.Office.Calc/Misc/HandleDuplicateRecords/";
const duplicateRecordKeys = {
  bIncludesHeaders: "DataIncludesHeaders",
  bDuplicateRows: "RemoveDuplicateRows",
  bRemove: "RemoveRecords",
} as const;

/** Opens the Calc application settings for a workspace. @returns Input configuration with native defaults. */
export function createCalcAppConfig(): ScAppCfg {
  return new ScAppCfg({
    /** Reads the original three layout zoom settings. @returns Present and valid settings. */
    getZoom() {
      const zoom = Number(getPreference(layoutZoom + "Value") ?? NaN);
      const type = Number(getPreference(layoutZoom + "Type") ?? NaN);
      const synchronize = readOfficeBoolean(layoutZoom + "Synchronize");
      return {
        ...(Number.isInteger(zoom) && zoom > 0 && zoom <= 65535 ? { zoom } : {}),
        ...(Number.isInteger(type) &&
        type >= SvxZoomType.PERCENT &&
        type <= SvxZoomType.PAGEWIDTH_NOBORDER
          ? { type }
          : {}),
        ...(synchronize === undefined ? {} : { synchronize }),
      };
    },
    /** Persists Calc's default percentage. @param value - Zoom percentage. @returns Nothing. */
    putZoom(value) {
      setPreference(layoutZoom + "Value", value);
    },
    /** Persists Calc's default zoom type. @param value - Zoom type. @returns Nothing. */
    putZoomType(value) {
      setPreference(layoutZoom + "Type", value);
    },
    /** Persists the original sheet synchronization flag. @param value - Current option. @returns Nothing. */
    putSynchronizeZoom(value) {
      writeOfficeBoolean(layoutZoom + "Synchronize", value);
    },
    /** Reads the three original Duplicate Records properties independently. @returns Explicitly stored flags. */
    getDuplicateRecords() {
      return Object.fromEntries(
        Object.entries(duplicateRecordKeys).flatMap(
          /** Reads a source profile field. @param entry - Model and profile keys. @returns Retained flag, if present. */
          ([key, property]) => {
            const value = getPreference(duplicateRecords + property);
            return value === "true" || value === "false" ? [[key, value === "true"]] : [];
          },
        ),
      );
    },
    /** Persists the dialog configuration outside the workbook. @param options - Original application flags. @returns Nothing. */
    putDuplicateRecords(options) {
      for (const key of Object.keys(duplicateRecordKeys) as (keyof typeof duplicateRecordKeys)[])
        setPreference(duplicateRecords + duplicateRecordKeys[key], options[key]);
    },
    /** Reads the native ordered SortList/List value from the application profile. @returns Stored lists or absence. */
    getSortLists() {
      const stored = getPreference(sortList);
      if (stored === null) return undefined;
      try {
        const lists: unknown = JSON.parse(stored);
        return Array.isArray(lists) &&
          lists.every(
            /** Verifies the native string sequence. @param list - Configuration member. @returns Whether a list string. */
            (list) => typeof list === "string",
          )
          ? lists
          : undefined;
      } catch {
        return undefined;
      }
    },
    /** Commits the original full list sequence. @param lists - Configured strings. @returns Nothing. */
    putSortLists(lists) {
      try {
        globalThis.localStorage?.setItem(sortList, JSON.stringify(lists));
      } catch {
        // The active configuration still owns the accepted values.
      }
    },
    /** Reads the original LastFunctions list from the browser application profile. @returns Valid IDs or absence. */
    getLastFunctions() {
      return getFunctionIds(lastFunctions);
    },
    /** Stores the original LastFunctions list in the browser profile. @param ids - Recent function IDs. @returns Nothing. */
    putLastFunctions(ids) {
      setFunctionIds(lastFunctions, ids);
    },
    /** Reads the original saved favorite IDs. @returns Valid IDs or absence. */
    getFavouriteFunctions() {
      return getFunctionIds(favouriteFunctions);
    },
    /** Stores favorite functions in the original application preference. @param ids - Favorite function IDs. @returns Nothing. */
    putFavouriteFunctions(ids) {
      setFunctionIds(favouriteFunctions, ids);
    },
    /** Reads the original AutoInput flag from browser storage. @returns Saved preference or absence. */
    getAutoComplete() {
      const value = getPreference(autoInput);
      return value === "true" ? true : value === "false" ? false : undefined;
    },
    /** Persists AutoInput independently of the workbook. @param enabled - New preference. @returns Nothing. */
    putAutoComplete(enabled) {
      setPreference(autoInput, enabled);
    },
    /** Reads the source status function bitset from the profile. @returns Valid UInt32 override or undefined. */
    getStatusFunc() {
      try {
        const value = globalThis.localStorage?.getItem(statusBarFunc);
        if (typeof value !== "string" || !/^\d+$/.test(value)) return undefined;
        const mask = Number(value);
        return mask <= 0xffffffff ? mask : undefined;
      } catch {
        return undefined;
      }
    },
    /** Writes the source status function bitset. @param mask - Preferred functions. @returns Nothing. */
    putStatusFunc(mask) {
      try {
        globalThis.localStorage?.setItem(statusBarFunc, String(mask));
      } catch {
        // The status preference remains active in the current workspace.
      }
    },
    /** Reads the retained preference if browser storage is available. @returns A saved boolean, or no override. */
    getDetectiveAuto() {
      try {
        const value = globalThis.localStorage?.getItem(detectiveAuto);
        return value === "true" ? true : value === "false" ? false : undefined;
      } catch {
        return undefined;
      }
    },
    /** Persists the application preference independently of the workbook. @param enabled - New preference. @returns Nothing. */
    putDetectiveAuto(enabled) {
      try {
        globalThis.localStorage?.setItem(detectiveAuto, String(enabled));
      } catch {
        // The preference remains active in the current workspace.
      }
    },
  });
}

/** Opens the native worksheet layout preferences independently of the workbook. @returns View profile. */
export function createCalcViewConfig(): ScViewCfg {
  return new ScViewCfg({
    /** Reads a stored layout property when host storage is available. @param name - Source configuration path. @returns Boolean or no override. */
    GetBool(name) {
      try {
        const value = globalThis.localStorage?.getItem(`org.openoffice.Office.Calc/Layout/${name}`);
        return value === "true" ? true : value === "false" ? false : undefined;
      } catch {
        return undefined;
      }
    },
    /** Persists a source layout property without involving document saving. @param name - Source path. @param value - Selected flag. @returns Nothing. */
    PutBool(name, value) {
      try {
        globalThis.localStorage?.setItem(
          `org.openoffice.Office.Calc/Layout/${name}`,
          String(value),
        );
      } catch {
        // The configuration remains active for the current session.
      }
    },
  });
}

/** Opens the Calc input preferences independently of document storage. @returns Native input configuration. */
export function createCalcInputConfig(): ScInputCfg {
  const prefix = "org.openoffice.Office.Calc/Input/";
  return new ScInputCfg({
    /** Reads one native configuration property from the platform profile. @param name - Property name. @returns Stored primitive or no override. */
    GetProperty(name) {
      if (name === "ReplaceCellsWarning") return readOfficeBoolean(prefix + name);
      try {
        const value = globalThis.localStorage?.getItem(prefix + name);
        if (name === "MoveSelectionDirection")
          return value && /^\d$/u.test(value) ? Number(value) : undefined;
        return value === "true" ? true : value === "false" ? false : undefined;
      } catch {
        return undefined;
      }
    },
    /** Persists a typed property in the active profile. @param name - Native property name. @param value - Source value. @returns Nothing. */
    PutProperty(name, value) {
      if (name === "ReplaceCellsWarning" && typeof value === "boolean") {
        writeOfficeBoolean(prefix + name, value);
        return;
      }
      try {
        globalThis.localStorage?.setItem(prefix + name, String(value));
      } catch {
        // The preference remains active in the current workspace.
      }
    },
  });
}

const columnRowHighlighting = "org.openoffice.Office.Calc/Content/Display/ColumnRowHighlighting";
const hiddenAxis =
  "org.openoffice.Office.UI/ColorScheme/ColorSchemes/COLOR_SCHEME_LIBREOFFICE_AUTOMATIC/CalcHiddenColRow";

/** Reads the original typed function ID list. @param name - Native configuration path. @returns Valid numeric IDs or absence. */
function getFunctionIds(name: string): number[] | undefined {
  const value = getPreference(name);
  if (value === null || !/^\s*(?:\d+\s*)*$/u.test(value)) return undefined;
  const ids = value.trim().split(/\s+/u).filter(Boolean).map(Number);
  return ids.every(
    /** Checks the native sal_uInt16 ID domain. @param id - Configured function ID. @returns Validity. */
    (id) => id <= 0xffff,
  )
    ? ids
    : undefined;
}

/** Stores a native list property using whitespace-separated IDs. @param name - Native configuration path. @param ids - Ordered configuration IDs. @returns Nothing. */
function setFunctionIds(name: string, ids: Iterable<number>): void {
  try {
    globalThis.localStorage?.setItem(name, Array.from(ids).join(" "));
  } catch {
    // Configuration remains available in the active application.
  }
}

/** Reads one application setting even on hosts without storage permission. @param name - Native configuration path. @returns Stored value or absence. */
function getPreference(name: string): string | null {
  try {
    return globalThis.localStorage?.getItem(name) ?? null;
  } catch {
    return null;
  }
}

/** Writes an application setting without involving workbook persistence. @param name - Native configuration path. @param value - New setting. @returns Nothing. */
function setPreference(name: string, value: boolean | number): void {
  try {
    globalThis.localStorage?.setItem(name, String(value));
  } catch {
    // The application owner still retains the active preference.
  }
}

/** Opens the Calc and svtools profiles consumed by worksheet paint. @returns Display and color configuration. */
export function createCalcDisplayProfiles(): ScWorksheetDisplayProfiles {
  return {
    display: new ScDisplayCfg({
      /** Reads the current profile flag. @returns Saved setting or absence. */
      GetColumnRowHighlighting() {
        const value = getPreference(columnRowHighlighting);
        return value === "true" ? true : value === "false" ? false : undefined;
      },
      /** Stores the app-wide flag. @param value - New setting. @returns Nothing. */
      SetColumnRowHighlighting(value) {
        setPreference(columnRowHighlighting, value);
      },
    }),
    colors: new EditableColorConfig({
      /** Reads the current automatic scheme entry. @returns Color configuration overrides. */
      GetColorValue() {
        const color = getPreference(hiddenAxis + "/Color");
        return {
          visible: getPreference(hiddenAxis + "/IsVisible") === "true",
          ...(color && /^\d+$/u.test(color) && Number(color) <= 0xffffff
            ? { color: Number(color) }
            : {}),
        };
      },
      /** Updates only the original visibility flag. @param value - New setting. @returns Nothing. */
      SetColorVisibility(value) {
        setPreference(hiddenAxis + "/IsVisible", value);
      },
    }),
  };
}
