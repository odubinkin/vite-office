/** @fileoverview Opens a user-selected Calc file in an independent source document shell. */
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { ScDocShell } from "../../source/ui/docshell/docsh";

/** Native file-picker filter for the source readers available in Calc. */
export const calcSourceFileAccept = ".ods,.xlsx,.csv";

/** Loads the selected file through the original Calc filter. @param file - Browser file. @param remembered - Native filter options from an existing source. @returns Owned detached source shell. */
export async function OpenCalcSourceFile(
  file: File,
  remembered?: Readonly<{ filter: string; options: string }>,
): Promise<ScDocShell> {
  const name = file.name;
  let filterId: string;
  let mediaType: string;
  if (/\.ods$/i.test(name)) {
    filterId = "calc8";
    mediaType = ScDocShell.ODS_MEDIA_TYPE;
  } else if (/\.xlsx$/i.test(name)) {
    filterId = ScDocShell.XLSX_FILTER_NAME;
    mediaType = ScDocShell.XLSX_MEDIA_TYPE;
  } else if (/\.csv$/i.test(name)) {
    filterId = ScDocShell.CSV_FILTER_NAME;
    mediaType = ScDocShell.CSV_MEDIA_TYPE;
  } else throw new Error("Choose an ODS, XLSX, or CSV source file.");

  const filterOptions =
    remembered?.filter === filterId && remembered.options
      ? remembered.options
      : filterId === ScDocShell.CSV_FILTER_NAME
        ? "DETECT,34,DETECT"
        : undefined;
  const shell = new ScDocShell();
  try {
    const bytes = new Uint8Array(await file.arrayBuffer());
    await shell.Open(
      bytes,
      createDocument({ id: crypto.randomUUID(), suiteId: "calc", title: name }),
      {
        kind: "input",
        name,
        filterId,
        mediaType,
        ...(filterOptions !== undefined && { filterOptions }),
        source: { kind: "external", reference: file },
      },
    );
    return shell;
  } catch (error) {
    shell.Close();
    throw error;
  }
}

/** Produces the portable file identifier that browsers expose for a local source. @param file - Name from the source medium. @returns Relative encoded link reference. */
export function GetCalcSourceFileReference(file: string): string {
  return file.split("/").map(encodeURIComponent).join("/");
}
