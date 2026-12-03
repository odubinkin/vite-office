/** @fileoverview Browser source-file acquisition for the native Calc External Data command. */
import { createDocument } from "../../../sfx2/source/doc/objsh";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { ScRange } from "../../inc/address";
import type { ScDocument } from "../../inc/document";
import { ScEditableTester } from "../../source/ui/docshell/editable";
import { ScDocShell } from "../../source/ui/docshell/docsh";
import { InsertAreaLink } from "../../source/ui/docshell/arealink.insert";
import { UpdateSourceRanges } from "../../source/ui/miscdlgs/linkarea";
import { ScMarkType } from "../../source/ui/view/viewdata";
import type { CalcViewController } from "../controller/calc-view-controller";

/** Original worksheet destination captured when the external source dialog opens. */
interface ExternalDataRequest {
  readonly document: ScDocument;
  readonly destination: ScRange;
  readonly marked: boolean;
}

/** Source file and names available for selection in the current dialog. */
export interface CalcExternalDataFile {
  readonly fileName: string;
  readonly ranges: readonly string[];
}

/** Owns the detached source shell and the current link insertion request. */
export class CalcExternalDataWorkflow {
  readonly dialogs = new SfxDialogController<ExternalDataRequest, boolean>();
  private source: ScDocShell | undefined;
  private file: string | undefined;
  private generation = 0;

  /** Attaches the native slot to its receiving worksheet. @param controller - Active Calc view. @returns Workflow. */
  constructor(private readonly controller: CalcViewController) {}

  /** Reads worksheet edit admission before displaying the native dialog. @returns Whether it can open. */
  CanOpen(): boolean {
    const view = this.controller.viewData;
    const range = new ScRange();
    const type = view.GetSimpleArea(range);
    if (type !== ScMarkType.SC_MARK_SIMPLE && type !== ScMarkType.SC_MARK_SIMPLE_FILTERED)
      return false;
    const [left, top, , right, bottom] = range.GetVars();
    return ScEditableTester.CreateAndTestSelectedBlock(
      view.GetDocument(),
      left,
      top,
      right,
      bottom,
      view.GetMarkData(),
    ).IsEditable();
  }

  /** Opens the original source selection and retains its document, mark and coordinate. @returns Whether inserted. */
  async Open(): Promise<boolean> {
    if (this.dialogs.GetSnapshot() || !this.CanOpen() || !this.controller.Commit()) return false;
    const view = this.controller.viewData;
    const range = new ScRange();
    const type = view.GetSimpleArea(range);
    if (type !== ScMarkType.SC_MARK_SIMPLE && type !== ScMarkType.SC_MARK_SIMPLE_FILTERED)
      return false;
    const response = await this.dialogs.Request({
      document: view.GetDocument(),
      destination: range,
      marked: view.GetMarkData().IsMarked() || view.GetMarkData().IsMultiMarked(),
    });
    return response.kind === "accepted" && response.result;
  }

  /** Opens a user-selected local spreadsheet in a detached native shell. @param id - Live dialog request. @param file - Browser file selection. @returns Source details when this is still the active load. */
  async Load(id: number, file: File): Promise<CalcExternalDataFile | undefined> {
    if (this.dialogs.GetSnapshot()?.id !== id) return undefined;
    const generation = ++this.generation;
    this.source?.Close();
    this.source = undefined;
    this.file = undefined;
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
          ...(filterId === ScDocShell.CSV_FILTER_NAME && { filterOptions: "DETECT,34,DETECT" }),
          source: { kind: "external", reference: file },
        },
      );
      if (this.generation !== generation || this.dialogs.GetSnapshot()?.id !== id) return undefined;
      const ranges = UpdateSourceRanges(
        shell.GetDocument(),
        filterId === ScDocShell.CSV_FILTER_NAME,
      );
      this.source = shell;
      this.file = encodeURIComponent(name);
      return { fileName: name, ranges };
    } finally {
      if (shell !== this.source) shell.Close();
    }
  }

  /** Applies the live selected sources to their original destination. @param id - Dialog request. @param names - Selected range labels in source order. @returns Whether inserted. */
  Apply(id: number, names: readonly string[]): boolean {
    const active = this.dialogs.GetSnapshot();
    const target = this.controller.shell;
    if (
      active?.id !== id ||
      active.request.document !== target.GetDocument() ||
      !this.source ||
      !this.file ||
      !names.length
    )
      return false;
    const medium = this.source.GetMedium();
    if (!medium.filterId) return false;
    const inserted = InsertAreaLink(
      target,
      active.request.destination,
      active.request.marked,
      {
        file: this.file,
        filter: medium.filterId,
        options: medium.filterOptions ?? "",
        document: this.source.GetDocument(),
      },
      names.join(";"),
    );
    if (inserted) {
      this.dialogs.Complete(id, true);
      this.Close();
    }
    return inserted;
  }

  /** Invalidates in-flight source work and releases the detached shell. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
    this.generation++;
    this.source?.Close();
    this.source = undefined;
    this.file = undefined;
  }
}
