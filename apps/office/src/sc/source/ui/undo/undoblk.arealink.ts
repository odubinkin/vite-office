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

/** Asks the live manager for the exact recorded area link. @param doc - Actual workbook. @param descriptor - Original file and area metadata. @param position - Expected live destination. @returns Matching link or absence. */
function find(
  doc: ScDocument,
  descriptor: AreaLinkDescriptor,
  position = descriptor[4],
): ScAreaLink | undefined {
  const [file, filter, options, source] = descriptor;
  return doc
    .GetLinkManager()
    .GetLinks()
    .find(
      /** Matches the original external data area fields. @param candidate - Registered client. @returns Whether this is the recorded link. */
      (candidate): candidate is ScAreaLink =>
        candidate instanceof ScAreaLink &&
        candidate.GetFile() === file &&
        candidate.GetFilter() === filter &&
        candidate.GetOptions() === options &&
        candidate.GetSource() === source &&
        candidate.GetDestArea().equals(position),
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

/** Restores the data and destination of a non-inserting area-link update separately from registration. */
export class ScUndoUpdateAreaLink extends ScSimpleUndo {
  private readonly source: AreaLinkDescriptor;

  /** Captures link identity and owns the before and after content snapshots. @param link - Original registered source. @param area - Combined before and after rectangle. @param next - Destination after update. @param undo - Before snapshot. @param redo - After snapshot. @returns History action. */
  constructor(
    link: ScAreaLink,
    private readonly area: ScRange,
    private readonly next: ScRange,
    private readonly undo: ScDocument,
    private readonly redo: ScDocument,
  ) {
    super();
    this.source = describe(link);
  }

  /** Restores data and puts the registered descriptor back at the old extent. @param shell - Workbook shell. @returns Nothing. */
  protected override UndoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.undo, this.next, this.source[4]);
  }

  /** Restores populated cells and the updated extent. @param shell - Workbook shell. @returns Nothing. */
  protected override RedoAction(shell: ScDocShell): void {
    this.DoChange(shell, this.redo, this.source[4], this.next);
  }

  /** Reconciles the registered link and replaces the bounded data snapshot. @param shell - Workbook shell. @param snapshot - Selected history state. @param before - Current area. @param after - Restored area. @returns Nothing. */
  private DoChange(shell: ScDocShell, snapshot: ScDocument, before: ScRange, after: ScRange): void {
    const doc = shell.GetDocument();
    find(doc, this.source, before)?.SetDestArea(after);
    RestoreAreaLinkContent(doc, this.area, snapshot);
    const [col, row, tab, endCol, endRow] = this.area.GetVars();
    doc.ExtendMerge(col, row, [endCol], [endRow], tab, true);
    doc.BroadcastCells(this.area, SfxHintId.ScDataChanged);
    shell.GetDocFunc().AdjustRowHeight(this.area, true, true);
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
