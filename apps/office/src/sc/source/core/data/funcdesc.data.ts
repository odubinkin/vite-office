/** @fileoverview Native English descriptions for represented Calc functions from scfuncs.hrc and funcdesc.cxx. */
import { OpCode } from "../../../../formula/inc/opcode";

/** Original function name, description, displayed argument names and repeat width. */
export type ScFunctionResource = readonly [
  opcode: OpCode,
  name: string,
  description: string,
  parameters: readonly (readonly [name: string, description: string])[],
  repeating: number,
];

/** Function descriptions in the native resource order for supported compiler tokens. */
export const ScFunctionResources: readonly ScFunctionResource[] = [
  [
    OpCode.ocIf,
    "IF",
    "Specifies a logical test to be performed.",
    [
      ["Test", "Any value or expression which can be either TRUE or FALSE."],
      ["Then value", "The result of the function if the logical test returns a TRUE."],
      ["Otherwise value", "The result of the function if the logical test returns FALSE."],
    ],
    0,
  ],
  [
    OpCode.ocIfError,
    "IFERROR",
    "Returns value if not an error value, else alternative.",
    [
      ["Value", "The value to be calculated."],
      ["Alternative value", "The alternative to be returned, should value be an error value."],
    ],
    0,
  ],
  [
    OpCode.ocIfNA,
    "IFNA",
    "Returns value if not a #N/A error, else alternative.",
    [
      ["Value", "The value to be calculated."],
      ["Alternative value", "The alternative to be returned, should value be a #N/A error."],
    ],
    0,
  ],
  [
    OpCode.ocAnd,
    "AND",
    "Returns TRUE if all arguments are TRUE.",
    [
      [
        "Logical value ",
        "Logical value 1, logical value 2;...are conditions to be tested and each returns either TRUE or FALSE.",
      ],
    ],
    1,
  ],
  [OpCode.ocPi, "PI", "Returns the value of the number Pi.", [], 0],
  [OpCode.ocRandom, "RAND", "Returns a random number between 0 and 1.", [], 0],
  [OpCode.ocTrue, "TRUE", "Returns the logical value TRUE.", [], 0],
  [OpCode.ocFalse, "FALSE", "Defines the logical value as FALSE.", [], 0],
  [OpCode.ocGetActDate, "TODAY", "Determines the current date of the computer.", [], 0],
  [OpCode.ocGetActTime, "NOW", "Determines the current time of the computer.", [], 0],
  [OpCode.ocNotAvail, "NA", "Not available. Returns the error value #N/A.", [], 0],
  [OpCode.ocRandomNV, "RAND.NV", "Returns a random number between 0 and 1, non-volatile.", [], 0],
  [
    OpCode.ocSqrt,
    "SQRT",
    "Returns the square root of a number.",
    [["Number", "A positive value for which the square root is to be calculated."]],
    0,
  ],
  [
    OpCode.ocGetMonth,
    "MONTH",
    "Determines the sequential number of a month of the year (1-12) for the date value.",
    [["Number", "The internal number of the date."]],
    0,
  ],
  [
    OpCode.ocIsEmpty,
    "ISBLANK",
    "Returns TRUE if value refers to an empty cell.",
    [["Value", "The value to be tested."]],
    0,
  ],
  [
    OpCode.ocIsString,
    "ISTEXT",
    "Returns TRUE if value is text.",
    [["Value", "The value to be tested."]],
    0,
  ],
  [
    OpCode.ocIsFormula,
    "ISFORMULA",
    "Returns TRUE if the cell is a formula cell.",
    [["Reference", "The cell to be tested."]],
    0,
  ],
  [
    OpCode.ocIsNA,
    "ISNA",
    "Returns TRUE if value equals #N/A.",
    [["Value", "The value to be tested."]],
    0,
  ],
  [
    OpCode.ocIsErr,
    "ISERR",
    "Returns TRUE if the value is an error value not equal to #N/A.",
    [["Value", "The value to be tested."]],
    0,
  ],
  [
    OpCode.ocIsError,
    "ISERROR",
    "Returns TRUE if the value is an error value.",
    [["Value", "The value to be tested."]],
    0,
  ],
  [
    OpCode.ocLen,
    "LEN",
    "Calculates length of a text string.",
    [["Text", "The text in which the length is to be determined."]],
    0,
  ],
  [
    OpCode.ocNot,
    "NOT",
    "Reverses the value of the argument.",
    [["Logical value", "An expression that can be either TRUE or FALSE."]],
    0,
  ],
  [
    OpCode.ocSumSQ,
    "SUMSQ",
    "Returns the sum of the squares of the arguments.",
    [
      [
        "Number ",
        "Number 1, number 2,... are arguments for which the sum of the squares is to be calculated.",
      ],
    ],
    1,
  ],
  [
    OpCode.ocMin,
    "MIN",
    "Returns the minimum value in a list of arguments.",
    [
      [
        "Number ",
        "Number 1, number 2, ... are numerical arguments for which the smallest number is to be determined.",
      ],
    ],
    1,
  ],
  [
    OpCode.ocMax,
    "MAX",
    "Returns the maximum value in a list of arguments.",
    [
      [
        "Number ",
        "Number 1, number 2, ... are numerical arguments for which the largest number is to be determined.",
      ],
    ],
    1,
  ],
  [
    OpCode.ocSum,
    "SUM",
    "Returns the sum of all arguments.",
    [["Number ", "Number 1, number 2, ... are arguments whose total is to be calculated."]],
    1,
  ],
  [
    OpCode.ocProduct,
    "PRODUCT",
    "Multiplies the arguments.",
    [["Number ", "Number 1, number 2, ... are arguments to be multiplied and a result returned."]],
    1,
  ],
  [
    OpCode.ocAverage,
    "AVERAGE",
    "Returns the average of a sample.",
    [["Number ", "Number 1, number 2;...are numeric arguments representing a population sample."]],
    1,
  ],
  [
    OpCode.ocCount,
    "COUNT",
    "Counts how many numbers are in the list of arguments.",
    [
      [
        "Value ",
        "Value 1, value 2, ... are arguments containing different data types but where only numbers are counted.",
      ],
    ],
    1,
  ],
  [
    OpCode.ocCount2,
    "COUNTA",
    "Counts how many values are in the list of arguments.",
    [["Value ", "Value 1, value 2, ... are arguments representing the values to be counted."]],
    1,
  ],
  [
    OpCode.ocVar,
    "VAR",
    "Calculates the variance based on a sample.",
    [
      [
        "Number ",
        "Number 1, number 2, ... are numerical arguments which portray a sample of a population.",
      ],
    ],
    1,
  ],
  [
    OpCode.ocVarP,
    "VARP",
    "Calculates variance based on the entire population.",
    [["Number ", "Number 1, number 2, ... are numerical arguments which represent a population."]],
    1,
  ],
  [
    OpCode.ocStDev,
    "STDEV",
    "Calculates the standard deviation based on a sample.",
    [
      [
        "Number ",
        "Number 1, number 2, ... are numerical arguments which portray a sample of a population.",
      ],
    ],
    1,
  ],
  [
    OpCode.ocStDevP,
    "STDEVP",
    "Calculates the standard deviation based on the entire population.",
    [["Number ", "Number 1, number 2, ... are numerical arguments which portray a population."]],
    1,
  ],
  [
    OpCode.ocColumn,
    "COLUMN",
    "Returns the internal column number of a reference.",
    [["Reference", "The reference to a cell or a range."]],
    0,
  ],
  [
    OpCode.ocRow,
    "ROW",
    "Defines the internal row number of a reference.",
    [["Reference", "The reference to a cell or a range."]],
    0,
  ],
  [
    OpCode.ocSubTotal,
    "SUBTOTAL",
    "Calculates subtotals in a spreadsheet.",
    [
      ["Function", "Function index. Is an index of the possible functions Total, Max, ..."],
      ["Range", "The cells of the range which are to be taken into account."],
    ],
    0,
  ],
  [
    OpCode.ocDBCount,
    "DCOUNT",
    "Counts the cells of a data range whose contents match the search criteria.",
    [
      ["Database", "The range of cells containing data."],
      [
        "Database field",
        "Indicates which database field (column) is to be used for the search criteria.",
      ],
      ["Search criteria", "Defines the cell range containing the search criteria."],
    ],
    0,
  ],
  [
    OpCode.ocDBCount2,
    "DCOUNTA",
    "Counts all non-blank cells of a data range where the content corresponds to the search criteria.",
    [
      ["Database", "The range of cells containing data."],
      [
        "Database field",
        "Indicates which database field (column) is to be used for the search criteria.",
      ],
      ["Search criteria", "Defines the cell range containing the search criteria."],
    ],
    0,
  ],
  [
    OpCode.ocIndirect,
    "INDIRECT",
    "Returns the contents of a cell that is referenced in text form.",
    [
      [
        "Reference",
        'The cell whose contents are to be evaluated is to be referenced in text form (e.g. "A1").',
      ],
      [
        "A1",
        "The reference style: 0 or FALSE means R1C1 style, any other value or omitted means A1 style.",
      ],
    ],
    0,
  ],
  [
    OpCode.ocAddress,
    "ADDRESS",
    "Returns the reference to a cell as text.",
    [
      ["Row", "The row number of the cell."],
      ["Column", "The column number of the cell."],
      ["ABS", "Specifies whether absolute or relative referencing is to be used."],
      [
        "A1",
        "The reference style: 0 or FALSE means R1C1 style, any other value or omitted means A1 style.",
      ],
      ["Sheet", "The spreadsheet name of the cell reference."],
    ],
    0,
  ],
  [
    OpCode.ocMatch,
    "MATCH",
    "Defines a position in an array after comparing values.",
    [
      ["Search criterion", "The value to be used for comparison."],
      ["Lookup array", "The array (range) in which the search is made."],
      [
        "Type",
        "Type can take the value 1 (first column array ascending), 0 (exact match or wildcard or regular expression match) or -1 (first column array descending) and determines the criteria to be used for comparison purposes.",
      ],
    ],
    0,
  ],
  [
    OpCode.ocCountIf,
    "COUNTIF",
    "Counts the arguments which meet the set conditions.",
    [
      ["Range", "The range of cells to be evaluated by the criteria given."],
      ["Criteria", "The criteria to be applied to the range."],
    ],
    0,
  ],
  [
    OpCode.ocVLookup,
    "VLOOKUP",
    "Vertical search and reference to indicated cells.",
    [
      ["Search criterion", "The value to be found in the first column."],
      ["Array", "The array or range for referencing."],
      ["Index", "Column index number in the array."],
      [
        "Sorted range lookup",
        "If the value is TRUE or not given, the search column of the array represents a series of ranges, and must be sorted in ascending order.",
      ],
    ],
    0,
  ],
  [
    OpCode.ocHLookup,
    "HLOOKUP",
    "Horizontal search and reference to the cells located below.",
    [
      ["Search criterion", "The value to be found in the first row."],
      ["Array", "The array or the range for the reference."],
      ["Index", "The row index in the array."],
      [
        "Sorted range lookup",
        "If the value is TRUE or not given, the search row of the array represents a series of ranges, and must be sorted in ascending order.",
      ],
    ],
    0,
  ],
  [
    OpCode.ocOffset,
    "OFFSET",
    "Returns a reference which has been moved in relation to the starting point.",
    [
      ["Reference", "The reference (cell) from which to base the movement."],
      ["Rows", "The number of rows to be moved either up or down."],
      ["Columns", "The number of columns that are to be moved to the left or to the right."],
      ["Height", "The number of rows of the moved reference."],
      ["Width", "The number of columns in the moved reference."],
    ],
    0,
  ],
  [
    OpCode.ocReplace,
    "REPLACE",
    "Replaces characters within a text string with a different text string.",
    [
      ["Text", "The text in which some characters are to be replaced."],
      ["Position", "The character position from which text is to be replaced."],
      ["Length", "The number of characters to be replaced."],
      ["New text", "The text to be inserted."],
    ],
    0,
  ],
  [
    OpCode.ocFind,
    "FIND",
    "Looks for a string of text within another (case sensitive)",
    [
      ["Find text", "The text to be found."],
      ["Text", "The text in which a search is to be made."],
      ["Position", "The position in the text from which the search starts."],
    ],
    0,
  ],
  [
    OpCode.ocExact,
    "EXACT",
    "Specifies whether two texts are identical.",
    [
      ["Text 1", "The first text to be used for comparing texts."],
      ["Text 2", "The second text for comparing texts."],
    ],
    0,
  ],
  [
    OpCode.ocLeft,
    "LEFT",
    "Returns the first character or characters of a text.",
    [
      ["Text", "The text where the initial partial words are to be determined."],
      ["Number", "The number of characters for the start text."],
    ],
    0,
  ],
  [
    OpCode.ocRight,
    "RIGHT",
    "Returns the last character or characters of a text.",
    [
      ["Text", "The text in which the end partial words are to be determined."],
      ["Number", "The number of characters for the end text."],
    ],
    0,
  ],
  [
    OpCode.ocSearch,
    "SEARCH",
    "Looks for one text value within another (not case-sensitive).",
    [
      ["Find text", "The text to be found."],
      ["Text", "The text in which a search is to be made."],
      ["Position", "The position in the text where the search is started."],
    ],
    0,
  ],
  [
    OpCode.ocMid,
    "MID",
    "Returns a partial text string of a text.",
    [
      ["Text", "The text in which partial words are to be determined."],
      ["Start", "The position from which the part word is to be determined."],
      ["Number", "The number of characters for the text."],
    ],
    0,
  ],
  [
    OpCode.ocConcat,
    "CONCATENATE",
    "Combines several text items into one.",
    [["Text", "Text for the concatenation."]],
    1,
  ],
  [
    OpCode.ocFrequency,
    "FREQUENCY",
    "Returns a frequency distribution as a vertical array.",
    [
      ["Data", "The array of the data."],
      ["Classes", "The array for forming classes."],
    ],
    0,
  ],
  [
    OpCode.ocAverageIf,
    "AVERAGEIF",
    "Averages the arguments that meet the conditions.",
    [
      ["Range", "The range to be evaluated by the criteria given."],
      ["Criteria", "The criteria to be applied to the range."],
      ["Average range", "The range from which the values are to be averaged."],
    ],
    0,
  ],
  [
    OpCode.ocMinIfs_MS,
    "MINIFS",
    "Returns the minimum value in a range that meet multiple criteria in multiple ranges.",
    [
      ["Min range", "The range from which the minimum will be determined."],
      ["Range ", "Range 1, range 2,... are the ranges to be evaluated by the criteria given."],
      [
        "Criteria ",
        "Criteria 1, criteria 2,... are the criteria to be applied to the ranges given.",
      ],
    ],
    2,
  ],
  [
    OpCode.ocMaxIfs_MS,
    "MAXIFS",
    "Returns the maximum value in a range that meet multiple criteria in multiple ranges.",
    [
      ["Max range", "The range from which the maximum will be determined."],
      ["Range ", "Range 1, range 2,... are the ranges to be evaluated by the criteria given."],
      [
        "Criteria ",
        "Criteria 1, criteria 2,... are the criteria to be applied to the ranges given.",
      ],
    ],
    2,
  ],
];
