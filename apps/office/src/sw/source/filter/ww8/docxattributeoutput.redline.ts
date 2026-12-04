/** @fileoverview Native DOCX run and paragraph-marker revision output. */
import { getTokenFromUtf8 as token } from "../../../../oox/source/token/tokenmap";
import { FSNS, type FastSerializerHelper } from "../../../../sax/inc/fshelper";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { GetRedlineAuthor, type SwRedlineData } from "../../core/doc/docredln";
import { SectionType } from "../../core/docnode/section";
import type { SwTextNode } from "../../core/txtnode/ndtxt";
import { DateTimeToOUString } from "../../../../tools/source/datetime/datetimeutils";
import type { DocxAttributeOutput } from "./docxattributeoutput";
import { WriteRunPropertyItems } from "./docxattributeoutput.paragraph";

const w = token("w");

/** Supplies the native element for a represented revision. @param data - Original metadata. @param moved - Whether the move is valid in this position. @returns Token when represented. */
function revisionToken(data: SwRedlineData, moved: boolean): number | undefined {
  if (data.GetType() === RedlineType.Insert) return token(moved ? "moveTo" : "ins");
  if (data.GetType() === RedlineType.Delete) return token(moved ? "moveFrom" : "del");
  return undefined;
}

/** Owns package-wide revision IDs and the active run revision. */
export class DocxRedlineOutput {
  private m_nRedlineId = 0;
  private inTOX = false;
  InMoveBookmark = false;
  Run: SwRedlineData | null = null;

  /** Applies GetCurTOX's original section lookup to select the revision syntax for this paragraph. @param node - Current source paragraph. @returns Nothing. */
  SetParagraph(node: SwTextNode): void {
    this.inTOX = false;
    for (
      let section = node.FindSectionNode();
      section;
      section = section.StartOfSectionNode().FindSectionNode()
    ) {
      if (section.GetSection().GetSectionData().type === SectionType.ToxContent) {
        this.inTOX = true;
        break;
      }
    }
  }

  /** Checks the original move wrapper admission for the text run or marker. @param data - Original revision. @param paragraph - Whether writing marker properties. @returns Whether to emit Word move tags. */
  private IsMoved(data: SwRedlineData | null, paragraph = false): boolean {
    return (this.InMoveBookmark || paragraph) && (data?.GetMovedID() ?? 0) !== 0 && !this.inTOX;
  }

  /** Opens the original revision layers, oldest first. @param serializer - Current part. @param data - Current revision. @param paragraph - Whether writing the paragraph marker. @returns Nothing. */
  StartRedline(
    serializer: FastSerializerHelper,
    data?: SwRedlineData | null,
    paragraph = false,
  ): void {
    if (!data) return;
    if (!paragraph) this.StartRedline(serializer, data.GetNext());
    const id = String(this.m_nRedlineId++);
    const element = revisionToken(data, this.IsMoved(data, paragraph));
    if (element === undefined) return;
    const author = GetRedlineAuthor(data.GetAuthor());
    const stamp = data.GetTimeStamp();
    const date = stamp.GetDate();
    if (date === 19700101 || date === 0)
      serializer.startElementNS(
        w,
        element,
        FSNS(w, token("id")),
        id,
        FSNS(w, token("author")),
        author,
      );
    else
      serializer.startElementNS(
        w,
        element,
        FSNS(w, token("id")),
        id,
        FSNS(w, token("author")),
        author,
        FSNS(w, token("date")),
        DateTimeToOUString(stamp),
      );
  }

  /** Closes the original revision layers, newest first. @param serializer - Current part. @param data - Current revision. @param paragraph - Whether writing the paragraph marker. @returns Nothing. */
  EndRedline(
    serializer: FastSerializerHelper,
    data?: SwRedlineData | null,
    paragraph = false,
  ): void {
    if (!data) return;
    const element = revisionToken(data, this.IsMoved(data, paragraph));
    if (element !== undefined) serializer.endElementNS(w, element);
    if (!paragraph) this.EndRedline(serializer, data.GetNext());
  }

  /** Chooses the native deleted-text representation from the leading two layers. @returns Word text token. */
  GetTextToken(): number {
    return token(
      !this.IsMoved(this.Run) &&
        (this.Run?.GetType() === RedlineType.Delete ||
          this.Run?.GetNext()?.GetType() === RedlineType.Delete)
        ? "delText"
        : "t",
    );
  }

  /** Emits the retained previous character formatting in the current run's property change. @param output - Native attribute writer. @returns Nothing. */
  Redline(output: DocxAttributeOutput): void {
    const data = this.Run;
    if (!data || data.GetType() !== RedlineType.Format) return;
    const serializer = output.GetSerializer();
    const change = token("rPrChange");
    this.StartFormatRedline(serializer, change, data);
    const previous = data.GetExtraData()?.GetItemSet();
    if (previous) {
      serializer.startElementNS(w, token("rPr"));
      output.InitCollectedRunProperties();
      WriteRunPropertyItems(output, previous);
      output.WriteCollectedRunProperties();
      serializer.mergeTopMarks(11);
      serializer.endElementNS(w, token("rPr"));
    }
    serializer.endElementNS(w, change);
  }

  /** Opens a native prior-property change with the shared metadata. @param serializer - Current output part. @param change - Original revision token. @param data - Native redline metadata. @returns Nothing. */
  StartFormatRedline(serializer: FastSerializerHelper, change: number, data: SwRedlineData): void {
    const author = GetRedlineAuthor(data.GetAuthor());
    const stamp = data.GetTimeStamp();
    const attrs = [FSNS(w, token("id")), "0", FSNS(w, token("author")), author] as const;
    if (stamp.GetDate() === 19700101) serializer.startElementNS(w, change, ...attrs);
    else
      serializer.startElementNS(
        w,
        change,
        ...attrs,
        FSNS(w, token("date")),
        DateTimeToOUString(stamp),
      );
  }

  /** Writes original paragraph-mark deletion and insertion metadata inside paragraph run properties. @param serializer - Current part. @param node - Original paragraph. @returns Nothing. */
  ParagraphMarkerRedline(serializer: FastSerializerHelper, node: SwTextNode): void {
    const ranges = node.GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries();
    const index = node.GetIndex();
    for (const type of [RedlineType.Delete, RedlineType.Insert]) {
      const marker = ranges
        .find(
          /** Finds the first native range crossing this paragraph boundary. @param change - Original range. @returns Whether the marker is tracked. */ (
            change,
          ) =>
            change.GetRedlineData().GetType() === type &&
            change.Start().GetNodeIndex() <= index &&
            index < change.End().GetNodeIndex(),
        )
        ?.GetRedlineData();
      this.StartRedline(serializer, marker, true);
      this.EndRedline(serializer, marker, true);
    }
  }
}
