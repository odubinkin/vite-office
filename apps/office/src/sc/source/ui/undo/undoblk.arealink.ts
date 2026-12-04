/** @fileoverview Native Calc insertion, removal and data-update history for external areas. */
import { SvBaseLinkObjectType } from "../../../../sfx2/source/appl/lnkbase2";
import { SfxHintId } from "../../../../svl/inc/hint";
import { ScRange } from "../../../inc/address";
import type { ScDocument } from "../../../inc/document";
import { ScAreaLink } from "../docshell/arealink";
import { RestoreAreaLinkContent } from "../docshell/arealink.paste";
import type { ScDocShell } from "../docshell/docsh";
import { ScSimpleUndo } from "./undobase";

/** Native area-link registration arguments retained across history actions. */
type AreaLinkDescriptor = ConstructorParameters<typeof ScAreaLink>;

/** Captures the original area link constructor arguments. @param link - Registered area. @returns Independent descriptor. */
function describe(link: ScAreaLink): AreaLinkDescriptor {
  return [
    link.GetFile(),
    link.GetFilter(),
    link.GetOptions(),
    link.GetSource(),
    new ScRange(link.GetDestArea()),
    link.GetRefreshDelaySeconds(),
  ];
}

/** Asks the live manager for the exact recorded area link. @param doc - Actual workbook. @param descriptor - Original file and area metadata. @returns Matching link or absence. */
function find(doc: ScDocument, descriptor: AreaLinkDescriptor): ScAreaLink | undefined {
  const [file, filter, options, source, position] = descriptor;
  return doc
    .GetLinkManager()
    .GetLinks()
    .find(
      /** Matches the original external data area fields. @param candidate - Registered client. @returns Whether this is the recorded link. */
      (candidate): candidate is ScAreaLink =>
        candidate instanceof ScAreaLink &&
        candidate.IsEqual(file, filter, options, source, position),
    );
}

/** Registers a fresh native client on the receiving document. @param doc - Target workbook. @param link - Area-link client. @returns Nothing. */
export function RegisterAreaLink(doc: ScDocument, link: ScAreaLink): void {
  doc
    .GetLinkManager()
    .InsertFileLink(
      link,
      SvBaseLinkObjectType.ClientFile,
      link.GetFile(),
      link.GetFilter(),
      link.GetSource(),
    );
  doc.FetchTable(link.GetDestArea().aStart.Tab())?.SetStreamValid(false);
}

/** Base shared registration history for otherwise separate insert and remove actions. */
abstract class ScUndoAreaLinkRegistration extends ScSimpleUndo {
  private readonly source: AreaLinkDescriptor;

  /** Captures the link descriptor by value. @param link - Original area client. @returns History action. */
  constructor(link: ScAreaLink) {
    super();
    this.source = describe(link);
  }

  /** Restores the registered descriptor. @param shell - Workbook shell. @returns Nothing. */
  protected Add(shell: ScDocShell): void {
    RegisterAreaLink(shell.GetDocument(), new ScAreaLink(...this.source));
  }

  /** Removes the restored registration by exact source and destination. @param shell - Workbook shell. @returns Nothing. */
  protected Remove(shell: ScDocShell): void {
    const doc = shell.GetDocument();
    const link = find(doc, this.source);
    if (link && doc.GetLinkManager().Remove(link))
      doc.FetchTable(this.source[4].aStart.Tab())?.SetStreamValid(false);
  }
}

/** Removes a new link on undo and restores it before redo of the data update. */
export class ScUndoInsertAreaLink extends ScUndoAreaLinkRegistration {
  /** Removes the original registration. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.Remove(shell);
  }
  /** Registers the original empty link. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.Add(shell);
  }
  /** Returns the native undo menu label. @returns Caption. */
  override GetComment(): string {
    return "Insert Link";
  }
}

/** Restores the source descriptor of one explicitly removed external data area. */
export class ScUndoRemoveAreaLink extends ScUndoAreaLinkRegistration {
  /** Reinstates the detached link. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.Add(shell);
  }
  /** Removes the reinstated link. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.Remove(shell);
  }
  /** Returns the native undo menu label. @returns Caption. */
  override GetComment(): string {
    return "Unlink";
  }
}

/** Metadata from the freshly loaded source file. */
interface AreaLinkUpdateSource {
  readonly file: string;
  readonly filter: string;
  readonly options: string;
}

/** Restores native data, source and destination separately from link registration. */
export class ScUndoUpdateAreaLink extends ScSimpleUndo {
  private readonly source: AreaLinkDescriptor;
  private readonly target: AreaLinkDescriptor;

  /** Owns before and after snapshots for the original structural or overwrite update. @param link - Original registered source. @param before - Extent before adjacent references move. @param next - Destination after update. @param undo - Before snapshot. @param redo - After snapshot. @param updated - New source metadata, if changed. @param withInsert - Whether FitBlock adjusted adjacent cells. @returns History action. */
  constructor(
    link: ScAreaLink,
    before: ScRange,
    next: ScRange,
    private readonly undo: ScDocument,
    private readonly redo: ScDocument,
    updated?: AreaLinkUpdateSource,
    private readonly withInsert = false,
  ) {
    super();
    this.source = describe(link);
    this.source[4].assign(before);
    this.target = [
      updated?.file ?? this.source[0],
      updated?.filter ?? this.source[1],
      updated?.options ?? this.source[2],
      this.source[3],
      new ScRange(next),
      this.source[5],
    ];
  }

  /** Restores the original data, source metadata and destination. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoChange(shell, true);
  }

  /** Replays the previously refreshed area and source. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoChange(shell, false);
  }

  /** Runs inverse FitBlock or clears the combined overwrite rectangle before restoring cells. @param shell - Workbook shell. @param undoing - Direction in native history. @returns Nothing. */
  private DoChange(shell: ScDocShell, undoing: boolean): void {
    const doc = shell.GetDocument();
    const before = undoing ? this.target : this.source;
    const [file, filter, options, source, destination] = undoing ? this.source : this.target;
    const link = find(doc, before);
    link?.SetSource(file, filter, options, source);
    link?.SetDestArea(destination);
    const prior = before[4];
    const area = new ScRange(destination);
    area.aEnd.SetCol(Math.max(destination.aEnd.Col(), prior.aEnd.Col()));
    area.aEnd.SetRow(Math.max(destination.aEnd.Row(), prior.aEnd.Row()));
    if (this.withInsert) doc.FitBlock(prior, destination);
    RestoreAreaLinkContent(
      doc,
      this.withInsert ? destination : area,
      undoing ? this.undo : this.redo,
      this.withInsert && undoing,
    );
    const [col, row, tab, endCol, endRow] = area.GetVars();
    doc.ExtendMerge(col, row, [endCol], [endRow], tab, true);
    doc.BroadcastCells(area, SfxHintId.ScDataChanged);
    shell.GetDocFunc().AdjustRowHeight(area, true, true);
  }

  /** Returns the original update history caption. @returns Caption. */
  override GetComment(): string {
    return "Update Link";
  }

  /** Releases the native snapshots. @returns Nothing. */
  override Dispose(): void {
    this.undo.Dispose();
    this.redo.Dispose();
  }
}
