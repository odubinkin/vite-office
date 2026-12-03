/** @fileoverview Native Writer table number-format and recognition slots. */
export const writerTableNumberCommands = {
  tableNumberRecognition: ".uno:TableNumberRecognition",
  numberFormat: ".uno:NumberFormat",
  numberFormatStandard: ".uno:NumberFormatStandard",
  numberFormatDecimal: ".uno:NumberFormatDecimal",
  numberFormatScientific: ".uno:NumberFormatScientific",
  numberFormatDate: ".uno:NumberFormatDate",
  numberFormatTime: ".uno:NumberFormatTime",
  numberFormatCurrency: ".uno:NumberFormatCurrency",
  numberFormatPercent: ".uno:NumberFormatPercent",
} as const;

export const writerTableNumberSpecs = [
  { commandUrl: writerTableNumberCommands.tableNumberRecognition, semantics: "check" },
  { commandUrl: writerTableNumberCommands.numberFormat, internalLabel: "Number Format" },
  { commandUrl: writerTableNumberCommands.numberFormatStandard },
  { commandUrl: writerTableNumberCommands.numberFormatDecimal },
  { commandUrl: writerTableNumberCommands.numberFormatScientific, declarationOnly: true },
  { commandUrl: writerTableNumberCommands.numberFormatDate },
  { commandUrl: writerTableNumberCommands.numberFormatTime, declarationOnly: true },
  { commandUrl: writerTableNumberCommands.numberFormatCurrency },
  { commandUrl: writerTableNumberCommands.numberFormatPercent },
] as const;

export const writerTableNumberCapabilities = Object.fromEntries(
  Object.values(writerTableNumberCommands).map(
    /** Binds the native numeric slots to the table editing capability. @param command - Source slot. @returns Capability mapping. */ (
      command,
    ) => [command, "CAP-0137"] as const,
  ),
);
