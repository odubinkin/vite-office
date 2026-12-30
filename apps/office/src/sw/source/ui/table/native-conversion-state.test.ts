/** @fileoverview Writer convert.cxx restores only the selected separator's settings. */
import { it, expect } from "vitest";
import { GetConvertTableSeparatorState, GetConvertTableValues } from "./convert";

it("retains tab width only for the last accepted Tabs choice", /** Checks the hidden width control and the tab-specific delimiter. @returns Nothing. */ () => {
  const tabs = { separator: "tabs", other: ",", equalColumnWidths: false } as const;
  expect(GetConvertTableValues(tabs, false, 0, false, true).delimiter).toBe("\v");
  expect(GetConvertTableSeparatorState().equalColumnWidths).toBe(false);
  GetConvertTableValues({ ...tabs, separator: "semicolons" }, false, 0, false, true);
  expect(GetConvertTableSeparatorState().equalColumnWidths).toBe(true);
  expect(GetConvertTableValues(tabs, false, 0, false, true, false).delimiter).toBe("\t");
  expect(GetConvertTableSeparatorState().equalColumnWidths).toBe(true);
});

it("restores a custom character only for a nonempty Other selection", /** Checks the resource default on the next opening. @returns Nothing. */ () => {
  const other = { separator: "other", other: "|", equalColumnWidths: true } as const;
  GetConvertTableValues(other, false, 0, false, true);
  expect(GetConvertTableSeparatorState().other).toBe("|");
  GetConvertTableValues({ ...other, separator: "paragraph" }, false, 0, false, true);
  expect(GetConvertTableSeparatorState().other).toBe(",");
  expect(GetConvertTableValues({ ...other, other: "" }, false, 0, false, true).delimiter).toBe(
    "\n",
  );
  expect(GetConvertTableSeparatorState()).toEqual({ ...other, other: "," });
});
