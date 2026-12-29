/**
 * @fileoverview Implements the persistent SwView shell/frame relationship and Writer command
 * coordination without owning browser workflows or presentation projections.
 */

import { SfxStyleFamily, SfxStyleSearchBits } from "../../../../svl/inc/style-values";
import { FieldUnit } from "../../../../tools/inc/fldunit";
import { SwModule } from "../app/swmodule";
import {
  type CommandDefinition,
  type CommandDispatchResult,
  type CommandState,
  type SfxDispatcher,
  type SfxShell,
} from "../../../../sfx2/source/control/dispatch";
import type { SfxViewFrame } from "../../../../sfx2/source/view/viewfrm";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import type { SwModelHint } from "../../../inc/hints";
import type { SearchOptionsConfiguration } from "../../../../unotools/source/config/searchopt";
import type { RegexMatcherFactory } from "../../../../unotools/inc/textsearch";
import { SwViewSearch } from "./viewsrch";
import { SwViewOption } from "../../../inc/viewopt";
import { SwDocShell } from "../app/docsh";
import {
  WriterDialogController,
  type WriterCommentDeleteConfiguration,
  type WriterFieldNameConfiguration,
} from "../dialog/writer-dialog-controller";
import { SwPostItMgr } from "../docvw/PostItMgr";
import { SwEditWin } from "../docvw/edtwin";
import { SwAnnotationShell } from "../shells/annotsh";
import { createGraphicSlots } from "../shells/grfsh";
import { SwFlyCommandShell } from "../shells/basesh";
import { SwTableShell } from "../shells/tabsh";
import { SwNavigationElement } from "../ribbar/workctrl";
import { SwRedlineAcceptChild } from "../misc/redlndlg";
import { SwFieldDlgWrapper } from "../fldui/fldwrap";
import { SwInputWindow } from "../ribbar/inputwin";
import { SvxContourDlgChildWindow } from "../../../../svx/source/dialog/contdlg";
import type { SwGrfNode } from "../../core/graphic/ndgrf";
import { GetContourTarget } from "../shells/basesh-contour";
import { SwWordCountWrapper } from "../dialog/wordcountwrapper";
import { FormatPageStatus, GetNavigationPage, type SwNavigationViewport } from "./viewmdi";
import { SwViewCommandShell } from "../shells/view";
import { SwWrtShell } from "../wrtsh/wrtsh1";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwRootFrame } from "../../core/layout/newfrm";
import { SwPostItFieldType } from "../../core/fields/docufld";
import { SelectionType } from "../inc/wrtsh";
import type { SwTabCols } from "../../core/bastyp/tabcol";
import type { SvxColumnItem } from "../../../../svx/source/dialog/rulritem";
import { SID_RULER_BORDERS, SID_RULER_ROWS_VERTICAL } from "../../../../svx/inc/svxids";
import {
  createSwTableColumnItem,
  createSwTableRowItem,
  createSwParagraphULSpaceItem,
  applySwParagraphULSpaceItem,
} from "./viewtab";
import type { SvxULSpaceItem } from "../../../../editeng/inc/ulspitem";
import {
  FindPageDescByName,
  GetPageStyleDisplayName,
  GetPageStyleNames,
} from "../../core/doc/poolfmt-page";
import type { SwPageDesc } from "../../core/layout/pagedesc";
import { setPageDescriptor } from "../wrtsh/wrtsh1-page";
import { getPageRegisterStyles, PageDescToItemSet } from "../utlui/uitool";
import { SwContentTree } from "../utlui/content";
import type { NavigatorConfiguration } from "../utlui/navicfg";
import { SvxRuler } from "../../../../svx/source/dialog/svxruler";

/** Persistent Writer view joining SwDocShell, SwWrtShell, and frame dispatch. */
export class SwView {
  private static moveType = SwNavigationElement.Page;
  private navigationViewport: SwNavigationViewport | undefined;
  private readonly releaseMetricView: () => void;
  private readonly dialogController = new WriterDialogController();
  private frame: SfxViewFrame<SwView> | undefined;
  private selectionType: SelectionType | undefined;
  private readonly viewCommandShell: SwViewCommandShell;
  private readonly annotationShell: SwAnnotationShell;
  private readonly tableShell: SwTableShell;
  private readonly frameShell: SwFlyCommandShell;
  private readonly graphicShell: SwFlyCommandShell;
  private readonly viewOptions: SwViewOption;
  private readonly wrtShell: SwWrtShell;
  private readonly navigator: SwContentTree;
  private readonly inputWindow: SwInputWindow;
  private readonly redlineAcceptChild: SwRedlineAcceptChild;
  private readonly contourDialog: SvxContourDlgChildWindow<SwGrfNode>;
  private readonly wordCount: SwWordCountWrapper;
  private readonly fieldDialog: SwFieldDlgWrapper;
  private navigatorVisible = false;
  private sidebarDeck = { styles: false, open: true };
  private stylesFamily: SfxStyleFamily | undefined;
  private readonly stylesFilters = new Map<SfxStyleFamily, ReadonlySet<SfxStyleSearchBits>>();
  private stylesHierarchical = false;
  private readonly stylesExpansion = new Map<
    SfxStyleFamily,
    Map<string, { root: boolean; open: boolean }>
  >();
  private stylesFocusRequest = 0;
  private consumedStylesFocus = 0;
  private readonly search: SwViewSearch;
  private readonly postItMgr: SwPostItMgr;
  private readonly editWindow: SwEditWin;
  private readonly horizontalRuler = new SvxRuler(true);
  private readonly verticalRuler = new SvxRuler(false);
  private readonly layout: SwRootFrame;
  private readonly wrtShellSubscription: () => void;

  /** Creates one persistent view over a persistent document shell. @param docShell - Owning Writer document shell. @param module - Actual module metric preferences and open-view enumeration. @param searchOptions - User search configuration. @param createRegex - Browser regular-expression compiler. @param commentDeleteConfiguration - Shared comment deletion query preference. @param navigatorConfiguration - Writer Navigator preference provider. @param fieldNameConfiguration - Common Field Names query preference. @returns Nothing. */
  public constructor(
    private readonly docShell: SwDocShell,
    private readonly module: SwModule = SwModule.get(),
    searchOptions?: SearchOptionsConfiguration,
    createRegex?: RegexMatcherFactory,
    commentDeleteConfiguration?: WriterCommentDeleteConfiguration,
    navigatorConfiguration?: NavigatorConfiguration,
    private readonly fieldNameConfiguration?: WriterFieldNameConfiguration,
  ) {
    const pref = module.GetUsrPref(false);
    this.horizontalRuler.SetUnit(pref.GetHScrollMetric());
    this.verticalRuler.SetUnit(pref.GetVScrollMetric());
    this.releaseMetricView = module.RegisterMetricView(this);
    this.layout = new SwRootFrame(
      /** Resolves the current document after New/Open replaces the shell graph. @returns Active Writer document. */ () =>
        this.docShell.GetDoc(),
    );
    this.viewOptions = new SwViewOption(
      /** Invalidates view-option slot state. @returns Nothing. */ () => this.Invalidate("view"),
      pref.IsBaselineGridVisible(),
      pref.IsShowHiddenPara(),
      pref.IsFieldName(),
    );
    this.wrtShell = new SwWrtShell(
      docShell,
      this.dialogController,
      this.layout,
      this.viewOptions,
      this,
    );
    this.fieldDialog = new SwFieldDlgWrapper(
      this.wrtShell,
      /** Publishes the Fields child-window state. @returns Nothing. */ () =>
        this.Invalidate("view"),
    );
    this.redlineAcceptChild = new SwRedlineAcceptChild(
      this.wrtShell,
      /** Publishes the Manage Changes child-window state. @returns Nothing. */ () =>
        this.Invalidate("view"),
    );
    this.inputWindow = new SwInputWindow(this.wrtShell);
    this.contourDialog = new SvxContourDlgChildWindow(
      /** Publishes native contour child state. @returns Nothing. */ () => this.Invalidate("view"),
    );
    this.wordCount = new SwWordCountWrapper(
      this.wrtShell,
      /** Invalidates the represented modeless child state. @returns Nothing. */ () =>
        this.Invalidate("view"),
    );
    this.postItMgr = new SwPostItMgr(
      this.viewOptions,
      this.wrtShell,
      createRegex,
      /** Recomputes the native shell and annotation formatting states. @returns Nothing. */ () =>
        this.Invalidate("selection"),
      this.dialogController,
      commentDeleteConfiguration,
    );
    this.navigator = new SwContentTree(
      this.wrtShell,
      this.layout,
      module.GetNavigationConfig(navigatorConfiguration),
      this.postItMgr,
      /** Republishes the Navigator projection after a display change. @returns Nothing. */
      () => this.Invalidate("view"),
    );
    this.annotationShell = new SwAnnotationShell(this.postItMgr, this.wrtShell);
    this.search = new SwViewSearch(this.wrtShell, searchOptions, createRegex, this.postItMgr);
    this.docShell.SetView(this);
    this.editWindow = new SwEditWin(
      this,
      /** Publishes final operation state after edit-window compound actions close. @returns Nothing. */ () =>
        this.Invalidate("document", "history", "selection"),
    );
    this.viewCommandShell = new SwViewCommandShell(this);
    this.tableShell = new SwTableShell(this.wrtShell, this.dialogController);
    this.frameShell = new SwFlyCommandShell(this.wrtShell, "frame", this.dialogController);
    this.graphicShell = new SwFlyCommandShell(
      this.wrtShell,
      "graphic",
      this.dialogController,
      createGraphicSlots(this),
    );
    this.wrtShellSubscription = this.wrtShell.Subscribe(
      /** Converts typed Writer hints into dispatcher dependency invalidation. @param hint - Typed Writer hint. @returns Nothing. */ (
        hint,
      ) => {
        const dependencies = getWriterHintDependencies(hint);
        if (hint.kind === "document-replaced") this.contourDialog.Close();
        else if (this.contourDialog.IsOpen() && dependencies.includes("selection")) {
          const target = GetContourTarget(this.wrtShell);
          if (target) this.contourDialog.Update(target);
        }
        if (dependencies.includes("document"))
          for (const nested of hint.kind === "model-transaction" ? hint.hints : [hint])
            this.layout.Invalidate(
              "nodeIndex" in nested
                ? nested.nodeIndex
                : "index" in nested
                  ? nested.index
                  : undefined,
            );
        this.Invalidate(...dependencies);
      },
    );
  }

  /** Attaches this view to its active frame once during session construction. @param frame - Persistent active office frame. @returns Nothing. */
  public AttachFrame(frame: SfxViewFrame<SwView>): void {
    if (this.frame !== undefined) throw new Error("SwView is already attached to an SfxViewFrame.");
    this.frame = frame;
  }
  /** Selects the native annotation, fly or text/list/table dispatch shell. @returns Nothing. */
  public SelectShell(): void {
    if (this.frame === undefined || this.frame.GetActiveView() !== this) return;
    const selectionType = this.postItMgr.GetActiveField()
      ? SelectionType.PostIt
      : this.wrtShell.GetSelectionType() & ~SelectionType.TableCell;
    if (selectionType === this.selectionType) return;
    this.selectionType = selectionType;
    const dispatcher = this.frame.GetDispatcher(),
      annotation = this.annotationShell.GetShell(),
      table = this.tableShell.GetCommandShell(),
      graphic = this.graphicShell.GetCommandShell(),
      frame = this.frameShell.GetCommandShell(),
      list = this.wrtShell.GetListShell().GetCommandShell(),
      text = this.wrtShell.GetCommandShell();
    dispatcher.Pop(annotation);
    dispatcher.Pop(graphic);
    dispatcher.Pop(frame);
    dispatcher.Pop(table);
    dispatcher.Pop(text);
    dispatcher.Pop(list);
    if (selectionType === SelectionType.PostIt) {
      dispatcher.Push(annotation);
      return;
    }
    if (selectionType === SelectionType.Frame || selectionType === SelectionType.Graphic) {
      dispatcher.Push(selectionType === SelectionType.Frame ? frame : graphic);
      return;
    }
    if ((selectionType & SelectionType.NumberList) !== 0) dispatcher.Push(list);
    dispatcher.Push(text);
    if ((selectionType & SelectionType.Table) !== 0) dispatcher.Push(table);
  }

  /** Borrows the real module preference owner. @returns Writer module. */
  public GetModule(): SwModule {
    return this.module;
  }
  /** Source dialog field unit from the actual module. @returns User metric. */
  public GetMetric(): FieldUnit {
    return this.module.GetMetric(false);
  }
  /** Original ruler metric query. @returns Horizontal ruler unit. */
  public GetHRulerMetric(): FieldUnit {
    return this.horizontalRuler.GetUnit();
  }
  /** Original ruler metric query. @returns Vertical ruler unit. */
  public GetVRulerMetric(): FieldUnit {
    return this.verticalRuler.GetUnit();
  }
  /** Original view ruler update with browser binding invalidation. @param unit - New ruler unit. @returns Nothing. */
  public ChangeTabMetric(unit: FieldUnit): void {
    this.horizontalRuler.SetUnit(unit);
    this.Invalidate("view");
  }
  /** Original view ruler update with browser binding invalidation. @param unit - New ruler unit. @returns Nothing. */
  public ChangeVRulerMetric(unit: FieldUnit): void {
    this.verticalRuler.SetUnit(unit);
    this.Invalidate("view");
  }
  /** Returns the active document shell. @returns Persistent SwDocShell. */
  public GetDocShell(): SwDocShell {
    return this.docShell;
  }

  /** Returns the persistent Writer editing shell. @returns SwWrtShell. */
  public GetWrtShell(): SwWrtShell {
    return this.wrtShell;
  }

  /** Returns the native modeless contour child. @returns Contour child owner. */
  public GetContourDialog(): SvxContourDlgChildWindow<SwGrfNode> {
    return this.contourDialog;
  }

  /** Returns the modeless word-count child and its status-line state owner. @returns Current Writer word-count wrapper. */
  public GetWordCount(): SwWordCountWrapper {
    return this.wordCount;
  }

  /** Returns the native modeless Manage Changes child. @returns Current Writer change review child. */
  public GetRedlineAcceptChild(): SwRedlineAcceptChild {
    return this.redlineAcceptChild;
  }

  /** Returns the native modeless Fields child for this view. @returns Fields owner. */
  public GetFieldDialog(): SwFieldDlgWrapper {
    return this.fieldDialog;
  }

  /** Returns the native session-wide navigator move type. @returns Current navigation element. */
  public GetMoveType(): SwNavigationElement {
    return SwView.moveType;
  }

  /** Changes the native navigator move type. @param type - Selected navigation element. @returns Nothing. */
  public SetMoveType(type: SwNavigationElement): void {
    this.search.ClearFeedback();
    if (SwView.moveType === type) return;
    SwView.moveType = type;
    this.Invalidate("view");
  }

  /** Binds the browser implementation of native viewport navigation. @param viewport - The mounted editing view or undefined when unmounted. @returns Nothing. */
  public SetNavigationViewport(viewport?: SwNavigationViewport): void {
    this.navigationViewport = viewport;
  }

  /** Returns the viewport's current physical page span. @returns Range when mounted and measurable. */
  public GetVisiblePageNumbers(): import("./viewmdi").SwVisiblePageNumbers | undefined {
    return this.navigationViewport?.GetVisiblePageNumbers();
  }

  /** Invalidates the live page status after a change in the visible interval. @returns Nothing. */
  public UpdatePageViewport(): void {
    this.Invalidate("view");
  }

  /** Moves the model cursor to a requested page and scrolls its physical frame into view. @param page - Physical page number. @returns Whether the page was reached. */
  public MoveToPhysicalPage(page: number): boolean {
    if (!this.navigator.GotoPage(page)) return false;
    this.navigationViewport?.GoToPage(page);
    return true;
  }

  /** Moves without wrapping from the visible cursor or first visible page. @param forward - Advance direction. @returns Whether a page was reached. */
  public MoveToAdjacentPage(forward: boolean): boolean {
    if (this.dialogController.GetSnapshot()) return false;
    const { current, count } = this.navigator.GetPageState();
    const viewport = this.navigationViewport;
    const range = viewport?.GetVisiblePageNumbers();
    const visible =
      viewport?.IsCursorVisible?.() ??
      (!range || (current >= range.first && current <= range.last));
    const start = !visible && range ? range.first : current;
    const page = start + (forward ? 1 : -1);
    return page >= 1 && page <= count && this.MoveToPhysicalPage(page);
  }

  /** Retrieves the visible-page status for the original status-line slot. @returns Label and tooltip. */
  public GetPageStatus(): readonly [string, string] {
    const { current, count } = this.navigator.GetPageState();
    const span = this.navigationViewport?.GetVisiblePageNumbers() ?? {
      first: current,
      last: current,
    };
    return FormatPageStatus(
      this.wrtShell.GetDoc(),
      this.GetLayout().GetFormattedPages(),
      span,
      count,
    );
  }

  /** Opens the page-number input on the actual cursor's physical page and applies its accepted target. @returns Whether a destination was reached. */
  public async OpenGotoPage(): Promise<boolean> {
    if (this.dialogController.GetSnapshot()) return false;
    const document = this.wrtShell.GetDoc();
    const { current, count } = this.navigator.GetPageState();
    // SID_GO_TO_PAGE uses GetCurrFrame with the physical cursor position.
    // A repeated heading shares its model node with the original row.
    const occurrence = this.wrtShell.IsInRepeatedHeadline()
      ? this.navigationViewport?.GetCursorPage?.(
          this.wrtShell.GetCursor().GetPoint().GetNodeIndex(),
        )
      : undefined;
    const requested = await this.dialogController.RequestGotoPage(occurrence ?? current, count);
    return (
      requested !== undefined &&
      this.wrtShell.GetDoc() === document &&
      this.docShell.GetDocumentState().lifecycle !== "closed" &&
      this.MoveToPhysicalPage(requested)
    );
  }

  /** Dispatches the original view movement by its active element. @param forward - True for next. @returns Whether the requested destination was reached. */
  public MoveNavigation(forward: boolean): boolean {
    switch (this.GetMoveType()) {
      case SwNavigationElement.Page: {
        const viewport = this.navigationViewport;
        const span = viewport?.GetVisiblePageNumbers();
        if (!viewport || !span) return false;
        const page = GetNavigationPage(span, this.navigator.GetPageState().count, forward);
        viewport.GoToPage(page);
        return true;
      }
      case SwNavigationElement.Table:
        return this.navigator.MoveContent("table", forward);
      case SwNavigationElement.Frame:
        return this.GetWrtShell().GotoObj("frame", forward);
      case SwNavigationElement.Graphic:
        return this.GetWrtShell().GotoObj("graphic", forward);
      case SwNavigationElement.Heading:
        return this.navigator.MoveContent("outline", forward);
      case SwNavigationElement.Section:
        return this.navigator.MoveContent("section", forward);
      case SwNavigationElement.Bookmark:
        return this.navigator.MoveContent("bookmark", forward);
      case SwNavigationElement.Comment:
        return this.navigator.MoveContent("comment", forward);
      case SwNavigationElement.RepeatSearch:
        return this.search.RepeatSearch(!forward);
      case SwNavigationElement.IndexEntry:
        return this.navigator.GotoNxtPrvTOXMark(forward);
    }
  }

  /** Executes the represented native repeat-search command. @returns Whether a match was found. */
  public RepeatSearch(): boolean {
    return this.search.RepeatSearch();
  }

  /** Returns the view's persistent search dispatcher. @returns Search owner. */
  public GetSearch(): SwViewSearch {
    return this.search;
  }

  /** Returns the view-owned annotation manager. @returns Active view comment manager. */
  public GetPostItMgr(): SwPostItMgr {
    return this.postItMgr;
  }

  /** Reads the consumed paragraph-spacing StateTabWin branch. @returns Uniform slot item or mixed state. */
  public GetParagraphULSpace(): SvxULSpaceItem | undefined {
    return this.wrtShell.GetTextShell().GetUniformParagraphItem(createSwParagraphULSpaceItem);
  }

  /** Executes the consumed paragraph-spacing ExecTabWin branch through actual paragraph history. @param item - Accepted slot value. @returns Whether changed. */
  public ApplyParagraphULSpace(item: SvxULSpaceItem): boolean {
    return this.wrtShell.GetTextShell().SetParagraphItem(applySwParagraphULSpaceItem(item));
  }

  /** Returns the platform-neutral Writer edit-window owner. @returns Persistent edit window. */
  public GetEditWin(): SwEditWin {
    return this.editWindow;
  }

  /** Returns this view's persistent native horizontal ruler. @returns Horizontal ruler owner. */
  public GetHRuler(): SvxRuler {
    return this.horizontalRuler;
  }

  /** Returns this view's persistent native vertical ruler. @returns Vertical ruler owner. */
  public GetVRuler(): SvxRuler {
    return this.verticalRuler;
  }

  /** Converts document-mouse column state at the source view boundary. @param columns - Borrowed native separators. @param active - Active native column. @returns Owned ruler value. */
  public GetTableRulerColumnItem(columns: SwTabCols, active = 0): SvxColumnItem {
    return createSwTableColumnItem(
      columns,
      active,
      this.GetDocShell().GetDoc().GetPageDesc().GetValue().width,
      SID_RULER_BORDERS,
    );
  }

  /** Converts horizontal-writing table rows for the native vertical ruler. @param rows - Borrowed Writer row separators. @returns Owned ruler value. */
  public GetTableRulerRowItem(rows: SwTabCols): SvxColumnItem {
    return createSwTableRowItem(
      rows,
      this.GetDocShell().GetDoc().GetPageDesc().GetValue().height,
      SID_RULER_ROWS_VERTICAL,
    );
  }

  /** Returns the persistent core layout root for browser device measurements. @returns Layout root. */
  public GetLayout(): SwRootFrame {
    return this.layout;
  }

  /** Returns the view-owned typed child-window request controller. @returns Writer dialog controller. */
  public GetDialogController(): WriterDialogController {
    return this.dialogController;
  }

  /** Returns the SwView command shell for bottom-to-top frame registration. @returns View command shell. */
  public GetCommandShell(): SfxShell {
    return this.viewCommandShell.GetShell();
  }

  /** Returns the active office frame for browser shortcut adaptation. @returns Attached frame. */
  public GetViewFrame(): SfxViewFrame<SwView> {
    if (this.frame === undefined) throw new Error("SwView is not attached to an SfxViewFrame.");
    return this.frame;
  }

  /** Dispatches a stable Writer command through the active frame shell stack. @param commandId - Stable command identity. @param arguments_ - Typed UI-adapter arguments. @returns Explicit dispatch result. */
  public Execute(commandId: string, arguments_?: unknown): CommandDispatchResult<unknown> {
    return this.GetDispatcher().Execute(commandId, arguments_);
  }

  /** Queries enabled/checked/value state from the same resolving shell used for execution. @param commandId - Stable command identity. @returns Current command state. */
  public QueryState(commandId: string): CommandState {
    return this.GetViewFrame().GetBindings().QueryState(commandId);
  }

  /** Returns the same resolved descriptor used by every presentation surface. @param commandId - Stable command identity. @returns Resolved descriptor or undefined. */
  public QueryCommand(commandId: string): CommandDefinition<unknown, unknown, unknown> | undefined {
    return this.GetDispatcher().QueryDispatch(commandId)?.command;
  }

  /** Creates a new document through the existing document shell. @returns Nothing. */
  public NewDocument(): void {
    this.docShell.InitNew(
      createDocument({
        id: "writer-workbench",
        suiteId: "writer",
        title: "Untitled Writer Document",
      }),
    );
  }

  /** Selects the complete Writer body through the persistent SwPaM. @returns Nothing. */
  public RequestSelectAll(): void {
    this.wrtShell.SelectAll();
  }

  /** Returns horizontal-ruler command state. @returns Visibility. */
  public IsHorizontalRulerVisible(): boolean {
    return this.viewOptions.IsHorizontalRulerVisible();
  }
  /** Exposes the native baseline grid command's checked state. @returns Whether visible. */
  public IsBaselineGridVisible(): boolean {
    return this.viewOptions.IsBaselineGridVisible();
  }
  /** Returns the configured baseline-grid line color. @returns Native view color. */
  public GetBaselineGridColor(): string {
    return this.viewOptions.GetBaselineGridColor();
  }
  /** Handles the native View Baseline Grid toggle and writes the user preference. @returns Nothing. */
  public ToggleBaselineGrid(): void {
    const visible = !this.IsBaselineGridVisible();
    this.module.GetUsrPref(false).SetBaselineGridVisible(visible);
    this.viewOptions.SetBaselineGridVisible(visible);
  }
  /** Applies FN_VIEW_HIDDEN_PARA to the current view and Writer content preferences. @param visible - New visibility. @returns Nothing. */
  public SetShowHiddenPara(visible: boolean): void {
    this.module.GetUsrPref(false).SetShowHiddenPara(visible);
    this.viewOptions.SetShowHiddenPara(visible);
  }

  /** Enables Field Names after the native query or disables it immediately. @param visible - Requested field-code mode. @returns Whether the request was applied. */
  public async SetFieldName(visible: boolean): Promise<boolean> {
    const pending = this.dialogController.GetSnapshot();
    if (pending?.request.kind === "field-names") {
      if (visible) return false;
      this.dialogController.Cancel(pending.id);
    }
    const configuration = this.fieldNameConfiguration;
    if (visible && (configuration?.GetQueryShowFieldName() ?? true)) {
      const answer = await this.dialogController.RequestFieldNames();
      if (answer?.dontShowAgain) configuration?.SetQueryShowFieldName(false);
      if (!answer?.confirmed) return false;
    }
    this.module.GetUsrPref(false).SetFieldName(visible);
    this.viewOptions.SetFieldName(visible);
    return true;
  }

  /** Returns vertical-ruler command state. @returns Visibility. */
  public IsVerticalRulerVisible(): boolean {
    return this.viewOptions.IsVerticalRulerVisible();
  }

  /** Returns sidebar command state. @returns Visibility. */
  public IsSidebarVisible(): boolean {
    return this.viewOptions.IsSidebarVisible();
  }

  /** Returns the current sidebar deck independently of window visibility. @returns Selected deck state. */
  public GetSidebarDeck(): Readonly<{ styles: boolean; open: boolean }> {
    return this.sidebarDeck;
  }

  /** Stores the selected sidebar deck and whether the deck is expanded. @param state - Dock selection state. @returns Nothing. */
  public readonly SetSidebarDeck =
    /** Publishes a view-only change when the active deck changes. @param state - Selected deck. @returns Nothing. */
    (state: { styles: boolean; open: boolean }): void => {
      if (state.styles === this.sidebarDeck.styles && state.open === this.sidebarDeck.open) return;
      this.sidebarDeck = state;
      this.Invalidate("view");
    };

  /** Resolves the retained style family from the current view. @returns Family selected in the Styles deck. */
  public GetStylesFamily(): SfxStyleFamily {
    return (
      this.stylesFamily ??
      (this.wrtShell.GetSelectedFlyFrame() ? SfxStyleFamily.Frame : SfxStyleFamily.Para)
    );
  }

  /** Tracks native style-family selection independently of document formatting. @param family - Selected family. @returns Nothing. */
  public SetStylesFamily(family: SfxStyleFamily): void {
    if (family === this.stylesFamily) return;
    this.stylesFamily = family;
    this.Invalidate("view");
  }

  /** Retains each StyleList filter selection across deck activation. @param family - Native style family. @returns Selected search flags, or absence before the first filter change. */
  public GetStylesFilters(family: SfxStyleFamily): ReadonlySet<SfxStyleSearchBits> | undefined {
    return this.stylesFilters.get(family);
  }

  /** Stores the current family selection when the filters popup closes. @param family - Native style family. @param filters - Selected search flags. @returns Nothing. */
  public SetStylesFilters(family: SfxStyleFamily, filters: ReadonlySet<SfxStyleSearchBits>): void {
    this.stylesFilters.set(family, filters);
    const expansion = this.stylesExpansion.get(family);
    if (this.stylesHierarchical && expansion) {
      for (const [name, state] of expansion) if (state.root) expansion.delete(name);
    }
    this.Invalidate("view");
  }

  /** Reads the native Styles tree-mode toggle. @returns Whether to show the hierarchical list. */
  public IsStylesHierarchical(): boolean {
    return this.stylesHierarchical;
  }

  /** Switches the Styles deck between the flat list and the native derivation tree. @param enabled - Toggle value. @returns Nothing. */
  public SetStylesHierarchical(enabled: boolean): void {
    if (enabled === this.stylesHierarchical) return;
    this.stylesHierarchical = enabled;
    this.Invalidate("view");
  }

  /** Restores expansion for the current family, with root parents expanded on the first visit. @param family - Style family. @param name - Style row. @param root - Whether this row is a root. @returns Whether the row is open. */
  public IsStyleTreeRowExpanded(family: SfxStyleFamily, name: string, root: boolean): boolean {
    const state = this.stylesExpansion.get(family)?.get(name);
    return state?.root === root ? state.open : root;
  }

  /** Retains the expanded or collapsed style row across deck and family switches. @param family - Style family. @param name - Style row. @param root - Whether this row is a root. @param open - Whether the row is open. @returns Nothing. */
  public SetStyleTreeRowExpanded(
    family: SfxStyleFamily,
    name: string,
    root: boolean,
    open: boolean,
  ): void {
    const expansion =
      this.stylesExpansion.get(family) ?? new Map<string, { root: boolean; open: boolean }>();
    this.stylesExpansion.set(family, expansion);
    expansion.set(name, { root, open });
    this.Invalidate("view");
  }

  /** Opens the native Styles deck even when the sidebar is hidden or collapsed. @returns Nothing. */
  public ShowStylesSidebar(): void {
    if (this.viewOptions.IsReadonly()) return;
    this.sidebarDeck = { styles: true, open: true };
    this.stylesFocusRequest++;
    if (!this.IsSidebarVisible()) this.ToggleSidebar();
    else this.Invalidate("view");
  }

  /** Returns the latest request for the native style panel to acquire focus. @returns View-local request number. */
  public GetStylesFocusRequest(): number {
    return this.stylesFocusRequest;
  }

  /** Acquires the outstanding request once after the Styles panel has mounted. @param request - Observed view request. @returns Whether this request should focus the panel. */
  public TakeStylesFocusRequest(request: number): boolean {
    if (request !== this.stylesFocusRequest || request <= this.consumedStylesFocus) return false;
    this.consumedStylesFocus = request;
    return true;
  }

  /** Reports native DesignerDialog admission for the current view. @returns Whether Styles may open by command. */
  public CanShowStylesSidebar(): boolean {
    return !this.viewOptions.IsReadonly();
  }

  /** Borrows the current view's native Navigator content model. @returns Navigator owner. */
  public GetNavigator(): SwContentTree {
    return this.navigator;
  }

  /** Reports whether the original Navigator child window is shown. @returns View-local visibility. */
  public IsNavigatorVisible(): boolean {
    return this.navigatorVisible;
  }

  /** Toggles the original Navigator child window without changing the document or its sidebar. @returns Nothing. */
  public ToggleNavigator(): void {
    this.navigatorVisible = !this.navigatorVisible;
    this.Invalidate("view");
  }

  /** Returns status-bar command state. @returns Visibility. */
  public IsStatusBarVisible(): boolean {
    return this.viewOptions.IsStatusBarVisible();
  }

  /** Checks for native comment fields in the current document. @returns Whether there are comments. */
  public HasNotes(): boolean {
    return SwPostItFieldType.Get(this.docShell.GetDoc()).GatherFields().next().done === false;
  }

  /** Reads the current Comments view option. @returns Whether comments are shown. */
  public IsPostIts(): boolean {
    return this.viewOptions.IsPostIts();
  }

  /** Reads the current Resolved Comments view option. @returns Whether resolved comments are shown. */
  public IsResolvedPostIts(): boolean {
    return this.viewOptions.IsResolvedPostIts();
  }

  /** Applies the Comments view option through the annotation manager. @param value - Whether to show comments. @returns Nothing. */
  public SetPostIts(value: boolean): void {
    this.postItMgr.ShowNotes(value);
  }

  /** Applies the Resolved Comments view option through the annotation manager. @param value - Whether to show resolved comments. @returns Nothing. */
  public SetResolvedPostIts(value: boolean): void {
    this.postItMgr.ShowHideResolvedNotes(value);
  }

  /** Returns whether a medium operation gates lifecycle commands. @returns Pending state. */
  public IsStoragePending(): boolean {
    return this.docShell.GetMedium().lastOperation.state === "pending";
  }

  /** Toggles horizontal-ruler visibility. @returns Nothing. */
  public ToggleHorizontalRuler(): void {
    this.viewOptions.ToggleHorizontalRuler();
  }
  /** Toggles vertical-ruler visibility. @returns Nothing. */
  public ToggleVerticalRuler(): void {
    this.viewOptions.ToggleVerticalRuler();
  }
  /** Edits the current physical or named page style and applies the accepted tab output as one action. @param namedStyle - Optional selected template. @returns Whether the document changed. */
  public async OpenPageDialog(namedStyle?: SwPageDesc): Promise<boolean> {
    const document = this.docShell.GetDoc();
    const descriptor = namedStyle ?? this.wrtShell.GetCurPageDesc();
    const pageInput = PageDescToItemSet(descriptor);
    const result = await this.dialogController
      .RequestPageDialog(
        namedStyle ? WRITER_COMMAND_IDS.editStyle : WRITER_COMMAND_IDS.pageDialog,
        descriptor.GetValue(),
        pageInput,
        document.GetDocumentSettingManager().get("HTML_MODE"),
        getPageRegisterStyles(document),
        namedStyle && {
          name: GetPageStyleDisplayName(descriptor),
          followName: GetPageStyleDisplayName(descriptor.GetFollow()),
          pageStyleNames: GetPageStyleNames(document),
        },
      )
      .finally(
        /** Releases the dialog's native input snapshot on acceptance or cancellation. @returns Nothing. */
        () => pageInput.Dispose(),
      );
    try {
      if (
        !result ||
        this.docShell.GetDoc() !== document ||
        !document.ContainsPageDesc(descriptor) ||
        this.wrtShell.GetViewOptions().IsReadonly()
      )
        return false;
      const target =
        namedStyle && result.followName !== undefined
          ? FindPageDescByName(document, result.followName)
          : undefined;
      const follow =
        typeof target === "number"
          ? document.getIDocumentStylePoolAccess().GetPageDescFromPool(target)
          : target;
      if (result.followName !== undefined && follow === undefined) return false;
      if (!follow)
        return this.wrtShell.SetPageDescriptor(
          result.pageDescriptor,
          descriptor.GetName(),
          result.pageItems,
        );
      return setPageDescriptor(
        this.wrtShell,
        result.pageDescriptor,
        descriptor.GetName(),
        result.pageItems,
        follow,
      );
    } finally {
      result?.pageItems?.Dispose();
    }
  }

  /** Toggles sidebar visibility. @returns Nothing. */
  public ToggleSidebar(): void {
    if (!this.IsSidebarVisible())
      this.SetSidebarDeck({ styles: this.sidebarDeck.styles, open: true });
    this.viewOptions.ToggleSidebar();
  }

  /** Toggles status-bar visibility. @returns Nothing. */
  public ToggleStatusBar(): void {
    this.viewOptions.ToggleStatusBar();
  }

  /** Returns the view-owned formula toolbar. @returns Original input owner. */
  public GetInputWindow(): SwInputWindow {
    return this.inputWindow;
  }

  /** Releases view, dispatcher, and document-shell subscriptions at explicit session close. @returns Nothing. */
  public Close(): void {
    const dialog = this.dialogController.GetSnapshot();
    if (
      dialog?.request.kind === "delete-comments" ||
      dialog?.request.kind === "character" ||
      dialog?.request.kind === "go-to-page" ||
      dialog?.request.kind === "page-style" ||
      dialog?.request.kind === "edit-field"
    )
      this.dialogController.Cancel(dialog.id);
    this.inputWindow.Close(false);
    this.contourDialog.Close();
    this.fieldDialog.Dispose();
    this.releaseMetricView();
    this.editWindow.MouseButtonUp(true);
    this.horizontalRuler.CancelDrag();
    this.verticalRuler.CancelDrag();
    this.wrtShellSubscription();
    this.frame?.CloseView();
    this.frame = undefined;
    this.postItMgr.Dispose();
    this.wrtShell.Close();
    this.layout.DestroyImpl();
    this.docShell.SetView(undefined);
    this.docShell.Close();
  }

  /** Returns the attached active frame dispatcher or throws for invalid construction order. @returns SfxDispatcher. */
  private GetDispatcher(): SfxDispatcher {
    if (this.frame === undefined) throw new Error("SwView is not attached to an SfxViewFrame.");
    return this.frame.GetDispatcher();
  }

  /** Invalidates command state through the frame dispatcher. @param dependencies - Changed state labels. @returns Nothing. */
  private Invalidate(...dependencies: readonly string[]): void {
    if (this.frame === undefined) return;
    this.SelectShell();
    this.GetDispatcher().Invalidate(...dependencies);
  }
}

/** Maps typed Writer notifications to the command-state dependency vocabulary. @param hint - Typed Writer hint. @returns Changed dependency labels. */
function getWriterHintDependencies(hint: SwModelHint): readonly string[] {
  const hints = hint.kind === "model-transaction" ? hint.hints : [hint];
  const dependencies = new Set<string>();
  for (const nested of hints) {
    if (nested.kind === "cursor-selection-changed") dependencies.add("selection");
    else if (
      nested.kind === "document-modified" ||
      nested.kind === "document-state-changed" ||
      nested.kind === "medium-operation-changed" ||
      nested.kind === "document-disposed"
    )
      dependencies.add("lifecycle");
    else if (nested.kind === "document-replaced") {
      dependencies.add("document");
      dependencies.add("history");
      dependencies.add("selection");
    } else if (nested.kind === "redline-show-changed") {
      dependencies.add("document");
      dependencies.add("view");
      dependencies.add("selection");
    } else {
      dependencies.add("document");
      dependencies.add("history");
    }
  }
  return [...dependencies];
}
