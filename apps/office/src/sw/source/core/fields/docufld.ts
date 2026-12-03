/** @fileoverview Native document annotation field values retained by Writer text hints. */
import type { SwFormatField } from "../../../inc/fmtfld";
import { RES_TXTATR_ANNOTATION } from "../../../inc/hintids";
import { isAnnotationTextField } from "../../../inc/txtfld";
import type { SwDoc } from "../doc/doc";
import type { SwPageFrame, SwRootFrame } from "../layout/newfrm";
import type { EditTextObject } from "../../../../editeng/source/editeng/editobj";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import type { SwField } from "../../../inc/fldbas";
import { SvxNumberType } from "../../../../editeng/source/items/numitem";
import { SvxNumType } from "../../../../editeng/inc/svxenum";

export {
  SwDocInfoField,
  SwDocInfoFieldType,
  SwDocInfoSubType,
  docInfoServiceSubTypes,
} from "./docufld.docinfo";

/** Original document statistic subtype order. */
export enum SwDocStatSubType {
  Page,
  PageRange,
  Paragraph,
  Word,
  Character,
  Table,
  Graphic,
  OLE,
}

/** Writer statistic field service to native subtype mapping. */
export const docStatServiceSubTypes = {
  PageCount: SwDocStatSubType.Page,
  PageCountRange: SwDocStatSubType.PageRange,
  ParagraphCount: SwDocStatSubType.Paragraph,
  WordCount: SwDocStatSubType.Word,
  CharacterCount: SwDocStatSubType.Character,
  TableCount: SwDocStatSubType.Table,
  GraphicObjectCount: SwDocStatSubType.Graphic,
  EmbeddedObjectCount: SwDocStatSubType.OLE,
} as const;

/** Document-owned type for all count fields. */
export class SwDocStatFieldType {
  private numbering = SvxNumType.SVX_NUM_ARABIC;

  /** Binds the original statistic owner. @param document - Actual Writer document. @returns The initialized SwDocStatFieldType instance. */
  public constructor(private readonly document: SwDoc) {}

  /** Borrows the original document for native point insertion. @returns Writer document. */
  public GetDoc(): SwDoc {
    return this.document;
  }

  /** Updates page counts and range fields from their body frames. @param layout - Newly formatted Writer root. @returns Nothing. */
  public UpdateFields(layout: SwRootFrame): void {
    for (const node of this.document.GetNodes().entries()) {
      const paragraph = node.GetTextNode();
      const fields = paragraph?.GetpSwpHints()?.GetDocStatFields();
      if (!paragraph || !fields?.length) continue;
      for (const hint of fields) {
        const field = hint.GetAttr().GetField();
        if (field.GetSubType() === SwDocStatSubType.PageRange)
          field.ChangeExpansion(layout.GetVirtPageCount(paragraph, hint.GetStart()) ?? 0);
        else if (
          field.GetSubType() === SwDocStatSubType.Page &&
          field.GetFormat() === SvxNumType.SVX_NUM_PAGEDESC
        ) {
          const page =
            layout.GetFormattedPages()[layout.FindPageIndexAt(paragraph, hint.GetStart())];
          if (page) field.ChangeExpansion(0, this.GetPageNumbering(page));
        }
      }
    }
  }

  /** Reads the original numbering format of a formatted page. @param page - Physical occurrence. @returns Page style numbering. */
  public GetPageNumbering(page: SwPageFrame): SvxNumType {
    return (
      this.document.FindPageDesc(page.descriptor.name)?.GetNumType().GetNumberingType() ??
      SvxNumType.SVX_NUM_ARABIC
    );
  }

  /** Updates the shared type format when a native Page count is formatted. @param numbering - Page style numbering. @returns Nothing. */
  public SetNumFormat(numbering: SvxNumType): void {
    this.numbering = numbering;
  }

  /** Reads the statistic or page range and applies the original signed-short formatting limit. @param subtype - Native count kind. @param format - Native numbering type. @param virtualPages - Count in the anchor range. @param numbering - Page occurrence or shared numbering. @returns Current expansion. */
  public Expand(
    subtype: SwDocStatSubType,
    format: SvxNumType,
    virtualPages: number,
    numbering = this.numbering,
  ): string {
    const statistics = this.document.getIDocumentStatistics();
    const stats = statistics.GetDocStat();
    const count =
      [
        subtype === SwDocStatSubType.Page ? statistics.GetPageCount() : stats.nPage,
        virtualPages,
        stats.nPara,
        stats.nWord,
        stats.nChar,
        stats.nTable,
        stats.nGrf,
        stats.nOLE,
      ][subtype] ?? 0;
    if (count > 0x7fff) return String(count);
    if (
      format === SvxNumType.SVX_NUM_PAGEDESC &&
      (subtype === SwDocStatSubType.Page || subtype === SwDocStatSubType.PageRange)
    )
      format = numbering;
    return format === SvxNumType.SVX_NUM_PAGEDESC
      ? String(count)
      : new SvxNumberType(format).GetNumStr(count);
  }
}

/** Native count field and the layout-supplied state for a virtual page range. */
export class SwDocStatField implements SwField<SwDocStatField> {
  private pageNumbering: SvxNumType | undefined;

  /** Initializes the count or virtual page field. @param type - Original system type. @param subtype - Statistic kind. @param format - Numbering type. @param virtualPages - Last calculated range count. @returns The initialized SwDocStatField instance. */
  public constructor(
    private readonly type: SwDocStatFieldType,
    private readonly subtype: SwDocStatSubType,
    private readonly format: SvxNumType,
    private virtualPages = 0,
  ) {}

  /** Borrows the original system field type. @returns Native statistic field type. */
  public GetTyp(): SwDocStatFieldType {
    return this.type;
  }

  /** Reads the registered statistic kind. @returns Native subtype. */
  public GetSubType(): SwDocStatSubType {
    return this.subtype;
  }

  /** Reads the original numbering format. @returns Native numbering enumeration. */
  public GetFormat(): SvxNumType {
    return this.format;
  }

  /** Retains the last calculated range count for copying and Worker transport. @returns Page count. */
  public GetVirtPageCount(): number {
    return this.virtualPages;
  }

  /** Receives native current-layout state. @param count - Layout range size. @param numbering - Page style of a Page count occurrence. @returns Nothing. */
  public ChangeExpansion(count: number, numbering?: SvxNumType): void {
    if (
      this.subtype === SwDocStatSubType.Page &&
      this.format === SvxNumType.SVX_NUM_PAGEDESC &&
      numbering !== undefined
    ) {
      this.type.SetNumFormat(numbering);
      this.pageNumbering = numbering;
    } else if (this.subtype === SwDocStatSubType.PageRange && count !== 0) {
      this.virtualPages = count;
    }
  }

  /** Expands the active native count. @returns Readable field value. */
  public Expand(): string {
    return this.type.Expand(this.subtype, this.format, this.virtualPages, this.pageNumbering);
  }

  /** Projects a repeated story without mutating its document-shared field during render. @param page - Current occurrence. @param layout - Formatted root. @returns Text for this page. */
  public ExpandAtPage(page: SwPageFrame, layout: SwRootFrame): string {
    const count =
      this.subtype === SwDocStatSubType.PageRange
        ? (layout.GetVirtPageCountAtPage(layout.GetFormattedPages().indexOf(page)) ??
          this.virtualPages)
        : this.virtualPages;
    const numbering =
      this.subtype === SwDocStatSubType.Page ? this.type.GetPageNumbering(page) : undefined;
    return this.type.Expand(this.subtype, this.format, count, numbering);
  }

  /** Returns the native field name for field-code display. @returns Display name. */
  public GetFieldName(): string {
    const subtype = [
      "Pages",
      "Pages in page numbering range",
      "Paragraphs",
      "Words",
      "Characters",
      "Tables",
      "Image",
      "OLE objects",
    ][this.subtype];
    return subtype === undefined ? "Statistics" : `Statistics: ${subtype}`;
  }

  /** Copies the original values. @returns Independent field. */
  public Copy(): SwDocStatField {
    return new SwDocStatField(this.type, this.subtype, this.format, this.virtualPages);
  }

  /** Rebinds the field to the destination statistic owner. @param document - Destination Writer document. @returns Detached copy. */
  public CopyToDocument(document: SwDoc): SwDocStatField {
    return new SwDocStatField(
      document.getIDocumentFieldsAccess().GetDocStatFieldType(),
      this.subtype,
      this.format,
      this.virtualPages,
    );
  }

  /** Releases field-specific state. @returns Nothing. */
  public Dispose(): void {}
}

let nextPostItId = 1;

/** Original annotation field type carries the document that owns the fields. */
export class SwPostItFieldType {
  /** Finds the document's system annotation field type. @param document - Owning document. @returns Canonical field type. */
  static Get(document: SwDoc): SwPostItFieldType {
    return document.getIDocumentFieldsAccess().GetPostItFieldType();
  }

  /** Associates the annotation type with one Writer document. @param document - Owning document. @returns Field type. */
  public constructor(private readonly document: SwDoc) {}

  /** Enumerates live format owners in model order. @returns Annotation formats. */
  *GatherFields(): IterableIterator<SwFormatField> {
    for (const node of this.document.GetNodes().entries()) {
      const hints = node.GetTextNode()?.GetpSwpHints();
      if (!hints) continue;
      for (
        let index = hints.GetFirstPosSortedByWhichAndStart(RES_TXTATR_ANNOTATION);
        index < hints.Count();
        index++
      ) {
        const hint = hints.GetSortedByWhichAndStart(index);
        if (!isAnnotationTextField(hint)) break;
        yield hint.GetAttr();
      }
    }
  }

  /** Resolves an annotation restored by document history. @param id - Retained field identifier. @returns Live annotation value. */
  FindField(id: number): SwPostItField | undefined {
    return this.FindFormat(id)?.GetField();
  }

  /** Resolves the attached format after undo has recreated it. @param id - Retained field identifier. @returns Live annotation format. */
  FindFormat(id: number): SwFormatField | undefined {
    for (const format of this.GatherFields())
      if (format.GetField().GetPostItId() === id) return format;
    return undefined;
  }

  /** Returns the document associated with the field type. @returns Owning document. */
  GetDoc(): SwDoc {
    return this.document;
  }
}

/** Stored author, thread, and content data for one annotation. */
export interface SwPostItFieldData {
  readonly author: string;
  readonly text: string;
  readonly initials: string;
  readonly name: string;
  readonly dateTime: DateTime;
  readonly resolved?: boolean;
  readonly id?: number;
  readonly parentId?: number;
  readonly paraId?: number;
  readonly parentPostItId?: number;
  readonly parentName?: string;
  readonly textObject?: EditTextObject;
}

/** Owns the source comment payload and an optional rich-text object snapshot. */
export class SwPostItField {
  private data: SwPostItFieldData;
  private textObject: EditTextObject | undefined;

  /** Creates the source field with the original defaults for independent comments. @param type - Document field type. @param data - Native comment content and thread data. @returns Field. */
  constructor(
    private readonly type: SwPostItFieldType,
    data: SwPostItFieldData,
  ) {
    const { textObject, ...values } = data;
    const id = data.id || nextPostItId;
    nextPostItId = Math.max(nextPostItId, id + 1);
    this.data = {
      ...values,
      dateTime: new DateTime(data.dateTime),
      id,
      resolved: data.resolved ?? false,
      parentId: data.parentId ?? 0,
      paraId: data.paraId ?? 0,
      parentPostItId: data.parentPostItId ?? 0,
      parentName: data.parentName ?? "",
    };
    this.textObject = textObject?.Clone();
  }

  /** Returns the native annotation field type name. @returns Field name. */
  public GetFieldName(): string {
    return "Note";
  }

  /** Reads the original owner type. @returns Document field type. */
  GetTyp(): SwPostItFieldType {
    return this.type;
  }

  /** Returns the native field identity retained through undo and redo. @returns Annotation ID. */
  GetPostItId(): number {
    return this.data.id ?? 0;
  }

  /** Reads the persisted resolution state of this annotation. @returns Whether resolved. */
  IsResolved(): boolean {
    return this.data.resolved === true;
  }

  /** Sets the original resolution member. @param value - Whether resolved. @returns Nothing. */
  SetResolved(value: boolean): void {
    this.data = { ...this.data, resolved: value };
  }

  /** Reads the annotation name used to join its point and range. @returns Annotation name. */
  GetName(): string {
    return this.data.name;
  }

  /** Assigns the generated name when the incoming annotation has none. @param name - Field name. @returns Nothing. */
  SetName(name: string): void {
    this.data = { ...this.data, name };
  }

  /** Assigns the paragraph ID used by replies. @param paraId - Native paragraph identifier. @returns Nothing. */
  SetParaId(paraId: number): void {
    this.data = { ...this.data, paraId };
  }

  /** Clears the original parent link when a reply becomes a root. @returns Nothing. */
  ClearParent(): void {
    this.data = { ...this.data, parentId: 0, parentPostItId: 0, parentName: "" };
  }

  /** Reads the plain text fallback used by the original sidebar. @returns Comment text. */
  GetPar2(): string {
    return this.data.text;
  }

  /** Updates the plain text fallback published by the annotation editor. @param value - Current editor text. @returns Nothing. */
  SetPar2(value: string): void {
    this.data = { ...this.data, text: value };
  }

  /** Stores an independent native editor snapshot. @param value - Current rich text. @returns Nothing. */
  SetTextObject(value: EditTextObject | undefined): void {
    const previous = this.textObject;
    this.textObject = value?.Clone();
    previous?.dispose();
  }

  /** Reads the current native rich text snapshot. @returns Optional borrowed edit text. */
  GetTextObject(): EditTextObject | undefined {
    return this.textObject;
  }

  /** Returns value metadata for the comment. @returns An independent metadata value. */
  GetData(): Omit<SwPostItFieldData, "textObject"> {
    return { ...this.data, dateTime: new DateTime(this.data.dateTime) };
  }

  /** Makes an independent field with the same content and native identifier. @param type - Destination field type. @returns Field copy. */
  Copy(type = this.type): SwPostItField {
    return new SwPostItField(type, {
      ...this.data,
      ...(this.textObject ? { textObject: this.textObject } : {}),
    });
  }

  /** Copies the annotation to the original field type of another document. @param document - Destination. @returns Owned field. */
  CopyToDocument(document: SwDoc): SwPostItField {
    return this.Copy(SwPostItFieldType.Get(document));
  }

  /** Releases the native editor snapshot. @returns Nothing. */
  Dispose(): void {
    this.textObject?.dispose();
    this.textObject = undefined;
  }
}

/** Native system type shared by conditional text and hidden text. */
export class SwHiddenTextFieldType {
  /** Initializes the document-wide hidden-text setting. @param document - Native document. @param hidden - Hide text according to its condition. @returns The initialized SwHiddenTextFieldType instance. */
  public constructor(
    private readonly document: SwDoc,
    private readonly hidden = true,
  ) {}

  /** Borrows the document that owns this field type. @returns Native document. */
  public GetDoc(): SwDoc {
    return this.document;
  }

  /** Returns the native hidden-text mode. @returns Whether conditions control visibility. */
  public GetHiddenFlag(): boolean {
    return this.hidden;
  }
}

/** Original conditional or hidden text field parameters and calculated state. */
export interface SwHiddenTextFieldData {
  readonly conditional: boolean;
  readonly condition: string;
  readonly trueContent: string;
  readonly falseContent: string;
  readonly hidden: boolean;
  readonly currentPresentation?: string;
}

/** Original inline field behind both ConditionalText and HiddenText services. */
export class SwHiddenTextField implements SwField<SwHiddenTextField> {
  private hidden: boolean;
  private currentPresentation: string | undefined;

  /** Constructs a detached field from its original parameters. @param type - Document system type. @param data - Native field parameters. @returns The initialized SwHiddenTextField instance. */
  public constructor(
    private readonly type: SwHiddenTextFieldType,
    private readonly data: SwHiddenTextFieldData,
  ) {
    this.hidden = data.hidden;
    this.currentPresentation = data.currentPresentation;
  }

  /** Borrows the original shared system type. @returns Document field type. */
  public GetTyp(): SwHiddenTextFieldType {
    return this.type;
  }

  /** Returns the condition used by the expression pass. @returns Original expression. */
  public GetPar1(): string {
    return this.data.condition;
  }

  /** Returns the native field name for field-code display. @returns Display name. */
  public GetFieldName(): string {
    const { conditional, condition, trueContent, falseContent } = this.data;
    return conditional
      ? `Conditional text ${condition} ${trueContent} : ${falseContent}`
      : `Hidden text ${condition} ${trueContent}`;
  }

  /** Stores the original inverse of the calculated boolean. @param hidden - Native field flag. @returns Nothing. */
  public SetValue(hidden: boolean): void {
    this.hidden = hidden;
  }

  /** Refreshes the conditional presentation for quoted literal branches. @returns Nothing. */
  public Evaluate(): void {
    if (!this.data.conditional) return;
    const value = this.GetBranch();
    this.currentPresentation =
      value.length > 1 && value.startsWith('"') && value.endsWith('"')
        ? value.slice(1, -1)
        : undefined;
  }

  /** Reads the original conditional branch when there is no cached presentation. @returns Selected branch. */
  private GetBranch(): string {
    return this.data.condition && !this.hidden ? this.data.trueContent : this.data.falseContent;
  }

  /** Expands the field for layout, text extraction and ODF. @returns Current presentation. */
  public Expand(): string {
    if (this.data.conditional) return this.currentPresentation ?? this.GetBranch();
    if (!this.type.GetHiddenFlag() || (this.data.condition && this.hidden))
      return this.data.trueContent;
    return this.data.falseContent;
  }

  /** Snapshots the original parameters along with the live field values. @returns Independent values. */
  public GetData(): SwHiddenTextFieldData {
    const { conditional, condition, trueContent, falseContent } = this.data;
    return {
      conditional,
      condition,
      trueContent,
      falseContent,
      hidden: this.hidden,
      ...(this.currentPresentation === undefined
        ? {}
        : { currentPresentation: this.currentPresentation }),
    };
  }

  /** Copies the original field values under the current system type. @returns Independent field. */
  public Copy(): SwHiddenTextField {
    return new SwHiddenTextField(this.type, this.GetData());
  }

  /** Binds the copied field to its destination system type. @param doc - Destination document. @returns Independent field. */
  public CopyToDocument(doc: SwDoc): SwHiddenTextField {
    return new SwHiddenTextField(
      doc.getIDocumentFieldsAccess().GetHiddenTextFieldType(),
      this.GetData(),
    );
  }

  /** Disposes the field, whose parameter storage is owned by JavaScript. @returns Nothing. */
  public Dispose(): void {}
}

/** Native document-owned hidden paragraph field type. */
export class SwHiddenParaFieldType {
  /** Binds the canonical document. @param document - Source model. @returns The initialized SwHiddenParaFieldType instance. */
  public constructor(private readonly document: SwDoc) {}

  /** Borrows the original document owner. @returns Native document. */
  public GetDoc(): SwDoc {
    return this.document;
  }
}

/** Original paragraph condition and its current hidden flag. */
export class SwHiddenParaField implements SwField<SwHiddenParaField> {
  /** Creates a native hidden paragraph field. @param type - Document type. @param condition - Writer expression. @param hidden - Hidden value. @returns The initialized SwHiddenParaField instance. */
  public constructor(
    private readonly type: SwHiddenParaFieldType,
    private readonly condition: string,
    private hidden = false,
  ) {}

  /** Borrows the system field type. @returns Document field type. */
  public GetTyp(): SwHiddenParaFieldType {
    return this.type;
  }

  /** Reads the native condition. @returns Writer expression. */
  public GetPar1(): string {
    return this.condition;
  }

  /** Reads the current native hidden flag. @returns Whether the field hides its paragraph. */
  public IsHidden(): boolean {
    return this.hidden;
  }

  /** Updates the original cached visibility. @param hidden - Calculated state. @returns Nothing. */
  public SetHidden(hidden: boolean): void {
    this.hidden = hidden;
  }

  /** Returns the native field name for field-code display. @returns Display name. */
  public GetFieldName(): string {
    return "Hidden Paragraph";
  }

  /** Hidden paragraph fields always have an empty presentation. @returns Empty text. */
  public Expand(): string {
    return "";
  }

  /** Copies the field under its current system type. @returns Detached field. */
  public Copy(): SwHiddenParaField {
    return new SwHiddenParaField(this.type, this.condition, this.hidden);
  }

  /** Binds the field to its destination document. @param doc - Destination model. @returns Detached field. */
  public CopyToDocument(doc: SwDoc): SwHiddenParaField {
    return new SwHiddenParaField(
      doc.getIDocumentFieldsAccess().GetHiddenParaFieldType(),
      this.condition,
      this.hidden,
    );
  }

  /** Disposes the scalar field parameters. @returns Nothing. */
  public Dispose(): void {}
}
