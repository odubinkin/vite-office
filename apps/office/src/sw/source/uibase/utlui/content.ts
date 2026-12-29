/** @fileoverview Connects the represented native Writer Navigator content index and cursor targets. */
import type { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import {
  GetFlyFrameFormats,
  RenameFlyFormat,
  type SwNavigatorFlyType,
} from "../../core/doc/docfly";
import { RES_TXTATR_ANNOTATION, RES_TXTATR_INETFMT } from "../../../inc/hintids";
import { SwPaM, SwPosition, fnMoveBackward } from "../../core/crsr/pam";
import { GetTableCursorStart } from "../../core/crsr/trvltbl";
import { SwTableNode, type SwNode } from "../../core/docnode/node";
import { GetCurTOX, GotoNextSameTOXMark } from "../../core/doc/doctxm";
import { FindRegion, GetRegionBoundary } from "../../core/crsr/trvlreg";
import * as ContentMembers from "./content-members";
import { DeleteReferences, ToggleSectionFlag, type SectionFlag } from "./content-named-actions";
import { GetReferenceAt, IsRegion } from "./content-named";
import { FindDirectionalTOXMark } from "../../core/crsr/crstrvl";
import { WRITER_MAX_LIST_LEVEL } from "../../core/doc/list";
import type { SwRootFrame } from "../../core/layout/newfrm";
import { SwTextINetFormat } from "../../core/txtnode/txtatr2";
import { SwTextNode } from "../../core/txtnode/ndtxt";
import type { SwPostItMgr } from "../docvw/PostItMgr";
import { DeleteSectionFormats } from "../wrtsh/wrtsh-section";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { GetIndexTargets, GetTOXMarkAt } from "./content-index";
import { GetURLFieldContentName } from "./content-hyperlink";
import {
  OutlineTrackingMode,
  SwNavigationConfig,
  type NavigatorContentType,
  type TrackedContentType,
} from "./navicfg";

/** Original content families with connected Writer model ownership. */
export type SwNavigatorContentType = NavigatorContentType;

/** Command identifiers from the native Navigator heading toolbar. */
export type SwNavigatorHeadingCommand = "promote" | "demote" | "chapterup" | "chapterdown";

/** One existing Writer document entry in the navigation tree. */
export interface SwNavigatorContent {
  readonly id: string;
  readonly title: string;
  readonly level?: number;
  readonly invisible?: boolean;
  readonly protected?: boolean;
  readonly hidden?: boolean;
}

/** A root category in the native content tree. */
export interface SwNavigatorContentGroup {
  readonly type: SwNavigatorContentType;
  readonly contents: readonly SwNavigatorContent[];
  readonly alphabetical: boolean;
}

const contentTypes = [
  "outline",
  "table",
  "frame",
  "graphic",
  "bookmark",
  "section",
  "hyperlink",
  "reference",
  "index",
  "comment",
] as const;

/** Builds the native content tree from the active document and moves its real editing cursor. */
export class SwContentTree {
  private readonly identities = new WeakMap<object, string>();
  private nextIdentity = 1;
  private selectedBookmarkName = "";
  private lastGotoSection: string | undefined;
  private lastGotoOutline: number | undefined;
  private rootType: SwNavigatorContentType | undefined;
  private readonly sortedCategories: Set<SwNavigatorContentType>;
  private outlineLevel: number;
  private outlineTracking: OutlineTrackingMode;
  private readonly trackContentType: Record<TrackedContentType, boolean>;

  /** Borrows the native editing and page-layout owners. @param shell - Persistent Writer shell. @param layout - Current physical page-frame source. @param config - Navigator preferences. @param postIts - Active annotation manager. @param displayChanged - Notifies the view to refresh the Navigator projection. @returns Navigator model. */
  constructor(
    private readonly shell: SwWrtShell,
    private readonly layout: SwRootFrame,
    private readonly config = new SwNavigationConfig(),
    private readonly postIts?: SwPostItMgr,
    private readonly displayChanged?: () => void,
  ) {
    this.rootType = config.GetRootType();
    this.sortedCategories = new Set(
      contentTypes.filter(
        /** Reads the native current preference for each represented category. @param type - Original content family. @returns Whether its sort bit is set. */
        (type) => config.IsAlphabeticSort(type),
      ),
    );
    this.outlineLevel = config.GetOutlineLevel();
    this.outlineTracking = config.GetOutlineTracking();
    this.trackContentType = {
      table: config.GetContentTypeTrack("table"),
      frame: config.GetContentTypeTrack("frame"),
      graphic: config.GetContentTypeTrack("graphic"),
      bookmark: config.GetContentTypeTrack("bookmark"),
      section: config.GetContentTypeTrack("section"),
      reference: config.GetContentTypeTrack("reference"),
      hyperlink: config.GetContentTypeTrack("hyperlink"),
      index: config.GetContentTypeTrack("index"),
      comment: config.GetContentTypeTrack("comment"),
    };
  }

  /** Lists represented content in native category and configured member order. @returns Content tree roots. */
  public GetContents(): readonly SwNavigatorContentGroup[] {
    const targets = this.GetTargets().filter(
      /** Limits outline members to the visible depth. @param target - Original content target. @returns Whether the entry is represented. */
      (target) => target.type !== "outline" || (target.level ?? 0) <= this.outlineLevel,
    );
    return contentTypes.map(
      /** Builds one native content root. @param type - Content family. @returns Named group. */
      (type) => {
        const contents = targets.filter(
          /** Admits only this native content kind. @param target - Document entry. @returns Whether to include it. */
          (target) => target.type === type,
        );
        const alphabetical = this.IsAlphabeticSort(type);
        if (alphabetical) contents.sort(ContentMembers.CompareContentNames);
        return { type, contents, alphabetical };
      },
    );
  }

  /** Activates one stable content row if its owner is still in this document. @param id - Current tree identity. @returns Whether the original content was reached. */
  public GotoContent(id: string): boolean {
    const target = this.GetTargets().find(
      /** Ignores entries that were removed or replaced after selection. @param entry - Live content row. @returns Whether it is the requested target. */
      (entry) => entry.id === id,
    );
    if (!target || target.invisible) return false;
    if (target.index && GetCurTOX(this.shell.GetCursor().GetPoint().GetNode()) === target.index)
      return false;
    if (target.region && this.shell.IsTableMode()) return false;
    this.lastGotoSection = target.region ? target.id : undefined;
    const oldBookmark = this.selectedBookmarkName;
    this.selectedBookmarkName = target.type === "bookmark" ? target.title : "";
    this.lastGotoOutline =
      target.type === "outline"
        ? this.shell.GetDoc().GetNodes().GetOutLineNds().Seek_Entry(target.node).position
        : undefined;
    if (target.fly) return this.shell.GotoFly(target.fly);
    if (target.indexMark) {
      const mark = GotoNextSameTOXMark(this.shell.GetDoc(), target.indexMark);
      return this.SetCursor(mark.node, mark.offset);
    }
    if (target.hyperlink) {
      const start = new SwPosition(target.node, target.offset);
      const position = new SwPaM(start);
      start.Dispose();
      try {
        // Native GotoINetAttr is followed by one Chars step.
        position.Move();
        return this.SetCursor(target.node, position.GetPoint().GetContentIndex());
      } finally {
        position.Dispose();
      }
    }
    return this.SetCursor(target.node, target.offset, oldBookmark !== this.selectedBookmarkName);
  }

  /** Selects from the original body cursor to a Navigator target as in SwContentTree::GotoContent. @param id - Tree identity. @returns Whether to restore document focus. */
  public SelectToContent(id: string): boolean {
    const nodes = this.shell.GetDoc().GetNodes();
    const origin = this.shell.GetCursor().GetPoint();
    if (this.shell.IsCursorInTable() || origin.GetNodeIndex() <= nodes.GetEndOfExtras().GetIndex())
      return true;
    const anchor = new SwPosition(origin);
    try {
      return this.shell.RunNotificationTransaction(
        /** Publishes only the extended selection. @returns Whether the entry was reached. */ () => {
          if (!this.GotoContent(id)) return false;
          const range = new SwPaM(this.shell.GetCursor().GetPoint());
          try {
            const point = range.GetPoint();
            // Follow the native table-start and one-character-left loop.
            let table = point.GetNode().FindTableNode();
            while (table) {
              const start = GetTableCursorStart(table, true);
              if (!start || start.GetIndex() > point.GetNodeIndex()) break;
              point.Assign(start, 0);
              if (!range.Move(fnMoveBackward)) break;
              table = point.GetNode().FindTableNode();
            }
            this.shell.SelectToContent(point, anchor);
            return true;
          } finally {
            range.Dispose();
          }
        },
      );
    } finally {
      anchor.Dispose();
    }
  }

  /** Applies source inline rename through the matching document name owner. @param id - Navigator content identity. @param name - New name. @returns Whether renamed. */
  public RenameContent(id: string, name: string): boolean {
    if (this.shell.GetViewOptions().IsReadonly()) return false;
    const target = this.GetTargets().find(
      /** Resolves the still attached original fly. @param entry - Current Navigator target. @returns Whether it matches. */
      (entry) => entry.id === id,
    );
    return target?.fly ? RenameFlyFormat(target.fly, name) : this.RenameTable(id, name);
  }

  /** Reads whether any requested fly row can execute native deletion. @param type - Original frame or image category. @param id - Specific row or whole category. @returns Whether deletion is available. */
  public CanDeleteFlyContent(type: SwNavigatorFlyType, id?: string): boolean {
    return this.GetDeletableFlies(type, id).length > 0;
  }

  /** Runs the original selected-object deletion path, grouping category removal as one action. @param type - Frame or image category. @param id - Optional single row. @returns Whether any object changed. */
  public DeleteFlyContent(type: SwNavigatorFlyType, id?: string): boolean {
    const flies = this.GetDeletableFlies(type, id);
    if (flies.length === 0) return false;
    const document = this.shell.GetDoc();
    const history = document.GetUndoManager();
    return this.shell.RunNotificationTransaction(
      /** Publishes object removal and caret state together. @returns Whether changed. */
      () =>
        document.RunModelTransaction(
          /** Uses one native undo group for a category. @returns Whether changed. */
          () => {
            if (id === undefined)
              history.StartUndo(type === "frame" ? "Delete Frames" : "Delete Images");
            let changed = false;
            try {
              for (const fly of flies)
                if (this.shell.GotoFly(fly)) changed = this.shell.DelRight() || changed;
            } finally {
              if (id === undefined) history.EndUndo();
            }
            return changed;
          },
        ),
    );
  }

  /** Resolves visible, still admitted native frame formats. @param type - Original category. @param id - Specific row or whole group. @returns Deletable fly owners in tree order. */
  private GetDeletableFlies(type: SwNavigatorFlyType, id?: string): SwFlyFrameFormat[] {
    return this.GetTargets().flatMap(
      /** Keeps only the original requested fly format. @param entry - Live tree row. @returns A deletable format or empty. */
      (entry) =>
        entry.type === type &&
        (id === undefined || id === entry.id) &&
        entry.fly &&
        this.shell.CanDeleteFly(entry.fly)
          ? [entry.fly]
          : [],
    );
  }

  /** Applies the native Navigator table-name admission before changing the real frame format. @param id - Stable Navigator table identity. @param name - Requested tree label. @returns Whether the table was renamed. */
  public RenameTable(id: string, name: string): boolean {
    const doc = this.shell.GetDoc();
    if (!name || /[ .<>]/u.test(name) || doc.FindTableFormatByName(name)) return false;
    const table = this.FindTableTarget(id);
    if (!table || this.shell.GetViewOptions().IsReadonly()) return false;
    this.shell.SetTableName(table.GetTable().GetFrameFormat(), name);
    return true;
  }

  /** Reads the native protection status of a connected Navigator table. @param id - Stable table row identity. @returns Current protection state. */
  public GetTableProtection(
    id: string,
  ): { readonly any: boolean; readonly full: boolean } | undefined {
    const table = this.FindTableTarget(id);
    return table && this.shell.GetDoc().HasTableAnyProtection(table.GetTable().GetName());
  }

  /** Clears cell protection through the native named-table command. @param id - Stable table row identity. @returns Whether any cell changed. */
  public UnProtectTable(id: string): boolean {
    const table = this.FindTableTarget(id);
    if (!table || this.shell.GetViewOptions().IsReadonly()) return false;
    this.GotoContent(id);
    return this.shell.UnProtectCells(table.GetTable().GetName());
  }

  /** Reports whether a table row or category permits a native Delete action. @param id - Specific Navigator table identity, or undefined for the category. @returns Whether a writable table can be deleted. */
  public CanDeleteTable(id?: string): boolean {
    if (this.shell.GetViewOptions().IsReadonly()) return false;
    if (id !== undefined) {
      const table = this.FindTableTarget(id);
      return (
        table !== undefined &&
        !this.GetTableProtection(id)?.full &&
        GetTableCursorStart(table, false) !== undefined
      );
    }
    return this.shell
      .GetDoc()
      .GetTables()
      .some(
        /** Admits only represented tables with at least one unprotected cell. @param table - Native table. @returns Whether eligible. */
        (table) => GetTableCursorStart(table.GetTableNode(), false) !== undefined,
      );
  }

  /** Deletes the Navigator table category through the native shell in one undo group. @returns Whether any table was deleted. */
  public DeleteTables(): boolean {
    if (!this.CanDeleteTable()) return false;
    const document = this.shell.GetDoc();
    const tables = document.GetTables();
    const undo = document.GetUndoManager();
    return this.shell.RunNotificationTransaction(
      /** Publishes deletion and history as one native action. @returns Whether any table was removed. */
      () =>
        document.RunModelTransaction(
          /** Executes the ordered table removals under a single undo group. @returns Whether modified. */
          () => {
            let deleted = false;
            undo.StartUndo("Delete Tables");
            try {
              for (const table of tables) {
                const first = GetTableCursorStart(table.GetTableNode(), false);
                if (first && this.SetCursor(first, 0))
                  deleted = this.shell.DeleteTable() || deleted;
              }
            } finally {
              undo.EndUndo();
            }
            return deleted;
          },
        ),
    );
  }

  /** Resolves the still-connected table owner from a row identity. @param id - Original table row identity. @returns Current native table node. */
  private FindTableTarget(id: string): SwTableNode | undefined {
    return this.shell
      .GetDoc()
      .GetNodes()
      .entries()
      .find(
        /** Matches the original table format owner by identity. @param node - Original document node. @returns Whether it owns the requested table. */
        (node): node is SwTableNode =>
          node instanceof SwTableNode && this.identities.get(node.GetTable()) === id,
      );
  }

  /** Selects the exact internet attribute for the existing edit or remove hyperlink slot. @param id - Navigator hyperlink identity. @returns Whether the linked span still exists. */
  public SelectHyperlink(id: string): boolean {
    const hyperlink = this.GetTargets().find(
      /** Matches the borrowed native hyperlink owner. @param entry - Current entry. @returns Whether it is the requested hyperlink. */
      (entry) => entry.id === id,
    )?.hyperlink;
    const node = hyperlink?.GetpTextNode();
    if (!hyperlink || !node) return false;
    const start = new SwPosition(node, hyperlink.GetStart());
    const end = new SwPosition(node, hyperlink.GetEnd());
    try {
      this.shell.SetPaM(end, start);
      return true;
    } finally {
      end.Dispose();
      start.Dispose();
    }
  }

  /** Opens the anchored annotation editor through the native sidebar manager. @param id - Navigator comment identity. @returns Whether the annotation still exists. */
  public EditComment(id: string): boolean {
    const target = this.FindCommentTarget(id);
    if (!target?.comment || !this.postIts) return false;
    this.SetCursor(target.node, target.offset);
    this.postIts.Focus(target.comment);
    return true;
  }

  /** Deletes all annotations through the original configurable confirmation and undo. @returns Whether any annotation was deleted. */
  public async DeleteComments(): Promise<boolean> {
    return (await this.postIts?.DeleteNotes()) ?? false;
  }

  /** Deletes an existing annotation via the native sidebar manager. @param id - Navigator comment identity. @returns Whether the annotation was removed. */
  public DeleteComment(id: string): boolean {
    const target = this.FindCommentTarget(id);
    if (!target?.comment) return false;
    this.SetCursor(target.node, target.offset);
    return this.postIts?.Delete(target.comment.GetField().GetPostItId()) ?? false;
  }

  /** Resolves a still-anchored comment by the native format address. @param id - Navigator comment identity. @returns Current comment target. */
  private FindCommentTarget(id: string): ContentMembers.SwNavigatorTarget | undefined {
    return this.GetTargets().find(
      /** Matches the borrowed native annotation owner. @param entry - Current entry. @returns Whether it is requested. */
      (entry) => entry.type === "comment" && entry.id === id,
    );
  }

  /** Returns the displayed content root. @returns A single category or undefined when showing all categories. */
  public GetRootType(): SwNavigatorContentType | undefined {
    return this.rootType;
  }

  /** Persists and displays the current content root. @param type - Category or undefined when showing all categories. @returns Nothing. */
  public SetRootType(type?: SwNavigatorContentType): void {
    if (this.rootType === type) return;
    this.rootType = type;
    this.config.SetRootType(type);
    this.displayChanged?.();
  }

  /** Reads the category's current display order. @param type - Content category. @returns Whether it is sorted by name. */
  public IsAlphabeticSort(type: SwNavigatorContentType): boolean {
    return this.sortedCategories.has(type);
  }

  /** Updates the category display order and its corresponding persisted bit. @param type - Content category. @param enabled - Whether to display alphabetically. @returns Nothing. */
  public SetAlphabeticSort(type: SwNavigatorContentType, enabled: boolean): void {
    if (type === "index" || this.IsAlphabeticSort(type) === enabled) return;
    if (enabled) this.sortedCategories.add(type);
    else this.sortedCategories.delete(type);
    this.config.SetAlphabeticSort(type, enabled);
    this.displayChanged?.();
  }

  /** Moves to the preceding or following native document item in the chosen category. @param type - Supported cursor target. @param forward - True for next. @returns Whether a target was reached. */
  public MoveContent(
    type: "outline" | "table" | "bookmark" | "comment" | "section",
    forward: boolean,
  ): boolean {
    if (type === "bookmark") return this.MoveBookmark(forward);
    if (type === "table") return this.MoveTableContent(forward);
    const point = this.shell.GetCursor().GetPoint();
    const currentNode = point.GetNode();
    if (type === "section") {
      this.lastGotoSection = undefined;
      const node = FindRegion(currentNode, forward);
      return node ? this.SetCursor(node, 0) : false;
    }
    if (type === "outline") {
      const outlines = this.shell.GetDoc().GetNodes().GetOutLineNds();
      const { found, position } = outlines.Seek_Entry(currentNode);
      const headings = outlines.entries();
      if (headings.length === 0) return false;
      const index = forward ? position + Number(found) : position - 1;
      const candidate = (index + headings.length) % headings.length;
      if ((!forward || found) && candidate === position) return false;
      const heading = headings[candidate]?.GetTextNode();
      return heading ? this.SetCursor(heading, 0) : false;
    }
    const candidates = this.GetTargets().filter(
      /** Keeps annotations with available native sidebar windows. @param entry - Model target. @returns Whether it can be reached. */
      (entry) => entry.comment !== undefined && this.postIts?.IsVisible(entry.comment) === true,
    );
    const ordered = forward ? candidates : candidates.reverse();
    const target =
      ordered.find(
        /** Finds a comment anchor in the requested direction. @param entry - Model target. @returns Whether it is ahead or behind the current caret. */
        (entry) => {
          const comparison =
            entry.node.GetIndex() - currentNode.GetIndex() ||
            entry.offset - point.GetContentIndex();
          return forward ? comparison > 0 : comparison < 0;
        },
      ) ?? ordered[0];
    return target ? this.EditComment(target.id) : false;
  }

  /** Traverses real table sections in node order and admits their first reachable cell. @param forward - True for next. @returns Whether the caret reached a table. */
  private MoveTableContent(forward: boolean): boolean {
    const point = this.shell.GetCursor().GetPoint().GetNode();
    const current = point.FindTableNode();
    const candidates = this.shell
      .GetDoc()
      .GetNodes()
      .entries()
      .filter(
        /** Selects native table sections, including nested tables. @param node - Connected node. @returns Whether it owns a table. */
        (node): node is SwTableNode => node instanceof SwTableNode,
      );
    const ordered = forward ? candidates : candidates.reverse();
    const boundary = forward
      ? (current?.EndOfSectionIndex() ?? point.GetIndex())
      : point.GetIndex();
    const first = ordered.findIndex(
      /** Starts past the current section going forward, or at a preceding different table going backward. @param table - Native table start. @returns Whether it precedes wrapping. */
      (table) =>
        forward ? table.GetIndex() > boundary : table !== current && table.GetIndex() < boundary,
    );
    for (let i = 0; i < ordered.length; i++) {
      const table = ordered[(Math.max(0, first) + i) % ordered.length];
      if (!table) continue;
      const target = GetTableCursorStart(table, this.shell.GetViewOptions().IsReadonly());
      if (target) return this.SetCursor(target, 0);
    }
    return false;
  }

  /** Navigates to a bookmark range with the start as the moving end. @param forward - True for next. @returns Whether a bookmark was reached. */
  private MoveBookmark(forward: boolean): boolean {
    const marks = this.shell.GetDoc().GetIDocumentMarkAccess().GetBookmarks();
    const point = this.shell.GetCursor().GetPoint();
    const target = forward
      ? (marks.find(
          /** Matches the native next visible bookmark by its start position. @param mark - Existing mark. @returns Whether its range starts ahead. */
          (mark) => !mark.IsHidden() && mark.GetMarkStart().compare(point) > 0,
        ) ?? marks[0])
      : (marks
          .filter(
            /** Matches the native previous visible bookmark by its end position. @param mark - Existing mark. @returns Whether its range ends behind. */
            (mark) => !mark.IsHidden() && mark.GetMarkEnd().compare(point) < 0,
          )
          .sort(
            /** Ranks overlaps by their visible end position. @param a - First mark. @param b - Second mark. @returns Native reverse order. */
            (a, b) => b.GetMarkEnd().compare(a.GetMarkEnd()),
          )[0] ?? marks.at(-1));
    if (!target) return false;
    this.shell.SetPaM(target.GetMarkStart(), target.IsExpanded() ? target.GetMarkEnd() : undefined);
    return true;
  }

  /** Reads the original maximum heading depth. @returns Outline level. */
  public GetOutlineLevel(): number {
    return this.outlineLevel;
  }

  /** Updates the persistent outline depth used by the represented content list. @param level - Native outline level. @returns Nothing. */
  public SetOutlineLevel(level: number): void {
    if (level === this.outlineLevel) return;
    this.outlineLevel = level;
    this.config.SetOutlineLevel(level);
  }

  /** Reads the active outline tracking mode. @returns Original configuration value. */
  public GetOutlineTracking(): OutlineTrackingMode {
    return this.outlineTracking;
  }

  /** Sets the current outline tracking mode. @param mode - Native outline tracking mode. @returns Nothing. */
  public SetOutlineTracking(mode: OutlineTrackingMode): void {
    this.outlineTracking = mode;
    this.config.SetOutlineTracking(mode);
  }

  /** Reads tracking for a represented content type. @param type - Native content type. @returns Whether tracking is active. */
  public GetContentTypeTracking(type: TrackedContentType): boolean {
    return this.trackContentType[type];
  }

  /** Sets tracking for a represented type. @param type - Native content type. @param track - New state. @returns Nothing. */
  public SetContentTypeTracking(type: TrackedContentType, track: boolean): void {
    this.trackContentType[type] = track;
    this.config.SetContentTypeTrack(type, track);
  }

  /** Resolves the outlines belonging to marked search cursors. @returns Outline identities, or undefined when no cursor has a mark. */
  public GetOutlinesWithSelection(): ReadonlySet<string> | undefined {
    const headings = this.shell.GetDoc().GetNodes().GetOutLineNds().entries();
    let selected: Set<string> | undefined;
    for (const cursor of this.shell.GetCursor().GetRingContainer()) {
      if (!cursor.HasMark()) continue;
      selected ??= new Set();
      const position = this.shell.GetOutlinePos(0xff, cursor);
      const heading = position === undefined ? undefined : headings[position];
      if (heading) selected.add(this.GetIdentity(heading));
    }
    return selected;
  }

  /** Resolves the selected named section and the properties represented in its popup. @param id - Native row identity. @returns Section properties and protection admission. */
  public GetRegionActions(
    id: string,
  ): { hidden: boolean; protected: boolean; canProtect: boolean } | undefined {
    const region = this.GetTargets().find(
      /** Resolves the current named section. @param row - Live content row. @returns Whether it is the selected row. */
      (row) => row.id === id,
    )?.region;
    if (!region) return undefined;
    const section = region.GetSection();
    const data = section.GetSectionData();
    const protectedFlag = section.IsProtect();
    return {
      hidden: data.hidden && data.condHidden,
      protected: protectedFlag,
      canProtect: !protectedFlag || data.password.length === 0,
    };
  }

  /** Toggles the selected section flag through the native update action. @param id - Named section row identity. @param flag - Original check item. @returns Whether the section changed. */
  public ToggleRegionFlag(id: string, flag: SectionFlag): boolean {
    const region = this.GetTargets().find(
      /** Retains the live section across popup state changes. @param row - Current row. @returns Whether it matches. */
      (row) => row.id === id,
    )?.region;
    return region ? ToggleSectionFlag(this.shell, region, flag) : false;
  }

  /** Admits native deletion of a visible reference row or category. @param id - Selected identifier, or absent for the category. @returns Whether deletion is available. */
  public CanDeleteReferences(id?: string): boolean {
    return (
      !this.shell.GetViewOptions().IsReadonly() &&
      this.GetTargets().some(
        /** Selects live visible reference content. @param row - Current target. @returns Whether it admits deletion. */
        (row) => !!row.reference && !row.invisible && (id === undefined || row.id === id),
      )
    );
  }

  /** Deletes the selected reference or the complete native category. @param id - Content identifier, or absent for the category. @returns Whether a mark was deleted. */
  public DeleteReferences(id?: string): boolean {
    if (!this.CanDeleteReferences(id)) return false;
    const targets = this.GetTargets().filter(
      /** Retains each selected native reference owner. @param row - Current target. @returns Whether it belongs to this deletion. */
      (row) => !!row.reference && (id === undefined || row.id === id),
    );
    return (
      (id === undefined || this.GotoContent(id)) &&
      DeleteReferences(this.shell, targets, id === undefined)
    );
  }

  /** Checks the native individual and category admission for deleting section boundaries. @param id - Row identity, or absent for the category. @returns Whether the operation is available. */
  public CanDeleteRegions(id?: string): boolean {
    return (
      !this.shell.GetViewOptions().IsReadonly() &&
      this.GetTargets().some(
        /** Finds an eligible visible and unprotected section entry. @param row - Current tree row. @returns Whether this row can be removed. */
        (row) =>
          !!row.region && !row.invisible && !row.protected && (id === undefined || row.id === id),
      )
    );
  }

  /** Removes the section wrappers retained by the selected row or category. @param id - Section row identity, or absent for the category. @returns Whether any wrappers were removed. */
  public DeleteRegions(id?: string): boolean {
    if (!this.CanDeleteRegions(id)) return false;
    const targets = this.GetTargets();
    if (id === undefined && this.IsAlphabeticSort("section"))
      targets.sort(ContentMembers.CompareContentNames);
    const sections = targets.flatMap(
      /** Borrows each named section to remove. @param row - Current tree row. @returns Section in the current deletion scope. */
      (row) => (row.region && (id === undefined || row.id === id) ? [row.region] : []),
    );
    if (id !== undefined) this.GotoContent(id);
    return DeleteSectionFormats(
      this.shell,
      sections,
      id === undefined ? "Delete Sections" : undefined,
    );
  }

  /** Selects the visible range of an ordinary named section. @param id - Content row identity. @returns Whether the selection was applied. */
  public SelectRegion(id: string): boolean {
    const region = this.GetTargets().find(
      /** Resolves the original live section by tree identity. @param target - Content row. @returns Whether it matches. */
      (target) => target.id === id && !target.invisible,
    )?.region;
    if (!region) return false;
    const first = GetRegionBoundary(region, true);
    const last = GetRegionBoundary(region, false);
    if (!first || !last) return false;
    const point = new SwPosition(first, 0);
    const mark = new SwPosition(last, last.Len());
    try {
      this.shell.SetPaM(point, mark);
      return true;
    } finally {
      point.Dispose();
      mark.Dispose();
    }
  }

  /** Navigates by the original index entry movement slot. @param forward - True for next. @returns Whether an index entry was reached. */
  public GotoNxtPrvTOXMark(forward: boolean): boolean {
    if (this.shell.IsTableMode()) return false;
    const entry = FindDirectionalTOXMark(this.shell.GetCursor().GetPoint(), forward);
    return entry ? this.SetCursor(entry.node, entry.offset) : false;
  }

  /** Resolves the native cursor tracking priority in the current tree scope. @param root - Optional original content category root. @returns Tracked identity, undefined to clear, or null when tracking stops without changing selection. */
  public UpdateTracking(root?: SwNavigatorContentType): string | null | undefined {
    const selectedFly = this.shell.GetSelectedFlyFrame();
    const cursorFly = this.shell.getShellCursor().GetPoint().GetNode().GetFlyFormat();
    const fly = selectedFly ?? cursorFly;
    if (fly) {
      const entry = GetFlyFrameFormats(this.shell.GetDoc()).find(
        /** Resolves the actual selected or enclosing fly. @param candidate - Connected object. @returns Whether it is the active owner. */
        (candidate) => candidate.format === fly,
      );
      if (entry && (root === undefined || root === entry.type))
        return this.GetContentTypeTracking(entry.type) ? this.GetIdentity(fly) : null;
      if (selectedFly) return undefined;
    }
    const outline = this.shell.GetOutlinePos();
    const afterOutlineNavigation =
      this.lastGotoOutline !== undefined && outline === this.lastGotoOutline;
    if (!afterOutlineNavigation) {
      this.lastGotoOutline = undefined;
      const point = this.shell.GetCursor().GetPoint();
      const node = point.GetNode().GetTextNode();
      const offset = point.GetContentIndex();
      if (!this.shell.IsTableMode() && (root === undefined || root === "reference")) {
        const reference = GetReferenceAt(node, offset);
        if (reference)
          return this.GetContentTypeTracking("reference") ? this.GetIdentity(reference) : null;
      }
      if (root === undefined || root === "hyperlink") {
        const attribute = node?.GetTextAttrAt(offset, RES_TXTATR_INETFMT);
        if (node && attribute instanceof SwTextINetFormat)
          return !this.GetContentTypeTracking("hyperlink")
            ? null
            : GetURLFieldContentName(node, attribute)
              ? this.GetIdentity(attribute)
              : undefined;
      }
      if (root === undefined || root === "comment") {
        const comment =
          node?.GetpSwpHints()?.GetTextAttrForCharAt(offset, RES_TXTATR_ANNOTATION)?.GetAttr() ??
          this.postIts?.GetActiveField();
        if (comment)
          return this.GetContentTypeTracking("comment") ? this.GetIdentity(comment) : null;
      }
      const table = this.shell.IsCursorInTable()?.GetTable();
      if (table && this.GetContentTypeTracking("table") && (root === undefined || root === "table"))
        return this.GetIdentity(table);
      if (root === undefined || root === "index") {
        const index = node && GetCurTOX(node);
        if (index) return this.GetContentTypeTracking("index") ? this.GetIdentity(index) : null;
        const mark = GetTOXMarkAt(node, offset);
        if (mark)
          return this.GetContentTypeTracking("index")
            ? GetIndexTargets(this.shell.GetDoc(), this.GetIdentity).find(
                /** Matches the attached mark rather than its display name. @param entry - Index row. @returns Whether the entry owns the active hint. */
                (entry) => entry.indexMark?.mark === mark && !entry.invisible,
              )?.id
            : null;
      }
      if (root === undefined || root === "section") {
        const section = point.GetNode().FindSectionNode();
        if (section && IsRegion(section)) {
          const id = this.GetIdentity(section.GetSection().GetFormat());
          if (this.GetContentTypeTracking("section")) return id;
          if (this.lastGotoSection === id) return null;
        }
      }
    }
    if (
      outline !== undefined &&
      this.GetOutlineTracking() !== OutlineTrackingMode.Off &&
      (root === undefined || root === "outline")
    ) {
      const heading = this.shell.GetDoc().GetNodes().GetOutLineNds().entries()[outline];
      if (heading) return this.GetIdentity(heading);
    }
    return this.GetContentTypeTracking("bookmark") && (root === undefined || root === "bookmark")
      ? this.FindBookmarkAtCursor().id
      : undefined;
  }

  /** Queries the native bookmark toolbar admission at the current cursor position. @param id - Selected bookmark row. @returns Whether it is the bookmark associated with the cursor. */
  public IsSelectedBookmarkAtCursor(id: string): boolean {
    if (this.shell.IsCursorInTable()) return false;
    const match = this.FindBookmarkAtCursor();
    return match.confirmed && match.id === id;
  }

  /** Scans the native bookmark index, preserving the distinct toolbar and tracking fallbacks. @returns Candidate bookmark and whether the native scan returned before its end. */
  private FindBookmarkAtCursor(): { id: string | undefined; confirmed: boolean } {
    const point = this.shell.GetCursor().GetPoint();
    let previous: string | undefined;
    for (const mark of this.shell.GetDoc().GetIDocumentMarkAccess().GetBookmarks()) {
      const [start, end] = mark.GetMarkStartEnd();
      if (point.compare(start) < 0 && previous !== undefined)
        return { id: previous, confirmed: true };
      if (point.compare(start) >= 0 && point.compare(end) <= 0) {
        previous = this.GetIdentity(mark);
        if (mark.GetName() === this.selectedBookmarkName) return { id: previous, confirmed: true };
      }
    }
    return { id: previous, confirmed: false };
  }

  /** Removes a selected ordinary bookmark or the entire Bookmark category in one native edit. @param id - Selected bookmark, or absent for the category. @returns Whether any bookmarks were removed. */
  public DeleteBookmarks(id?: string): boolean {
    if (this.shell.GetViewOptions().IsReadonly()) return false;
    const document = this.shell.GetDoc();
    const marks = document.GetIDocumentMarkAccess().GetBookmarks();
    const text = this.shell.GetTextShell();
    if (id !== undefined) {
      const mark = marks.find(
        /** Resolves the current owned mark. @param bookmark - Attached bookmark. @returns Whether it is selected. */
        (bookmark) => this.identities.get(bookmark) === id,
      );
      return (
        mark !== undefined &&
        this.GotoContent(id) &&
        text.ApplyBookmarkOperation({ action: "remove", name: mark.GetName() })
      );
    }
    if (marks.length === 0) return false;
    const undo = document.GetUndoManager();
    return this.shell.RunNotificationTransaction(
      /** Groups the complete category removal and publishes one model update. @returns Whether content was deleted. */
      () =>
        document.RunModelTransaction(
          /** Records the existing per-bookmark history actions in one native undo group. @returns Whether content was deleted. */
          () => {
            undo.StartUndo("Delete Bookmarks");
            try {
              for (const mark of marks)
                text.ApplyBookmarkOperation({ action: "remove", name: mark.GetName() });
              return true;
            } finally {
              undo.EndUndo();
            }
          },
        ),
    );
  }

  /** Executes one native Navigator action on selected chapters in document order. @param ids - Selected tree identities. @param command - Native heading toolbar action. @param withChildren - Whether selected chapters include sublevels. @returns Surviving selections for native outline root view. */
  public ExecCommand(
    ids: readonly string[],
    command: SwNavigatorHeadingCommand,
    withChildren = true,
  ): string[] {
    if (this.shell.GetViewOptions().IsReadonly()) return [];
    const document = this.shell.GetDoc();
    const outlineIndex = document.GetNodes().GetOutLineNds();
    const outlines = outlineIndex.entries();
    const wanted = new Set(ids);
    const moving = command === "chapterup" || command === "chapterdown";
    const chapters: { id: string; heading: SwTextNode }[] = [];
    let nextChapter = 0;
    for (let index = 0; index < outlines.length; index++) {
      const heading = outlines[index];
      const id = heading && this.identities.get(heading);
      if (!heading || !id || !wanted.has(id) || index < nextChapter) continue;
      chapters.push({ id, heading });
      if (withChildren || !moving) nextChapter = this.GetChapterEnd(outlines, index);
    }
    if (chapters.length === 0) return [];
    const order = command === "chapterdown" ? [...chapters].reverse() : chapters;
    const manager = document.GetUndoManager();
    this.shell.RunNotificationTransaction(
      /** Batches the grouped chapter edits and cursor changes. @returns Nothing. */
      () =>
        document.RunModelTransaction(
          /** Begins a single Undo action for the selected tree rows. @returns Nothing. */
          () => {
            manager.StartUndo(moving ? "Move chapter" : "Outline level");
            try {
              for (const { heading } of order) {
                const currentOutlines = outlineIndex.entries();
                const index = currentOutlines.indexOf(heading);
                if (index < 0 || !this.SetCursor(heading, 0)) continue;
                this.ExecHeadingCommand(currentOutlines, index, heading, command, withChildren);
              }
            } finally {
              manager.EndUndo();
            }
          },
        ),
    );
    return chapters.map(
      /** Retains selection by native content identity. @param chapter - Selected heading. @returns Tree identity. */
      ({ id }) => id,
    );
  }

  /** Finds the first heading outside a selected subtree. @param outlines - Current outline order. @param index - Selected heading index. @returns Exclusive subtree boundary. */
  private GetChapterEnd(outlines: readonly SwTextNode[], index: number): number {
    const level = outlines[index]?.GetAttrOutlineLevel() ?? 0;
    let end = index + 1;
    while (end < outlines.length && (outlines[end]?.GetAttrOutlineLevel() ?? 0) > level) end++;
    return end;
  }

  /** Applies one selected chapter using the current outline positions. @param outlines - Current outline order. @param index - Selected heading index. @param heading - Selected heading. @param command - Native toolbar action. @param withChildren - Whether to include sublevels. @returns Nothing. */
  private ExecHeadingCommand(
    outlines: readonly SwTextNode[],
    index: number,
    heading: SwTextNode,
    command: SwNavigatorHeadingCommand,
    withChildren: boolean,
  ): void {
    const end = this.GetChapterEnd(outlines, index);
    const selectionEnd = withChildren ? end : index + 1;
    if (command === "chapterup" || command === "chapterdown") {
      const offset = this.GetChapterOffset(outlines, index, end, command === "chapterup");
      if (offset !== undefined)
        this.shell.MoveOutlinePara(
          index,
          selectionEnd,
          offset + (offset > 0 ? end - selectionEnd : 0),
        );
      return;
    }
    const chapters = outlines.slice(index, selectionEnd);
    if (
      command === "promote"
        ? heading.GetAttrOutlineLevel() === 1
        : chapters.some(
            /** Detects demotion past the native maximum outline level. @param node - Heading in range. @returns Whether demotion is prohibited. */
            (node) => node.GetAttrOutlineLevel() > WRITER_MAX_LIST_LEVEL,
          )
    )
      return;
    const cursor = this.shell.CaptureCursorState();
    try {
      for (const node of chapters) {
        this.SetCursor(node, 0);
        this.shell.OutlineUpDown(command === "promote" ? -1 : 1, cursor);
      }
    } finally {
      this.SetCursor(heading, 0);
    }
  }

  /** Resolves the native chapter displacement through peer, child and parent headings. @param outlines - Current ordered outline index. @param index - Selected heading index. @param end - First heading beyond the selected subtree. @param up - Whether moving backward. @returns Signed outline displacement, or absent at the boundary. */
  private GetChapterOffset(
    outlines: readonly SwTextNode[],
    index: number,
    end: number,
    up: boolean,
  ): number | undefined {
    const level = outlines[index]?.GetAttrOutlineLevel() ?? 0;
    if (up) {
      if (index === 0) return undefined;
      const extras = this.shell.GetDoc().GetNodes().GetEndOfExtras().GetIndex();
      let offset = -1;
      for (let i = index - 1; i >= 0; i--) {
        const node = outlines[i];
        if (!node || node.GetIndex() <= extras) break;
        const previous = node.GetAttrOutlineLevel();
        if (previous === level) break;
        if (previous < level) return Math.min(-1, offset + 1);
        offset--;
      }
      return offset;
    }
    if (index + 1 === outlines.length) return undefined;
    let next = end + 1;
    if (outlines[end]?.GetAttrOutlineLevel() === level)
      while (next < outlines.length && (outlines[next]?.GetAttrOutlineLevel() ?? 0) > level) next++;
    return next - end;
  }

  /** Reports the native physical page extent and current cursor page. @returns Navigator page field values. */
  public GetPageState(): { readonly count: number; readonly current: number } {
    const pages = this.layout.GetFormattedPages();
    const point = this.shell.GetCursor().GetPoint();
    const node = point.GetNode();
    const textPage =
      node instanceof SwTextNode ? this.layout.FindPageIndexAt(node, point.GetContentIndex()) : -1;
    const table = node.FindTableNode()?.GetTable();
    let row = node.GetTableBox()?.GetUpper();
    while (row?.GetUpper()) row = row.GetUpper()?.GetUpper();
    const rowIndex = table && row ? table.GetTabLines().indexOf(row) : -1;
    const tablePage =
      table && textPage < 0
        ? pages.findIndex(
            /** Resolves table-owned positions through the page's actual table fragments. @param page - Physical page. @returns Whether it contains the table. */
            (page) =>
              page.tableFrames.some(
                /** Compares table owner identity. @param frame - Table fragment. @returns Whether it is the cursor table. */
                (frame) =>
                  frame.table === table &&
                  (rowIndex < 0 || (frame.firstRow <= rowIndex && rowIndex <= frame.lastRow)),
              ),
          )
        : -1;
    return { count: Math.max(1, pages.length), current: Math.max(1, textPage + 1, tablePage + 1) };
  }

  /** Navigates to the first content of the requested physical page. @param number - One-based physical page. @returns Whether the requested page exists. */
  public GotoPage(number: number): boolean {
    if (!Number.isInteger(number) || number < 1) return false;
    const page = this.layout.GetFormattedPages()[number - 1];
    if (!page) return false;
    const text = page.textFrames[0];
    const table = page.tableFrames[0];
    const anchor = table && this.shell.GetDoc().paragraphs[table.afterParagraphIndex];
    if (
      table &&
      (!text ||
        !page.textFrames.some(
          /** Detects whether this table fragment follows text on the same page. @param frame - Formatted paragraph. @returns Whether the table follows this paragraph. */
          (frame) => frame.GetTextNodeFirst() === anchor,
        ))
    ) {
      const node = ContentMembers.GetTableStart(table.table, table.firstRow);
      if (node) return this.SetCursor(node, 0);
    }
    if (text) {
      const point = text.MapViewToModelPos(text.GetOffset());
      try {
        return (
          this.shell.SetCursor(point) || this.shell.GetCursor().GetPoint().compare(point) === 0
        );
      } finally {
        point.Dispose();
      }
    }
    return true;
  }

  /** Collects the original outline, table and bookmark indexes. @returns Current content targets. */
  /** Collects current document members using the original native owners. @returns Live content rows. */
  private GetTargets(): ContentMembers.SwNavigatorTarget[] {
    return ContentMembers.GetContentTargets(this.shell, this.GetIdentity);
  }

  private readonly GetIdentity =
    /** Keeps the native owner's tree identity across renames and document reindexing. @param owner - Original content owner. @returns Current view identity. */
    (owner: object): string => {
      const previous = this.identities.get(owner);
      if (previous) return previous;
      const next = String(this.nextIdentity++);
      this.identities.set(owner, next);
      return next;
    };

  /** Transfers an owned position into the persistent Writer cursor. @param node - Native text node. @param offset - UTF-16 content position. @param updateTracking - Whether the Navigator bookmark identity changed. @returns Whether the position belongs to the active document. */
  private SetCursor(node: SwNode, offset: number, updateTracking = false): boolean {
    if (!node.IsTextNode() || node.GetDoc() !== this.shell.GetDoc()) return false;
    const position = new SwPosition(node, offset);
    try {
      if (!this.shell.SetCursor(position) && updateTracking) this.shell.NotifySelectionChanged();
      return true;
    } finally {
      position.Dispose();
    }
  }
}
