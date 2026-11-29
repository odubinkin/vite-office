/** @fileoverview Browser persistence of the native Calc input configuration property. */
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
