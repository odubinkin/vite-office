/** @fileoverview Typed Writer dialog requests completed by an external presentation adapter. */

import type { EditSectionResult, EditSectionRow, InsertSectionResult } from "./regionsw";
import type { SwConvertTableResult } from "../../ui/table/convert";
import type { DateTime } from "../../../../offapi/com/sun/star/util/DateTime";
import type { RedlineType } from "../../../../svx/inc/ctredlin";
import { SfxDialogController } from "../../../../sfx2/source/dialog/basedlgs";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import type { SfxItemSet } from "../../../../svl/inc/itemset";
import type { WriterHyperlink } from "../../core/txtnode/fmtatr2";
import type { RndStdIds } from "../../../../svx/inc/swframetypes";
import type { SwCropGrf, SwMirrorGrf } from "../../core/graphic/grfatr";
import type { SwFramePageInput } from "../../ui/frmdlg/frmpage";
import type { SwWrapPageInput } from "../../ui/frmdlg/wrap";
import type { UseOnPage, WriterPageDescriptorValue } from "../../core/layout/pagedesc";
import type { SwDocInfoFieldEditData } from "../fldui/flddinf";
import type { SwDocumentFieldEditData } from "../fldui/flddok";
import type { SwReferenceFieldEditData } from "../fldui/fldref";
import type { SwNumFormatDialogInput } from "../utlui/numfmtlb";
import type { SwInsertGraphicInput, SwInsertGraphicResult } from "../uiview/view2";
import type { SwCaptionDialogInput, SwCaptionOptions } from "../../ui/frmdlg/cption";
import type { WriterParagraphFormatValue } from "../shells/textsh1";

/** Hyperlink child-window request initialized entirely by the Writer shell. */
export interface WriterHyperlinkDialogRequest {
  readonly commandUrl: string;
  readonly initialHyperlink?: WriterHyperlink;
  readonly kind: "hyperlink";
}

/** Hyperlink fields returned by a presentation adapter after user acceptance. */
export interface WriterHyperlinkDialogResult {
  readonly hyperlink: WriterHyperlink;
  readonly text: string;
}
/** Insert/Edit Bookmark request following the pinned Writer bookmark dialog. */
export interface WriterBookmarkDialogRequest {
  readonly commandUrl: string;
  readonly kind: "bookmark";
  readonly names: readonly string[];
  readonly selectedName?: string;
}
/** One accepted bookmark operation. */
export type WriterBookmarkDialogResult = Readonly<
  | { action: "create" | "navigate" | "remove"; name: string }
  | { action: "rename"; name: string; newName: string }
>;
/** Page style choice and its page-number admission. */
export interface WriterBreakPageStyle {
  readonly name: string;
  readonly useOn: UseOnPage;
}
/** Insert Break request containing Writer's available page styles. */
export interface WriterBreakDialogRequest {
  readonly commandUrl: string;
  readonly kind: "insert-break";
  readonly pageStyles: readonly WriterBreakPageStyle[];
}
/** Page break parameters passed to the Writer shell. */
export interface WriterPageBreakOptions {
  readonly pageStyleName?: string;
  readonly pageNumber?: number;
}
/** Accepted line or page break. */
export type WriterBreakDialogResult =
  Readonly<{ breakKind: "line" }> | Readonly<{ breakKind: "page" } & WriterPageBreakOptions>;
/** Original General page exchange for a named page style. */
export interface WriterPageStyleOrganizer {
  readonly name: string;
  readonly followName: string;
  readonly pageStyleNames: readonly string[];
}

/** Page Style child-window request initialized from an owned page descriptor. */
export interface WriterPageDialogRequest {
  readonly commandUrl: string;
  readonly htmlMode: boolean;
  readonly initialValue: WriterPageDescriptorValue;
  readonly pageInput: SfxItemSet;
  readonly registerStyles: readonly string[];
  readonly kind: "page-style";
  readonly organizer?: WriterPageStyleOrganizer;
}
/** Accepted Page geometry and native tab page deltas. */
export interface WriterPageDialogResult {
  readonly pageDescriptor: WriterPageDescriptorValue;
  readonly followName?: string;
  readonly pageItems?: SfxItemSet;
}

/** Native comment items and current travel admission for the tracked-change dialog. */
export interface WriterRedlineCommentState {
  readonly type: RedlineType;
  readonly text: string;
  readonly author: string;
  readonly stamp: DateTime;
  readonly previous: boolean;
  readonly next: boolean;
  readonly hideAuthor?: boolean;
}

/** A tracked-change comment request owned by the original Writer text shell. */
interface WriterRedlineCommentRequest {
  readonly kind: "redline-comment";
  readonly commandUrl: string;
  readonly initial: WriterRedlineCommentState;
  readonly travel?: (text: string, forward: boolean) => WriterRedlineCommentState | undefined;
}

/** Page values of the attached field before and after editing. */
export type WriterFieldEditPage =
  | Readonly<{ page: "dropdown"; value: WriterFieldEditResult }>
  | Readonly<{ page: "reference"; value: SwReferenceFieldEditData }>
  | Readonly<{ page: "document"; value: SwDocumentFieldEditData }>
  | Readonly<{ page: "docinfo"; value: SwDocInfoFieldEditData }>;

/** Current field page and availability of the native travel buttons. */
export type WriterFieldEditInput = WriterFieldEditPage &
  Readonly<{ previous: boolean; next: boolean }>;

/** Acceptance or travel with the edited value, if the page allows acceptance. */
export interface WriterFieldEditSubmission {
  readonly action: "accept" | "previous" | "next";
  readonly field?: WriterFieldEditPage;
}

/** Every Writer child-window request supported by the browser presenter. */
/** Native Pseudo-family template exchange with the requesting Paragraph dialog as parent. */
export interface WriterListStyleTemplateRequest {
  readonly name: string;
  readonly input: SfxItemSet;
  readonly characterStyles: readonly string[];
  readonly bulletStyle: string;
  readonly numberingStyle: string;
  readonly nameEditable: boolean;
  readonly isValidName: (name: string) => boolean;
  readonly apply: (name: string, items?: SfxItemSet) => boolean;
}
/** Named Character style template and its native item-set exchange. */
export interface WriterCharacterStyleTemplateRequest {
  readonly name: string;
  readonly nameEditable: boolean;
  readonly initialInput: SfxItemSet;
  readonly parent: string;
  readonly parentEditable: boolean;
  readonly parentNames: readonly string[];
  readonly isValidName: (name: string) => boolean;
  readonly createInput: (
    parent: string,
    edits?: SfxItemSet,
    reset?: ReadonlySet<number>,
  ) => SfxItemSet;
  readonly apply: (
    name: string,
    parent: string,
    edits: SfxItemSet,
    reset: ReadonlySet<number>,
  ) => boolean;
}
/** Values exchanged by the named Paragraph style's General page. */
export interface WriterParagraphStyleOrganizer {
  readonly name: string;
  readonly parent: string;
  readonly next: string;
  readonly autoUpdate: boolean;
}

/** Native Paragraph template owns its General links and effective format input independently of selection. */
export interface WriterParagraphStyleTemplateRequest {
  readonly organizer: WriterParagraphStyleOrganizer;
  readonly nameEditable: boolean;
  readonly parentEditable: boolean;
  readonly parentNames: readonly string[];
  readonly nextNames: readonly string[];
  readonly pageStyleNames: readonly string[];
  readonly getListStyleNames: () => readonly string[];
  readonly editListStyle: (name: string) => WriterListStyleTemplateRequest | undefined;
  readonly outlineLocked: boolean;
  readonly initialInput: SfxItemSet;
  readonly createInput: (
    parent: string,
    edits?: SfxItemSet,
    reset?: ReadonlySet<number>,
  ) => SfxItemSet;
  readonly apply: (
    organizer: WriterParagraphStyleOrganizer,
    edits: SfxItemSet,
    reset: ReadonlySet<number>,
  ) => boolean;
}
/** Editable General values for a named Frame template. */
export interface WriterFrameStyleOrganizer {
  readonly name: string;
  readonly parent: string;
  readonly autoUpdate: boolean;
}

/** Native Frame template exchange over a named format and its effective page input. */
export interface WriterFrameStyleTemplateRequest {
  readonly organizer: WriterFrameStyleOrganizer;
  readonly nameEditable: boolean;
  readonly parentNames: readonly string[];
  readonly initialInput: SwFramePageInput;
  readonly createInput: (
    parent: string,
    edits?: SfxItemSet,
    reset?: ReadonlySet<number>,
  ) => SwFramePageInput;
  readonly apply: (
    organizer: WriterFrameStyleOrganizer,
    edits: SfxItemSet,
    reset: ReadonlySet<number>,
  ) => boolean;
}
/** Paragraph dialog request initialized by the text shell. */
export interface WriterParagraphDialogRequest {
  readonly commandUrl: string;
  readonly initialValue: WriterParagraphFormatValue;
  readonly paintLineNumbers: boolean;
  readonly kind: "paragraph";
  readonly pageInput: SfxItemSet;
  readonly pageStyleNames?: readonly string[];
  readonly listStyleNames?: readonly string[];
  readonly editListStyle?: (name: string) => WriterListStyleTemplateRequest | undefined;
  readonly outlineLocked?: boolean;
}
/** Accepted paragraph dialog values. */
export interface WriterParagraphDialogResult {
  readonly pageItems?: SfxItemSet;
  /** Whether one of the existing scalar paragraph controls emitted a changed value. */
  readonly paragraphFormatChanged?: boolean;
  readonly paragraphFormat: WriterParagraphFormatValue;
  readonly paintLineNumbers: boolean;
}

/** Setting in Office.Common/Misc shared by both bulk annotation commands. */
export interface WriterCommentDeleteConfiguration {
  GetQueryDeleteAllComments(): boolean;
  SetQueryDeleteAllComments(value: boolean): void;
}

/** Setting in Office.Common/Misc that controls the Field Names query. */
export interface WriterFieldNameConfiguration {
  GetQueryShowFieldName(): boolean;
  SetQueryShowFieldName(value: boolean): void;
}

/** Answer and checkbox value returned by a CUI confirmation. */
interface WriterQueryResult {
  readonly confirmed: boolean;
  readonly dontShowAgain: boolean;
}

/** Native input list page output returned by Edit Fields. */
export interface WriterFieldEditResult {
  readonly name: string;
  readonly items: readonly string[];
}

/** One original resolution warning for the generic check dialog. */
export interface WriterGraphicSizeCheckEntry {
  readonly name: string;
  readonly dpiX: number;
  readonly dpiY: number;
  readonly low: boolean;
}

/** Every Writer child-window request supported by the presenter. */
export type WriterDialogRequest =
  | Readonly<{
      kind: "new-style";
      commandUrl: string;
      names: readonly string[];
      reservedNames: readonly string[];
    }>
  | WriterHyperlinkDialogRequest
  | WriterBookmarkDialogRequest
  | Readonly<{
      kind: "edit-sections";
      commandUrl: string;
      sections: readonly EditSectionRow[];
      selected: number;
    }>
  | Readonly<{ kind: "insert-section"; commandUrl: string; name: string; names: readonly string[] }>
  | WriterBreakDialogRequest
  | Readonly<{
      kind: "graphic-size-check";
      commandUrl: string;
      entries: readonly WriterGraphicSizeCheckEntry[];
      mark: (row: number) => void;
    }>
  | WriterRedlineCommentRequest
  | Readonly<{ kind: "frame-wrap"; commandUrl: string; input: SwWrapPageInput }>
  | Readonly<{ kind: "frame-properties"; commandUrl: string; input: SwFramePageInput }>
  | Readonly<{ kind: "frame-style"; commandUrl: string; template: WriterFrameStyleTemplateRequest }>
  | Readonly<{ kind: "list-style"; commandUrl: string; template: WriterListStyleTemplateRequest }>
  | Readonly<{ kind: "go-to-page"; commandUrl: string; current: number; count: number }>
  | WriterPageDialogRequest
  | Readonly<{ kind: "edit-field"; commandUrl: string; input: WriterFieldEditInput }>
  | Readonly<{ kind: "insert-row-column"; commandUrl: string; column: boolean }>
  | Readonly<{ kind: "split-cells"; commandUrl: string; input: WriterSplitCellsInput }>
  | Readonly<{ kind: "split-cells-error"; commandUrl: string }>
  | Readonly<{ kind: "convert-text-to-table" | "convert-table-to-text"; commandUrl: string }>
  | Readonly<{ kind: "caption"; commandUrl: string; input: SwCaptionDialogInput }>
  | Readonly<{ kind: "insert-graphic"; commandUrl: string; input: SwInsertGraphicInput }>
  | Readonly<{ kind: "table-number-format"; commandUrl: string; input: SwNumFormatDialogInput }>
  | WriterParagraphDialogRequest
  | Readonly<{
      kind: "character-style";
      commandUrl: string;
      template: WriterCharacterStyleTemplateRequest;
    }>
  | Readonly<{
      kind: "paragraph-style";
      commandUrl: string;
      template: WriterParagraphStyleTemplateRequest;
    }>
  | Readonly<{ kind: "delete-comments"; commandUrl: string; author?: string }>
  | Readonly<{ kind: "field-names"; commandUrl: string }>
  | Readonly<{
      kind: "character";
      mode: "annotation" | "standard";
      commandUrl: string;
      input: SfxItemSet;
      initialPage?: string;
    }>;
/** Selected frame tab dialog output and requested anchor category. */
export interface WriterFramePropertiesResult {
  readonly graphicCrop?: SwCropGrf;
  readonly graphicFrameSize?: {
    readonly size: readonly [width: number, height: number];
    readonly relative?: readonly [width: number, height: number];
  };
  readonly graphicKeepZoom?: boolean;
  readonly graphicMirror?: SwMirrorGrf;
  readonly graphicRotation?: number;
  readonly frameName?: string;
  readonly attributes: SfxItemSet;
  readonly anchor: RndStdIds;
}

/** Text item accepted by the tracked-change comment dialog. */
export interface WriterRedlineCommentResult {
  readonly text: string;
}

/** Native Insert Rows or Columns dialog output. */
export interface WriterInsertRowColumnResult {
  readonly count: number;
  readonly after: boolean;
}

/** Input from the native Writer shell to the shared split-cell dialog. */
export interface WriterSplitCellsInput {
  readonly maxVertical: number;
  readonly tableVertical: boolean;
  readonly defaultVertical: boolean;
}

/** Native SvxSplitTableDlg result. Directions are logical to the table. */
export interface WriterSplitCellsResult {
  readonly count: number;
  readonly horizontal: boolean;
  readonly proportional: boolean;
}

/** Every accepted result supported by the Writer dialog presenter. */
export type WriterDialogResult =
  | SwInsertGraphicResult
  | SwCaptionOptions
  | Readonly<{ graphicPropertiesRow: number }>
  | Readonly<{ name: string }>
  | WriterHyperlinkDialogResult
  | WriterBookmarkDialogResult
  | EditSectionResult
  | InsertSectionResult
  | WriterBreakDialogResult
  | WriterInsertRowColumnResult
  | WriterSplitCellsResult
  | SwConvertTableResult
  | Readonly<{ page: number }>
  | Readonly<{ format: number }>
  | WriterPageDialogResult
  | WriterParagraphDialogResult
  | WriterFieldEditSubmission
  | WriterQueryResult
  | WriterRedlineCommentResult
  | WriterFramePropertiesResult
  | Readonly<{ attributes: SfxItemSet }>;
/** Observable snapshot published by the Writer dialog controller. */
export type WriterDialogSnapshot = ReturnType<WriterDialogController["GetSnapshot"]>;

/** Writer-specific controller facade around the generic Sfx request lifecycle. */
export class WriterDialogController {
  private readonly controller = new SfxDialogController<WriterDialogRequest, WriterDialogResult>();

  public readonly GetSnapshot = this.controller.GetSnapshot;
  public readonly Subscribe = this.controller.Subscribe;

  /** Opens native New Style from Selection with user-defined names. @param commandUrl - Original slot. @param names - Existing user styles. @param reservedNames - Existing builtin names. @returns Raw accepted name or cancellation. */
  public async RequestNewStyleDialog(
    commandUrl: string,
    names: readonly string[],
    reservedNames: readonly string[],
  ): Promise<Readonly<{ name: string }> | undefined> {
    const completion = await this.controller.Request({
      kind: "new-style",
      commandUrl,
      names,
      reservedNames,
    });
    return completion.kind === "accepted"
      ? (completion.result as Readonly<{ name: string }>)
      : undefined;
  }

  /** Requests the hyperlink child window and returns its accepted value or cancellation. @param commandUrl - Originating command. @param initialHyperlink - Shell-owned edit state. @returns Accepted fields or undefined. */
  public async RequestHyperlinkDialog(
    commandUrl: string,
    initialHyperlink?: WriterHyperlink,
  ): Promise<WriterHyperlinkDialogResult | undefined> {
    const completion = await this.controller.Request({
      commandUrl,
      ...(initialHyperlink === undefined ? {} : { initialHyperlink }),
      kind: "hyperlink",
    });
    return completion.kind === "accepted"
      ? (completion.result as WriterHyperlinkDialogResult)
      : undefined;
  }

  /** Requests bookmark creation, navigation or editing. @param commandUrl - Insert Bookmark command. @param names - Current mark names. @param selectedName - Mark at the caret. @returns Accepted operation or cancellation. */
  public async RequestBookmarkDialog(
    commandUrl: string,
    names: readonly string[],
    selectedName?: string,
  ): Promise<WriterBookmarkDialogResult | undefined> {
    const completion = await this.controller.Request({
      commandUrl,
      kind: "bookmark",
      names,
      ...(selectedName === undefined ? {} : { selectedName }),
    });
    return completion.kind === "accepted"
      ? (completion.result as WriterBookmarkDialogResult)
      : undefined;
  }

  /** Requests a manual break. @param commandUrl - Insert Break command. @param pageStyles - Available page style choices. @returns Accepted break or cancellation. */
  public async RequestBreakDialog(
    commandUrl: string,
    pageStyles: readonly WriterBreakPageStyle[],
  ): Promise<WriterBreakDialogResult | undefined> {
    const completion = await this.controller.Request({
      commandUrl,
      kind: "insert-break",
      pageStyles,
    });
    return completion.kind === "accepted"
      ? (completion.result as WriterBreakDialogResult)
      : undefined;
  }

  /** Requests the selected object's Wrap page. @param input - Borrowed native input. @returns Owned accepted attributes, or cancellation. */
  public async RequestFrameWrapDialog(input: SwWrapPageInput): Promise<SfxItemSet | undefined> {
    const completion = await this.controller.Request({
      commandUrl: WRITER_COMMAND_IDS.textWrap,
      kind: "frame-wrap",
      input,
    });
    return completion.kind === "accepted"
      ? (completion.result as Readonly<{ attributes: SfxItemSet }>).attributes
      : undefined;
  }

  /** Requests the native image resolution warning list. @param entries - Original check result. @param mark - Selects a warning's graphic. @returns Row whose properties were requested, or absence. */
  public async RequestGraphicSizeCheck(
    entries: readonly WriterGraphicSizeCheckEntry[],
    mark: (row: number) => void,
  ): Promise<number | undefined> {
    const completion = await this.controller.Request({
      commandUrl: WRITER_COMMAND_IDS.graphicSizeCheck,
      kind: "graphic-size-check",
      entries,
      mark,
    });
    return completion.kind === "accepted"
      ? (completion.result as Readonly<{ graphicPropertiesRow?: number }>).graphicPropertiesRow
      : undefined;
  }

  /** Requests the native frame notebook. @param input - Effective frame items and layout context. @param commandUrl - Originating frame slot. @returns Owned output or cancellation. */
  public async RequestFramePropertiesDialog(
    input: SwFramePageInput,
    commandUrl: string = WRITER_COMMAND_IDS.frameDialog,
  ): Promise<WriterFramePropertiesResult | undefined> {
    const completion = await this.controller.Request({
      commandUrl,
      kind: "frame-properties",
      input,
    });
    return completion.kind === "accepted"
      ? (completion.result as WriterFramePropertiesResult)
      : undefined;
  }

  /** Opens the original Frame style template over an ordinary named format. @param commandUrl - EditStyle command. @param template - Native style exchange. @returns Dialog lifetime. */
  public async RequestFrameStyleDialog(
    commandUrl: string,
    template: WriterFrameStyleTemplateRequest,
  ): Promise<void> {
    await this.controller.Request({ kind: "frame-style", commandUrl, template });
  }

  /** Opens a named list template through the shared dialog request lifecycle. @param commandUrl - Original style slot. @param template - Owned native template input. @returns Completion. */
  public async RequestListStyleDialog(
    commandUrl: string,
    template: WriterListStyleTemplateRequest,
  ): Promise<void> {
    await this.controller.Request({ kind: "list-style", commandUrl, template });
  }

  /** Requests the Writer Page Style tabs and returns the accepted item exchange. @param commandUrl - Originating command. @param initialValue - Current page geometry. @param pageInput - Borrowed native page items. @param htmlMode - Whether the document uses Writer HTML mode. @param registerStyles - Standard reference style and the Page tab picker entries. @param organizer - Named style General page exchange. @returns Accepted values or undefined. */
  public async RequestPageDialog(
    commandUrl: string,
    initialValue: WriterPageDescriptorValue,
    pageInput: SfxItemSet,
    htmlMode = false,
    registerStyles: readonly string[] = [],
    organizer?: WriterPageStyleOrganizer,
  ): Promise<WriterPageDialogResult | undefined> {
    const completion = await this.controller.Request({
      commandUrl,
      htmlMode,
      initialValue,
      kind: "page-style",
      pageInput,
      registerStyles,
      ...(organizer === undefined ? {} : { organizer }),
    });
    return completion.kind === "accepted"
      ? (completion.result as WriterPageDialogResult)
      : undefined;
  }

  /** Requests paragraph settings from the presenter. @param commandUrl - Originating slot. @param initialValue - Current paragraph values. @param paintLineNumbers - Current document line-number visibility. @param pageStyleNames - Available page styles. @param pageInput - Actual native page input. @param listStyleNames - Available named numbering styles. @param outlineLocked - Whether the current style owns its outline level. @param editListStyle - Opens the named template within this request. @returns Accepted values or undefined. */
  public async RequestParagraphDialog(
    commandUrl: string,
    initialValue: WriterParagraphFormatValue,
    paintLineNumbers: boolean,
    pageStyleNames: readonly string[],
    pageInput: SfxItemSet,
    listStyleNames: readonly string[] = [],
    outlineLocked = false,
    editListStyle?: WriterParagraphDialogRequest["editListStyle"],
  ): Promise<WriterParagraphDialogResult | undefined> {
    const completion = await this.controller.Request({
      commandUrl,
      initialValue,
      kind: "paragraph",
      ...(editListStyle === undefined ? {} : { editListStyle }),
      listStyleNames,
      outlineLocked,
      paintLineNumbers,
      pageStyleNames,
      pageInput,
    });
    return completion.kind === "accepted"
      ? (completion.result as WriterParagraphDialogResult)
      : undefined;
  }

  /** Opens a named Char template independently of the editing selection. @param commandUrl - Original EditStyle command. @param template - Native dialog exchange. @returns Dialog lifetime. */
  public async RequestCharacterStyleDialog(
    commandUrl: string,
    template: WriterCharacterStyleTemplateRequest,
  ): Promise<void> {
    await this.controller.Request({ kind: "character-style", commandUrl, template });
  }

  /** Opens a named Paragraph template over its format collection. @param commandUrl - Original EditStyle command. @param template - Native dialog exchange. @returns Dialog lifetime. */
  public async RequestParagraphStyleDialog(
    commandUrl: string,
    template: WriterParagraphStyleTemplateRequest,
  ): Promise<void> {
    await this.controller.Request({ kind: "paragraph-style", commandUrl, template });
  }

  /** Requests the original Writer Character dialog. @param commandUrl - Original slot. @param input - Borrowed native attributes. @param mode - Writer dialog mode. @param initialPage - Original tab ID, if supplied. @returns Owned output item set on acceptance. */
  public async RequestCharacterDialog(
    commandUrl: string,
    input: SfxItemSet,
    mode: "annotation" | "standard",
    initialPage?: string,
  ): Promise<SfxItemSet | undefined> {
    const completion = await this.controller.Request({
      kind: "character",
      mode,
      commandUrl,
      input,
      ...(initialPage !== undefined && { initialPage }),
    });
    return completion.kind === "accepted"
      ? (completion.result as Readonly<{ attributes: SfxItemSet }>).attributes
      : undefined;
  }

  /** Presents the original tracked-change comment dialog. @param initial - Native author, time and comment. @param travel - Native shell's travel handler. @returns Accepted comment including an empty value, or absence on cancellation. */
  public async RequestRedlineComment(
    initial: WriterRedlineCommentState,
    travel?: WriterRedlineCommentRequest["travel"],
  ): Promise<string | undefined> {
    const completion = await this.controller.Request({
      kind: "redline-comment",
      commandUrl: WRITER_COMMAND_IDS.commentChangeTracking,
      initial,
      ...(travel && { travel }),
    });
    return completion.kind === "accepted"
      ? (completion.result as WriterRedlineCommentResult).text
      : undefined;
  }

  /** Opens the native Go to Page input with the cursor's physical page. @param current - Physical page at the cursor. @param count - Number of physical pages. @returns Requested page or absence on cancellation. */
  public async RequestGotoPage(current: number, count: number): Promise<number | undefined> {
    const completion = await this.controller.Request({
      kind: "go-to-page",
      commandUrl: WRITER_COMMAND_IDS.gotoPage,
      current,
      count,
    });
    return completion.kind === "accepted"
      ? (completion.result as Readonly<{ page: number }>).page
      : undefined;
  }

  /** Opens Writer's configured query before deleting several comments. @param author - Author filter, if supplied. @returns Query answer, if completed. */
  public async RequestDeleteComments(author?: string): Promise<WriterQueryResult | undefined> {
    const completion = await this.controller.Request({
      kind: "delete-comments",
      commandUrl:
        author === undefined ? WRITER_COMMAND_IDS.deleteAllNotes : WRITER_COMMAND_IDS.deleteAuthor,
      ...(author !== undefined && { author }),
    });
    return completion.kind === "accepted" ? (completion.result as WriterQueryResult) : undefined;
  }

  /** Schedules the native query before entering Field Names mode. @returns Open query's answer. */
  public async RequestFieldNames(): Promise<WriterQueryResult | undefined> {
    const completion = await this.controller.Request({
      kind: "field-names",
      commandUrl: WRITER_COMMAND_IDS.fieldNames,
    });
    return completion.kind === "accepted" ? (completion.result as WriterQueryResult) : undefined;
  }

  /** Opens the original editing dialog with the attached field data. @param input - Original page values and travel state. @returns Acceptance, travel or cancellation. */
  public async RequestFieldEdit(
    input: WriterFieldEditInput,
  ): Promise<WriterFieldEditSubmission | undefined> {
    const completion = await this.controller.Request({
      kind: "edit-field",
      commandUrl: WRITER_COMMAND_IDS.editField,
      input,
    });
    return completion.kind === "accepted"
      ? (completion.result as WriterFieldEditSubmission)
      : undefined;
  }

  /** Opens the native Insert Rows or Columns dialog. @param column - Column mode. @returns Accepted count and direction. */
  public async RequestInsertRowColumn(
    column: boolean,
  ): Promise<WriterInsertRowColumnResult | undefined> {
    const completion = await this.controller.Request({
      kind: "insert-row-column",
      commandUrl: column
        ? WRITER_COMMAND_IDS.insertColumnDialog
        : WRITER_COMMAND_IDS.insertRowDialog,
      column,
    });
    return completion.kind === "accepted" && "after" in completion.result
      ? completion.result
      : undefined;
  }

  /** Requests the shared native table conversion dialog. @param toTable - Native direction. @returns Accepted conversion values. */
  public async RequestConvertTextTable(
    toTable: boolean,
  ): Promise<SwConvertTableResult | undefined> {
    const completion = await this.controller.Request({
      kind: toTable ? "convert-text-to-table" : "convert-table-to-text",
      commandUrl: toTable
        ? WRITER_COMMAND_IDS.convertTextToTable
        : WRITER_COMMAND_IDS.convertTableToText,
    });
    return completion.kind === "accepted" && "delimiter" in completion.result
      ? completion.result
      : undefined;
  }

  /** Opens the native shared split-cell dialog. @param input - Geometry and preference. @returns Accepted native split values. */
  public async RequestSplitCells(
    input: WriterSplitCellsInput,
  ): Promise<WriterSplitCellsResult | undefined> {
    const completion = await this.controller.Request({
      kind: "split-cells",
      commandUrl: WRITER_COMMAND_IDS.splitCell,
      input,
    });
    return completion.kind === "accepted" && "proportional" in completion.result
      ? completion.result
      : undefined;
  }

  /** Displays the native ERR_TBLSPLIT_ERROR information message. @returns Nothing. */
  public async ShowSplitCellsError(): Promise<void> {
    await this.controller.Request({
      kind: "split-cells-error",
      commandUrl: WRITER_COMMAND_IDS.splitCell,
    });
  }

  /** Requests the original embedded image dialog. @param input - Available frame styles. @returns Selected graphic and style or absence. */
  public async RequestInsertGraphic(
    input: SwInsertGraphicInput,
  ): Promise<SwInsertGraphicResult | undefined> {
    const completion = await this.controller.Request({
      kind: "insert-graphic",
      commandUrl: WRITER_COMMAND_IDS.insertGraphic,
      input,
    });
    return completion.kind === "accepted" && "graphic" in completion.result
      ? completion.result
      : undefined;
  }

  /** Requests the original Insert Caption modal. @param input - Active target and remembered state. @returns Accepted caption or absence. */
  public async RequestCaption(input: SwCaptionDialogInput): Promise<SwCaptionOptions | undefined> {
    const completion = await this.controller.Request({
      kind: "caption",
      commandUrl: WRITER_COMMAND_IDS.insertCaptionDialog,
      input,
    });
    return completion.kind === "accepted" && "caption" in completion.result
      ? completion.result
      : undefined;
  }

  /** Opens the table shell's native number format dialog. @param input - Actual cell format and preview value. @returns Accepted format key, if changed. */
  public async RequestTableNumberFormat(
    input: SwNumFormatDialogInput,
  ): Promise<number | undefined> {
    const completion = await this.controller.Request({
      kind: "table-number-format",
      commandUrl: WRITER_COMMAND_IDS.tableNumberFormatDialog,
      input,
    });
    return completion.kind === "accepted" && "format" in completion.result
      ? completion.result.format
      : undefined;
  }

  /** Requests the native Edit Sections dialog. @param commandUrl - Original command. @param sections - Snapshot of the live section tree. @param selected - Initially selected section. @returns Accepted edits or cancellation. */
  public async RequestEditSections(
    commandUrl: string,
    sections: readonly EditSectionRow[],
    selected: number,
  ): Promise<EditSectionResult | undefined> {
    const completion = await this.controller.Request({
      kind: "edit-sections",
      commandUrl,
      sections,
      selected,
    });
    return completion.kind === "accepted" && "changes" in completion.result
      ? (completion.result as EditSectionResult)
      : undefined;
  }

  /** Presents the native Insert Section notebook. @param commandUrl - Native slot URL. @param name - Proposed unique section name. @param names - Existing section names. @returns Accepted data and format tabs, if any. */
  public async RequestInsertSection(
    commandUrl: string,
    name: string,
    names: readonly string[],
  ): Promise<InsertSectionResult | undefined> {
    const completion = await this.controller.Request({
      kind: "insert-section",
      commandUrl,
      name,
      names,
    });
    return completion.kind === "accepted" && "layout" in completion.result
      ? completion.result
      : undefined;
  }

  /** Completes the matching request. @param id - Request identity. @param result - Accepted fields. @returns Whether it matched. */
  public Complete(id: number, result: WriterDialogResult): boolean {
    return this.controller.Complete(id, result);
  }

  /** Cancels the matching request. @param id - Request identity. @returns Whether it matched. */
  public Cancel(id: number): boolean {
    return this.controller.Cancel(id);
  }
}
