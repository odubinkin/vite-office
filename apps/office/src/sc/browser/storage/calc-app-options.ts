/** @fileoverview Browser persistence of the native Calc input configuration property. */
import { ScViewCfg } from "../../source/core/tool/viewopti.layout";
import { ScAppCfg } from "../../source/core/tool/appoptio";

const detectiveAuto = "org.openoffice.Office.Calc/Input/DetectiveAuto";

/** Opens the Calc application settings for a workspace. @returns Input configuration with native defaults. */
export function createCalcAppConfig(): ScAppCfg {
  return new ScAppCfg({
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
