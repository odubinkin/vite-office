/** @fileoverview Native Calc external data range identity from arealink.cxx. */
import {
  SfxLinkUpdateMode,
  SvBaseLink,
  SvBaseLinkObjectType,
} from "../../../../sfx2/source/appl/lnkbase2";
import { SotClipboardFormatId } from "../../../../sot/inc/formats";
import { ScRange } from "../../../inc/address";
import type { ScDocShell } from "./docsh";
import { RefreshAreaLink } from "./arealink.refresh";
import { ScUndoRemoveAreaLink } from "../undo/undoblk.arealink";

/** Links one external range to its native destination rectangle. */
export class ScAreaLink extends SvBaseLink {
  private readonly aDestArea: ScRange;

  /** Constructs the original client range and refresh delay. @param aFileName - Source URL. @param aFilterName - Source filter. @param aOptions - Source filter options. @param aSourceArea - External range expression. @param destination - Native destination. @param nRefreshDelaySeconds - Refresh interval in seconds. @returns The initialized ScAreaLink instance. */
  constructor(
    private aFileName: string,
    private aFilterName: string,
    private aOptions: string,
    private aSourceArea: string,
    destination: ScRange,
    private readonly nRefreshDelaySeconds: number,
  ) {
    super(SfxLinkUpdateMode.ONCALL, SotClipboardFormatId.SIMPLE_FILE);
    this.aDestArea = new ScRange(destination);
  }

  /** Refreshes from the source shell acquired by the matching client. @param shell - Receiving workbook. @param loaded - Loaded source. @param file - Source reference. @returns Whether updated. */
  Refresh(shell: ScDocShell, loaded: ScDocShell, file: string): boolean {
    return RefreshAreaLink.call(this, shell, loaded, file);
  }

  /** Matches the native descriptor by source properties and anchor. @param file - Source file. @param filter - Native filter. @param options - Filter options. @param source - Range expression. @param destination - Linked area. @returns Whether this is the matching client. */
  IsEqual(
    file: string,
    filter: string,
    options: string,
    source: string,
    destination: ScRange,
  ): boolean {
    return (
      this.aFileName === file &&
      this.aFilterName === filter &&
      this.aOptions === options &&
      this.aSourceArea === source &&
      this.aDestArea.aStart.equals(destination.aStart)
    );
  }

  /** Finishes the native break operation independently of the already imported cells. @param shell - Active document shell. @returns Whether the link was detached. */
  Closed(shell: ScDocShell): boolean {
    const doc = shell.GetDocument();
    const manager = doc.GetDocLinkManager().getExistingLinkManager();
    if (!manager?.Remove(this)) return false;
    const undo = shell.GetUndoManager();
    if (undo.GetMaxUndoActionCount() > 0) undo.AddUndoAction(new ScUndoRemoveAreaLink(this));
    doc.FetchTable(this.aDestArea.aStart.Tab())?.SetStreamValid(false);
    return true;
  }

  /** Reads the source file from the area link. @returns Source document URL. */
  GetFile(): string {
    return this.aFileName;
  }

  /** Reads the native document filter. @returns Filter name. */
  GetFilter(): string {
    return this.aFilterName;
  }

  /** Reads the native filter options. @returns Filter options. */
  GetOptions(): string {
    return this.aOptions;
  }

  /** Reads the external data range expression. @returns Source range. */
  GetSource(): string {
    return this.aSourceArea;
  }

  /** Borrows the original destination range. @returns Native range. */
  GetDestArea(): ScRange {
    return this.aDestArea;
  }

  /** Replaces the destination rectangle's endpoints. @param destination - Native rectangle. @returns Nothing. */
  SetDestArea(destination: ScRange): void {
    this.aDestArea.assign(destination);
  }

  /** Restores source metadata and its original link-manager display name. @param file - Source URL. @param filter - Native filter. @param options - Filter options. @param area - Linked range expression. @returns Nothing. */
  SetSource(file: string, filter: string, options: string, area: string): void {
    this.aFileName = file;
    this.aFilterName = filter;
    this.aOptions = options;
    this.aSourceArea = area;
    this.GetLinkManager()?.InsertFileLink(
      this,
      SvBaseLinkObjectType.ClientFile,
      file,
      filter,
      area,
    );
  }

  /** Reads the native refresh interval. @returns Whole seconds. */
  GetRefreshDelaySeconds(): number {
    return this.nRefreshDelaySeconds;
  }
}
