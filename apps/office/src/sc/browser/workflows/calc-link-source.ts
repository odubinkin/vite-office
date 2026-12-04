/** @fileoverview Browser-mediated reopening of the source documents for native area and sheet clients. */
import type { SvBaseLink } from "../../../sfx2/source/appl/lnkbase2";
import type { ScDocShell } from "../../source/ui/docshell/docsh";
import { ScAreaLink } from "../../source/ui/docshell/arealink";
import { ScTableLink } from "../../source/ui/docshell/tablink";
import { GetCalcSourceFileReference, OpenCalcSourceFile } from "./calc-source-file";

/** The original CUI link operations with a source picker in the browser. */
export type CalcLinkFileAction = "update" | "modify";

/** Supported CUI selection for linked Calc clients. @param selected - Registered native clients. @returns Whether the selection can use a Calc source operation. */
export function CanLoadCalcLinkSources(
  selected: readonly SvBaseLink[],
): selected is readonly (ScAreaLink | ScTableLink)[] {
  return (
    selected.length > 0 &&
    selected.every(
      /** Checks for an original Calc area or sheet client. @param link - Registered client. @returns Whether it is handled by the Calc source picker. */
      (link) => link instanceof ScTableLink || link instanceof ScAreaLink,
    )
  );
}

/** Reads a source filename independently of the persisted URL or browser filename encoding. @param file - Native source location. @returns Source basename. */
function SourceName(file: string): string {
  const name = file.split(/[\\/]/u).at(-1) ?? file;
  try {
    return decodeURIComponent(name);
  } catch {
    return name;
  }
}

/** Loads selected native files before changing the receiving document. @param shell - Receiving document shell. @param links - Registered source clients. @param files - Browser-approved files. @param operation - Native CUI action. @param isCurrent - Dialog ownership check. @returns Newly displayed source identifiers after refresh. */
export async function LoadCalcLinkSources(
  shell: ScDocShell,
  links: readonly (ScAreaLink | ScTableLink)[],
  files: readonly File[],
  operation: CalcLinkFileAction,
  isCurrent: () => boolean,
): Promise<readonly string[]> {
  const document = shell.GetDocument();
  const sources: { link: ScAreaLink | ScTableLink; loaded: ScDocShell; url: string }[] = [];
  try {
    for (const link of links) {
      if (!isCurrent()) return [];
      const from = link instanceof ScAreaLink ? link.GetFile() : link.file;
      const original = SourceName(from);
      const matches = files.filter(
        /** Matches the authorized local file for the current native client. @param file - Selected browser file. @returns Filename match. */
        (file) => file.name === original,
      );
      const file =
        operation === "modify" && links.length === 1
          ? files[0]
          : matches.length === 1
            ? matches[0]
            : undefined;
      if (!file) throw new Error(`Select one source file named ${original}.`);
      const source =
        link instanceof ScAreaLink
          ? { filter: link.GetFilter(), options: link.GetOptions() }
          : link;
      const loaded = await OpenCalcSourceFile(file, operation === "update" ? source : undefined);
      const url =
        operation === "update"
          ? from
          : GetCalcSourceFileReference(file.webkitRelativePath || file.name);
      sources.push({ link, loaded, url });
    }
    if (!isCurrent() || shell.GetDocument() !== document) return [];
    const result: string[] = [];
    shell.RunDocumentEditGroup(
      /** Applies source updates in the original manager order. @returns Nothing. */
      () => {
        for (const { link, loaded, url } of sources)
          if (link.Refresh(shell, loaded, url)) result.push(url);
      },
    );
    return result;
  } finally {
    for (const { loaded } of sources) loaded.Close();
  }
}
