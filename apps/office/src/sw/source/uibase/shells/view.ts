/** @fileoverview Owns the supported Writer view-shell execute/state handlers. */

import { createGraphicSizeCheckSlot } from "./basesh-graphic-size";
import { createInsertGraphicSlot } from "../uiview/view2";
import { createCaptionSlot } from "../uiview/viewdlg2";
import { createContourSlots } from "./basesh-contour";
import { createWriterTableConversionSlots } from "./basesh-convert";
import { createWriterFieldUpdateSlots, createWriterTableCellBackgroundSlot } from "./basesh";
import {
  createWriterRedlineRecordingSlot,
  createWriterRedlineReviewSlots,
  GetChangeTrackingId,
} from "./view-redline";
import { GetCurrRedline, MoveRedline } from "../wrtsh/move-redline";
import { EditRedlineComment } from "./textfld-redline";
import type { SfxInterface } from "../../../../sfx2/source/control/objface";
import { createSfxShell, type SfxShell } from "../../../../sfx2/source/control/shell";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import {
  createWriterInterface,
  getWriterCommandArguments,
  getWriterSlotId,
  type WriterSlotHandler,
  type WriterViewCommandTarget,
} from "../../../sdi/swriter";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { SfxStringListItem } from "../../../../svl/source/items/slstitm";
import { SfxUInt16Item, SfxUInt32Item } from "../../../../svl/source/items/intitem";
import { SvxSearchItem } from "../../../../svl/source/items/srchitem";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SID_SEARCH_QUIET } from "../../../../sfx2/inc/sfxsids";
import {
  ProjectWriterSearchItem,
  TransformWriterSearchParameters,
} from "../uiview/search-dispatch";
import type { WriterExecuteSearchArguments, WriterSearchSlotItem } from "../uiview/viewsrch";
import { SvxULSpaceItem } from "../../../../editeng/inc/ulspitem";
import { IsNavigationElement } from "../ribbar/workctrl";
import { SID_ATTR_PARA_ULSPACE } from "../../../../editeng/inc/editids";

/** Dedicated view command shell owning Writer view and chrome registration. */
export class SwViewCommandShell {
  private readonly shell: SfxShell;
  /** Creates the view-shell slot owner. @param target - Active Writer view. @returns Nothing. */
  public constructor(target: WriterViewCommandTarget) {
    this.shell = createSfxShell(target, createWriterViewCommandRegistry(target));
  }
  /** Returns the dispatcher-facing shell. @returns Registered Sfx shell. */
  public GetShell(): SfxShell {
    return this.shell;
  }
}

/** Creates SwView-owned document, selection, and view-option commands. @param target - Persistent Writer view. @returns Validated immutable descriptors. */
export function createWriterViewCommandRegistry(
  target: WriterViewCommandTarget,
): SfxInterface<WriterViewCommandTarget> {
  const lifecycleEnabled =
    /** Reads lifecycle command availability. @returns True outside a pending medium operation. */ (): boolean =>
      !target.IsStoragePending();
  return createWriterInterface([
    ...createContourSlots(),
    ...createWriterFieldUpdateSlots(target.GetWrtShell()),
    createWriterTableCellBackgroundSlot(target.GetWrtShell()),
    ...createWriterTableConversionSlots(),
    createCaptionSlot(target),
    createInsertGraphicSlot(target),
    createGraphicSizeCheckSlot(target),
    {
      id: WRITER_COMMAND_IDS.tableNumberRecognition,
      capabilityId: "CAP-0137",
      /** Updates the original module preference from an explicit Boolean item or toggles it. @param context - Active view. @param items - Native command items. @returns Nothing. */
      execute(context, items): void {
        const config = context.GetWrtShell().GetDoc().GetTableConfig();
        const slot = getWriterSlotId(WRITER_COMMAND_IDS.tableNumberRecognition);
        const item = items.find(
          /** Reads the native Boolean slot argument. @param candidate - Pool item. @returns Whether it sets recognition. */ (
            candidate,
          ) => candidate instanceof SfxBoolItem && candidate.Which() === slot,
        );
        config.SetInsTableFormatNum(
          item instanceof SfxBoolItem ? item.GetValue() : !config.IsInsTableFormatNum(),
        );
      },
      /** Reports the mode-specific application setting. @param context - Active view. @returns Whether recognition is active. */
      isChecked: (context) => context.GetWrtShell().GetDoc().GetTableConfig().IsInsTableFormatNum(),
      /** Preserves the original command's readonly admission. @param context - Active view. @returns Whether available. */
      isEnabled: (context) => !context.GetWrtShell().GetViewOptions().IsReadonly(),
    },
    {
      id: WRITER_COMMAND_IDS.searchOn,
      capabilityId: "CAP-0111",
      /** Requests selection initialization for the modeless dialog. @param context - Active view. @returns Nothing. */
      execute: (context): void => context.GetSearch().SearchOn(),
    },
    {
      id: WRITER_COMMAND_IDS.searchOptions,
      capabilityId: "CAP-0111",
      /** Supplies the native unsigned search option mask. @param context - Active view. @returns SID_SEARCH_OPTIONS state. */
      getStateValue: (context) =>
        new SfxUInt16Item(
          getWriterSlotId(WRITER_COMMAND_IDS.searchOptions),
          context.GetSearch().GetSearchOptions(),
        ),
    },
    {
      id: WRITER_COMMAND_IDS.searchProperties,
      capabilityId: "CAP-0111",
      /** Saves the dialog's properties. @param context - Active view. @param args - SID_SEARCH_ITEM request. @returns Nothing. */
      execute(context, args): void {
        const item = getWriterCommandArguments<WriterSearchSlotItem>(args);
        if (item !== undefined) context.GetSearch().SetSearchProperties(item);
      },
      /** Supplies the search state for the dialog. @param context - Active view. @returns Current properties. */
      getStateValue: (context) => context.GetSearch().StateSearch(),
    },
    {
      id: WRITER_COMMAND_IDS.searchOff,
      capabilityId: "CAP-0111",
      /** Saves the dialog's final search item. @param context - Active view. @param args - Request items. @returns Nothing. */
      execute(context, args): void {
        const request =
          getWriterCommandArguments<Pick<WriterExecuteSearchArguments, "SearchItem">>(args);
        if (request?.SearchItem !== undefined)
          context.GetSearch().SetSearchProperties(request.SearchItem, true);
      },
    },
    {
      id: WRITER_COMMAND_IDS.searchSet,
      capabilityId: "CAP-0111",
      /** Retrieves the saved search attribute set. @param context - Active view. @returns Native set item. */
      execute: (context) => context.GetSearch().TakeSearchAttributeSet(false),
    },
    {
      id: WRITER_COMMAND_IDS.replaceSet,
      capabilityId: "CAP-0111",
      /** Mirrors SwOnProtectedCursor for the supported text selection, with the native object-selection exception. @param context - Active Writer view. @returns Whether the slot admits the cursor. */
      isEnabled(context) {
        const shell = context.GetWrtShell();
        return Boolean(shell.GetSelectedFlyFrame()) || !shell.HasReadonlySel();
      },
      /** Retrieves the saved replacement attribute set. @param context - Active view. @returns Native set item. */
      execute: (context) => context.GetSearch().TakeSearchAttributeSet(true),
    },
    {
      id: WRITER_COMMAND_IDS.executeSearch,
      capabilityId: "CAP-0111",
      /** Dispatches the native SearchItem request. @param context - Active view. @param args - Request items. @returns Whether the search matched. */
      execute(context, args): boolean {
        const search = context.GetSearch();
        const defaults = search.GetSearchItem();
        const pooled = args.find(
          /** Resolves the native SID_SEARCH_ITEM argument. @param argument - Candidate. @returns Whether it is the native search item. */
          (argument): argument is SvxSearchItem =>
            argument instanceof SvxSearchItem &&
            argument.Which() === getWriterSlotId(WRITER_COMMAND_IDS.searchProperties),
        );
        const quiet = args.find(
          /** Resolves the optional native Quiet argument. @param argument - Candidate. @returns Whether it is the Quiet item. */
          (argument): argument is SfxBoolItem =>
            argument instanceof SfxBoolItem && argument.Which() === SID_SEARCH_QUIET,
        );
        const request = pooled
          ? {
              SearchItem: ProjectWriterSearchItem(pooled, defaults),
              Quiet: quiet?.GetValue(),
              UseAttrItemList: true,
            }
          : TransformWriterSearchParameters(
              getWriterCommandArguments(args),
              defaults,
              search.configuration,
            );
        if (request?.SearchItem === undefined) return false;
        const { SearchItem: item, Quiet, UseAttrItemList } = request;
        const active =
          UseAttrItemList === false
            ? { ...item, searchAttributes: undefined, replaceAttributes: undefined }
            : item;
        return (
          (Quiet
            ? search.ExecSearch(active, active.command, active.backward, true)
            : search.ExecSearch(active, active.command, active.backward)
          ).matches > 0
        );
      },
    },
    {
      capabilityId: "CAP-0111",
      id: WRITER_COMMAND_IDS.repeatSearch,
      execute:
        /** Repeats the dispatched Writer search item. @returns Whether a match was found. */ () =>
          target.RepeatSearch(),
    },
    {
      capabilityId: "CAP-0125",
      id: WRITER_COMMAND_IDS.paragraphSpacing,
      /** Executes SwView's actual native paragraph spacing branch. @param context - Active view. @param args - Typed request items. @returns Whether changed. */
      execute: (context, args): boolean => {
        const item = args.find(
          /** Resolves the native spacing argument. @param item - Actual request item. @returns Whether this slot. */
          (item) => item.Which() === SID_ATTR_PARA_ULSPACE,
        );
        return item instanceof SvxULSpaceItem && context.ApplyParagraphULSpace(item);
      },
      /** Returns uniform native spacing state. @returns Slot item or mixed state. */
      getStateValue: () => target.GetParagraphULSpace(),
      /** Reports aggregate invalidation. @returns Whether selected values differ. */
      isMixed: () => target.GetParagraphULSpace() === undefined,
    },
    {
      capabilityId: "CAP-0114",
      /** Creates a new document in the persistent shell. @returns Nothing. */
      execute: (): void => target.NewDocument(),
      id: WRITER_COMMAND_IDS.newDocument,
      isEnabled: lifecycleEnabled,
    },
    {
      capabilityId: "CAP-0103",
      /** Requests browser Select All projection. @returns Nothing. */
      execute: (): void => target.RequestSelectAll(),
      id: WRITER_COMMAND_IDS.selectAll,
    },
    {
      id: WRITER_COMMAND_IDS.navElement,
      capabilityId: "CAP-0104",
      /** Accepts the native unsigned Navigator element slot item. @param context - Active view. @param args - Native request items. @returns Nothing. */
      execute(context, args): void {
        const slot = getWriterSlotId(WRITER_COMMAND_IDS.navElement);
        const item = args.find(
          /** Identifies the original navigation item. @param candidate - Request item. @returns Whether it represents the slot. */
          (candidate): candidate is SfxUInt32Item =>
            candidate instanceof SfxUInt32Item && candidate.Which() === slot,
        );
        const type = item?.GetValue();
        if (type !== undefined && IsNavigationElement(type)) context.SetMoveType(type);
      },
      /** Supplies the selected native navigation element. @param context - Active view. @returns Source slot state. */
      getStateValue: (context) =>
        new SfxUInt32Item(getWriterSlotId(WRITER_COMMAND_IDS.navElement), context.GetMoveType()),
    },
    {
      id: WRITER_COMMAND_IDS.scrollToPrevious,
      capabilityId: "CAP-0104",
      /** Moves to the previous element from the active view. @param context - Active view. @returns Whether reached. */
      execute: (context) => context.MoveNavigation(false),
    },
    {
      id: WRITER_COMMAND_IDS.scrollToNext,
      capabilityId: "CAP-0104",
      /** Moves to the next element from the active view. @param context - Active view. @returns Whether reached. */
      execute: (context) => context.MoveNavigation(true),
    },
    {
      capabilityId: "CAP-0104",
      /** Toggles the native Navigator child window. @returns Nothing. */
      execute: (): void => target.ToggleNavigator(),
      id: WRITER_COMMAND_IDS.toggleNavigator,
      /** Reads Navigator child-window state. @returns Checked state. */
      isChecked: (): boolean => target.IsNavigatorVisible(),
    },
    {
      capabilityId: "CAP-0104",
      /** Toggles the native baseline-grid view setting. @returns Nothing. */
      execute: (): void => target.ToggleBaselineGrid(),
      id: WRITER_COMMAND_IDS.toggleBaselineGrid,
      /** Reads the current native baseline-grid visibility. @returns Checked state. */
      isChecked: (): boolean => target.IsBaselineGridVisible(),
    },
    {
      capabilityId: "CAP-0104",
      /** Toggles status-bar visibility. @returns Nothing. */
      execute: (): void => target.ToggleStatusBar(),
      id: WRITER_COMMAND_IDS.toggleStatusBar,
      /** Reads status-bar visibility. @returns Checked state. */
      isChecked: (): boolean => target.IsStatusBarVisible(),
    },
    {
      capabilityId: "CAP-0104",
      /** Toggles horizontal-ruler visibility. @returns Nothing. */
      execute: (): void => target.ToggleHorizontalRuler(),
      id: WRITER_COMMAND_IDS.toggleHorizontalRuler,
      /** Reads horizontal-ruler visibility. @returns Checked state. */
      isChecked: (): boolean => target.IsHorizontalRulerVisible(),
    },
    {
      capabilityId: "CAP-0104",
      /** Toggles vertical-ruler visibility. @returns Nothing. */
      execute: (): void => target.ToggleVerticalRuler(),
      id: WRITER_COMMAND_IDS.toggleVerticalRuler,
      /** Reads vertical-ruler visibility. @returns Checked state. */
      isChecked: (): boolean => target.IsVerticalRulerVisible(),
    },
    {
      id: WRITER_COMMAND_IDS.gotoPage,
      capabilityId: "CAP-0104",
      /** Opens the native physical page input. @param context - Current view. @returns Whether the page was reached. */
      execute: (context) => context.OpenGotoPage(),
    },
    {
      id: WRITER_COMMAND_IDS.wordCountDialog,
      capabilityId: "CAP-0104",
      /** Toggles the original modeless child window. @param context - Current Writer view. @returns Nothing. */
      execute: (context) => context.GetWordCount().Toggle(),
    },
    {
      id: WRITER_COMMAND_IDS.stateWordCount,
      capabilityId: "CAP-0104",
      /** Opens the same modeless child from the status line. @param context - Current Writer view. @returns Nothing. */
      execute: (context) => context.GetWordCount().Toggle(),
      /** Projects the original plain string status item. @param context - Current Writer view. @returns Native statistic text. */
      getStateValue: (context) =>
        new SfxStringItem(
          getWriterSlotId(WRITER_COMMAND_IDS.stateWordCount),
          context.GetWordCount().GetStatus(),
        ),
    },
    {
      id: WRITER_COMMAND_IDS.statePageNumber,
      capabilityId: "CAP-0104",
      /** Executes the Go to Page slot from the native status control. @param context - Current view. @returns Whether the page was reached. */
      execute: (context) => context.OpenGotoPage(),
      /** Publishes the native status text and its tooltip as an Sfx string list. @param context - Current view. @returns Live page status item. */
      getStateValue: (context) =>
        new SfxStringListItem(
          getWriterSlotId(WRITER_COMMAND_IDS.statePageNumber),
          context.GetPageStatus(),
        ),
    },
    {
      id: WRITER_COMMAND_IDS.goToPrevPage,
      capabilityId: "CAP-0104",
      /** Moves to the preceding physical page. @param context - Current view. @returns Whether it was reached. */
      execute: (context) => context.MoveToAdjacentPage(false),
    },
    {
      id: WRITER_COMMAND_IDS.goToNextPage,
      capabilityId: "CAP-0104",
      /** Moves to the following physical page. @param context - Current view. @returns Whether it was reached. */
      execute: (context) => context.MoveToAdjacentPage(true),
    },
    {
      capabilityId: "CAP-0136",
      /** Opens the Page Style dialog. @returns Whether accepted geometry changed the document. */
      execute: (): Promise<boolean> => target.OpenPageDialog(),
      id: WRITER_COMMAND_IDS.pageDialog,
    },
    {
      capabilityId: "CAP-0104",
      /** Toggles sidebar visibility. @returns Nothing. */
      execute: (): void => target.ToggleSidebar(),
      id: WRITER_COMMAND_IDS.toggleSidebar,
      /** Reads sidebar visibility. @returns Checked state. */
      isChecked: (): boolean => target.IsSidebarVisible(),
    },
    {
      id: WRITER_COMMAND_IDS.manageStyles,
      capabilityId: "CAP-0112",
      /** Shows the original Styles deck without toggling it off. @returns Nothing. */
      execute: (): void => target.ShowStylesSidebar(),
      /** Reflects the original command's read-only admission. @returns Whether enabled. */
      isEnabled: (): boolean => target.CanShowStylesSidebar(),
    },
    {
      id: WRITER_COMMAND_IDS.fieldNames,
      capabilityId: "CAP-0104",
      /** Applies FN_VIEW_FIELDNAME or its explicit native boolean. @param context - Active view. @param args - Native request items. @returns Whether the mode was applied. */
      execute(context, args) {
        const slot = getWriterSlotId(WRITER_COMMAND_IDS.fieldNames);
        const state = args.find(
          /** Finds the slot's native optional boolean. @param item - Request item. @returns Whether it belongs to the slot. */
          (item): item is SfxBoolItem => item instanceof SfxBoolItem && item.Which() === slot,
        );
        const value = getWriterCommandArguments<{ Fieldnames?: boolean }>(args)?.Fieldnames;
        return context.SetFieldName(
          state?.GetValue() ??
            (typeof value === "boolean"
              ? value
              : !context.GetWrtShell().GetViewOptions().IsFieldName()),
        );
      },
      /** Reads Field Names mode for the native View menu check. @param context - Active view. @returns Checked state. */
      isChecked: (context) => context.GetWrtShell().GetViewOptions().IsFieldName(),
      /** Publishes the boolean state to Sfx clients. @param context - Active view. @returns Native slot item. */
      getStateValue: (context) =>
        new SfxBoolItem(
          getWriterSlotId(WRITER_COMMAND_IDS.fieldNames),
          context.GetWrtShell().GetViewOptions().IsFieldName(),
        ),
    },
    {
      id: WRITER_COMMAND_IDS.showHiddenParagraphs,
      capabilityId: "CAP-0104",
      /** Applies FN_VIEW_HIDDEN_PARA as a toggle or explicit visibility. @param context - Active view. @param args - Native request items. @returns Nothing. */
      execute(context, args): void {
        const slot = getWriterSlotId(WRITER_COMMAND_IDS.showHiddenParagraphs);
        const state = args.find(
          /** Finds the visibility argument for this slot. @param item - Request item. @returns Whether it is the native state. */
          (item): item is SfxBoolItem => item instanceof SfxBoolItem && item.Which() === slot,
        );
        const options = context.GetWrtShell().GetViewOptions();
        context.SetShowHiddenPara(state?.GetValue() ?? !options.IsShowHiddenPara());
      },
      /** Reflects the view option in the menu. @param context - Active view. @returns Checked state. */
      isChecked: (context) => context.GetWrtShell().GetViewOptions().IsShowHiddenPara(),
      /** Supplies the native visibility item to the dispatcher. @param context - Active view. @returns Slot state item. */
      getStateValue: (context) =>
        new SfxBoolItem(
          getWriterSlotId(WRITER_COMMAND_IDS.showHiddenParagraphs),
          context.GetWrtShell().GetViewOptions().IsShowHiddenPara(),
        ),
    },
    {
      id: WRITER_COMMAND_IDS.showTrackedChanges,
      capabilityId: "CAP-0104",
      /** Applies the native FN_REDLINE_SHOW argument, with the generated toggle as the default. @param context - Active view. @param args - Original slot items. @returns Nothing. */
      execute(context, args): void {
        const slot = getWriterSlotId(WRITER_COMMAND_IDS.showTrackedChanges);
        const state = args.find(
          /** Finds the explicit native visibility item. @param item - Request item. @returns Whether it belongs to the slot. */
          (item): item is SfxBoolItem => item instanceof SfxBoolItem && item.Which() === slot,
        );
        const layout = context.GetLayout();
        layout.SetHideRedlines(state ? !state.GetValue() : !layout.IsHideRedlines());
      },
      /** Reads whether tracked changes are shown in the native layout. @param context - Active view. @returns Checked state. */
      isChecked: (context) => !context.GetLayout().IsHideRedlines(),
      /** Supplies the native visibility item for direct binding consumers. @param context - Active view. @returns Slot state item. */
      getStateValue: (context) =>
        new SfxBoolItem(
          getWriterSlotId(WRITER_COMMAND_IDS.showTrackedChanges),
          !context.GetLayout().IsHideRedlines(),
        ),
    },
    {
      id: WRITER_COMMAND_IDS.acceptTrackedChanges,
      capabilityId: "CAP-0104",
      /** Toggles the original modeless child. @param context - Writer view. @returns Whether toggled. */
      execute: (context) => context.GetRedlineAcceptChild().Toggle(),
      /** Reflects the child-window state. @param context - Writer view. @returns Whether open. */
      isChecked: (context) => context.GetRedlineAcceptChild().IsOpen(),
      /** Returns the original SfxBoolItem state. @param context - Writer view. @returns Checked-state item. */
      getStateValue: (context) =>
        new SfxBoolItem(
          getWriterSlotId(WRITER_COMMAND_IDS.acceptTrackedChanges),
          context.GetRedlineAcceptChild().IsOpen(),
        ),
    },
    createWriterRedlineRecordingSlot(),
    ...createWriterRedlineReviewSlots(),
    ...([false, true] as const).map<WriterSlotHandler<WriterViewCommandTarget>>(
      /** Creates both native tracked-change travel slots. @param forward - Navigation direction. @returns Slot handler. */
      (forward) => ({
        id: forward
          ? WRITER_COMMAND_IDS.nextTrackedChange
          : WRITER_COMMAND_IDS.previousTrackedChange,
        capabilityId: "CAP-0104",
        /** Selects tracked text via the native current cursor. @param context - Current Writer view. @param args - Possible direct ID slot item. @returns Whether travel succeeded. */
        execute(context, args) {
          const id = forward
            ? GetChangeTrackingId(WRITER_COMMAND_IDS.nextTrackedChange, args)
            : undefined;
          return MoveRedline(context.GetWrtShell(), forward, id) !== undefined;
        },
        /** Native navigation availability depends on the range table rather than current cursor direction. @param context - Current Writer view. @returns Whether the document has a change. */
        isEnabled: (context) =>
          context.GetWrtShell().GetDoc().GetIDocumentRedlineAccess().GetRedlineTable().entries()
            .length > 0,
      }),
    ),
    {
      id: WRITER_COMMAND_IDS.commentChangeTracking,
      capabilityId: "CAP-0104",
      /** Opens the original dialog for the current native change. @param context - Current Writer view. @param args - Possible direct ID request. @returns Whether accepted. */
      execute: (context, args) =>
        EditRedlineComment(
          context.GetWrtShell(),
          context.GetDialogController(),
          GetChangeTrackingId(WRITER_COMMAND_IDS.commentChangeTracking, args),
        ),
      /** Checks the same source cursor lookup as the native comment slot. @param context - Current Writer view. @returns Whether a change is selected. */
      isEnabled: (context) => GetCurrRedline(context.GetWrtShell()) !== undefined,
    },
    ...([false, true] as const).map<WriterSlotHandler<WriterViewCommandTarget>>(
      /** Binds the two native comment visibility options. @param resolved - Whether this slot filters resolved comments. @returns Slot handler. */
      (resolved) => {
        const id = resolved
          ? WRITER_COMMAND_IDS.showResolvedAnnotations
          : WRITER_COMMAND_IDS.showAnnotations;
        return {
          id,
          capabilityId: "CAP-0104",
          /** Executes the original toggle or explicit slot request. @param _context - Active view. @param args - Request items. @returns Nothing. */
          execute: (_context, args) => {
            const requested = args.find(
              /** Finds the native bool for the requested slot. @param item - Request item. @returns Whether it belongs to this slot. */
              (item): item is SfxBoolItem =>
                item instanceof SfxBoolItem && item.Which() === getWriterSlotId(id),
            );
            const value = requested?.GetValue();
            if (resolved) target.SetResolvedPostIts(!(value ?? target.IsResolvedPostIts()));
            else target.SetPostIts(value ?? !target.IsPostIts());
          },
          /** Both commands are available when the document has comments. @returns Whether enabled. */
          isEnabled: () => target.HasNotes(),
          /** Reports the source view option value. @returns Whether checked. */
          isChecked: () => (resolved ? target.IsResolvedPostIts() : target.IsPostIts()),
        };
      },
    ),
  ]);
}
