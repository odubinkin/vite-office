/** @fileoverview Native DOCX hyperlinks, hyperlink fields and bookmark boundaries. */
import { getTokenFromUtf8 as token } from "../../../../oox/source/token/tokenmap";
import { Relationship, getRelationship } from "../../../../oox/source/token/relationship";
import type { ZipFragmentStream } from "../../../../oox/source/helper/zipstorage";
import { FSNS, FastSerializerHelper } from "../../../../sax/inc/fshelper";
import type { SwDoc } from "../../core/doc/doc";
import type { SwNode } from "../../core/docnode/node";
import { GetRedlineAuthor, type SwRedlineData } from "../../core/doc/docredln";
import type { SwPosition } from "../../core/crsr/pam";
import type { WriterHyperlink } from "../../core/txtnode/fmtatr2";
import { DateTimeToOUString } from "../../../../tools/source/datetime/datetimeutils";
import type { DocxAttributeOutput } from "./docxattributeoutput";
import { BookmarkToWriter } from "./wrtw8nds";

const w = token("w");
const moveFromPrefix = "__RefMoveFrom__";
const moveToPrefix = "__RefMoveTo__";

/** Maps a native move bookmark prefix to its Word range direction. @param name - Native bookmark. @returns Word range stem, if moved. */
function MoveRange(name: string): "moveFromRange" | "moveToRange" | undefined {
  if (name.startsWith(moveFromPrefix)) return "moveFromRange";
  if (name.startsWith(moveToPrefix)) return "moveToRange";
  return undefined;
}

/** Writes the original optional hidden web run property. @param serializer - Current part. @param hidden - Whether the field code is hidden in web layout. @returns Nothing. */
function WebHidden(serializer: FastSerializerHelper, hidden: boolean): void {
  if (!hidden) return;
  serializer.startElementNS(w, token("rPr"));
  serializer.singleElementNS(w, token("webHidden"));
  serializer.endElementNS(w, token("rPr"));
}

/** Emits one native field-control run. @param output - DOCX attributes. @param type - Word field phase. @param hidden - Whether the field code is hidden in web layout. @returns Nothing. */
export function WriteFieldChar(output: DocxAttributeOutput, type: string, hidden = false): void {
  const serializer = output.GetSerializer(),
    run = token("r");
  serializer.startElementNS(w, run);
  WebHidden(serializer, hidden);
  serializer.singleElementNS(w, token("fldChar"), FSNS(w, token("fldCharType")), type);
  serializer.endElementNS(w, run);
}

/** Writes an original field instruction run. @param output - DOCX attributes. @param command - Native Word instruction. @param deleted - Whether the instruction has a deletion redline. @param hidden - Whether it is hidden in web layout. @returns Nothing. */
export function WriteFieldCommand(
  output: DocxAttributeOutput,
  command: string,
  deleted = false,
  hidden = false,
): void {
  const serializer = output.GetSerializer();
  const instruction = token(deleted ? "delInstrText" : "instrText");
  serializer.startElementNS(w, token("r"));
  WebHidden(serializer, hidden);
  serializer.startElementNS(w, instruction, FSNS(token("xml"), token("space")), "preserve");
  serializer.writeEscaped(command);
  serializer.endElementNS(w, instruction);
  serializer.endElementNS(w, token("r"));
}

/** Writes the original complex field opening, command and result separator. @param output - DOCX attributes. @param command - Native Word instruction. @returns Nothing. */
export function StartFieldCommand(output: DocxAttributeOutput, command: string): void {
  WriteFieldChar(output, "begin");
  WriteFieldCommand(output, command);
  WriteFieldChar(output, "separate");
}

/** Starts a native relationship hyperlink or the external-fragment HYPERLINK field. @param output - DOCX attributes. @param link - Native Internet format. @returns Whether represented as a field. */
export function StartURL(output: DocxAttributeOutput, link: WriterHyperlink): boolean {
  const serializer = output.GetSerializer();
  const owner = output.GetExport();
  const hash = link.url.indexOf("#");
  const bookmarkOnly = hash === 0 && link.url.length > 1;
  const url = hash > 0 ? link.url.slice(0, hash) : link.url;
  const mark = bookmarkOnly
    ? owner.BookmarkToWord(BookmarkToWriter(link.url.slice(1)))
    : hash > 0
      ? link.url.slice(hash + 1)
      : "";
  if (mark && !bookmarkOnly && !link.targetFrame) {
    StartFieldCommand(output, ` HYPERLINK "${url}" \\l "${mark}"`);
    return true;
  }
  const attributes = FastSerializerHelper.createAttrList();
  try {
    if (!bookmarkOnly) {
      const id = owner
        .GetFilter()
        .addRelation(
          serializer.getOutputStream() as ZipFragmentStream,
          getRelationship(Relationship.HYPERLINK),
          url,
          true,
        );
      attributes.operatorArrow().add(FSNS(token("r"), token("id")), id);
    }
    if (mark) attributes.operatorArrow().add(FSNS(w, token("anchor")), mark.replaceAll(" ", "_"));
    if (link.targetFrame)
      attributes.operatorArrow().add(FSNS(w, token("tgtFrame")), link.targetFrame);
    else if (link.name) attributes.operatorArrow().add(FSNS(w, token("tooltip")), link.name);
    serializer.startElementNS(w, token("hyperlink"), attributes);
  } finally {
    attributes.dispose();
  }
  return false;
}

/** Ends the active hyperlink representation after the result run. @param output - DOCX attributes. @param field - Complex field flag. @returns Nothing. */
export function EndURL(output: DocxAttributeOutput, field: boolean): void {
  if (field) WriteFieldChar(output, "end");
  else output.GetSerializer().endElementNS(w, token("hyperlink"));
}

/** Indexes the actual Writer bookmark positions once for the exported body. */
export class DocxBookmarks {
  private readonly positions = new Map<SwNode, Map<number, { starts: string[]; ends: string[] }>>();
  private readonly opened = new Map<string, number>();
  private readonly m_rSavedBookmarksIds = new Set<number>();
  private nextId = 0;

  /** Builds the paragraph position index in native bookmark order. @param document - Native document. @returns Bookmark output owner. */
  constructor(document: SwDoc) {
    for (const mark of document.GetIDocumentMarkAccess().GetBookmarks()) {
      this.AddBoundary(mark.GetMarkStart(), mark.GetName(), true);
      this.AddBoundary(mark.GetMarkEnd(), mark.GetName(), false);
    }
  }

  /** Adds one boundary of the original mark. @param position - Live mark position. @param name - Native mark name. @param start - Whether it opens the mark. @returns Nothing. */
  private AddBoundary(position: SwPosition, name: string, start: boolean): void {
    const node = position.GetNode(),
      offset = position.GetContentIndex();
    let paragraph = this.positions.get(node);
    if (!paragraph) {
      paragraph = new Map();
      this.positions.set(node, paragraph);
    }
    let boundary = paragraph.get(offset);
    if (!boundary) {
      boundary = { starts: [], ends: [] };
      paragraph.set(offset, boundary);
    }
    (start ? boundary.starts : boundary.ends).push(name);
  }

  /** Supplies native offsets for text-run splitting, including empty/end anchors. @param node - Paragraph. @returns Mark offsets. */
  Offsets(node: SwNode): Iterable<number> {
    return this.positions.get(node)?.keys() ?? [];
  }

  /** Checks whether a native move bookmark bracket is active for this run. @returns Whether the run falls in a move bookmark. */
  IsInMoveBookmark(): boolean {
    for (const name of this.opened.keys()) {
      if (name.startsWith("__RefMove")) return true;
    }
    return false;
  }

  /** Writes starts then ends using the active native bookmark IDs. @param output - DOCX attributes. @param node - Paragraph. @param offset - Text offset. @param redline - First revision at a move bookmark start. @returns Nothing. */
  WriteAt(
    output: DocxAttributeOutput,
    node: SwNode,
    offset: number,
    redline?: SwRedlineData,
  ): void {
    const serializer = output.GetSerializer();
    const idAttr = FSNS(w, token("id"));
    const boundary = this.positions.get(node)?.get(offset);
    if (!boundary) return;
    for (const name of boundary.starts) {
      const id = this.nextId++;
      this.opened.set(name, id);
      const range = MoveRange(name);
      if (!range)
        serializer.singleElementNS(
          w,
          token("bookmarkStart"),
          idAttr,
          String(id),
          FSNS(w, token("name")),
          output.GetExport().BookmarkToWord(name),
        );
      else if (redline?.GetMovedID()) {
        const prefix = range === "moveFromRange" ? moveFromPrefix : moveToPrefix;
        const stamp = redline.GetTimeStamp();
        const date =
          stamp.GetDate() === 19700101 ? "1970-01-01T00:00:00Z" : DateTimeToOUString(stamp);
        serializer.singleElementNS(
          w,
          token(range + "Start"),
          idAttr,
          String(id),
          FSNS(w, token("author")),
          GetRedlineAuthor(redline.GetAuthor()),
          FSNS(w, token("date")),
          date,
          FSNS(w, token("name")),
          output.GetExport().BookmarkToWord(name.slice(prefix.length)),
        );
        this.m_rSavedBookmarksIds.add(id);
      }
    }
    for (const name of boundary.ends) {
      const id = this.opened.get(name);
      if (id === undefined) continue;
      const range = MoveRange(name);
      if (!range || this.m_rSavedBookmarksIds.delete(id))
        serializer.singleElementNS(
          w,
          token(range ? range + "End" : "bookmarkEnd"),
          idAttr,
          String(id),
        );
      this.opened.delete(name);
    }
  }
}
