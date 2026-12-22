/** @fileoverview Consumed SwBaseShell::ExecTextCtrl/GetTextCtrlState character boundary from basesh.cxx; native layout/readonly/auto-update services remain unrepresented. */
import { SvxScriptSetItem } from "../../../../editeng/source/items/textitem.scriptset";
import { SvxFontItem } from "../../../../editeng/inc/fontitem";
import { SvxFontHeightItem } from "../../../../editeng/inc/fhgtitem";
import type { SID_ATTR_CHAR_FONT, SID_ATTR_CHAR_FONTHEIGHT } from "../../../../editeng/inc/editids";
import type { SfxItemSet } from "../../../../svl/inc/itemset";
import type { SwPaM } from "../../core/crsr/pam";
import type { SwTextShell, SwTextShellTarget } from "./textsh1";
import { createSfxShell, type SfxShell } from "../../../../sfx2/source/control/shell";
import {
  createWriterInterface,
  getWriterCommandArguments,
  type WriterSlotHandler,
} from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import type { SwWrtShell } from "../wrtsh/wrtsh1";
import { isInProtectedTable } from "../../core/crsr/trvltbl";
import {
  createFrameAlignmentSlots,
  createFramePropertiesSlot,
  createFrameWrapSlot,
  createUnfloatFrameSlot,
} from "./frmsh";
import type { WriterDialogController } from "../dialog/writer-dialog-controller";
import type { SwFlyFrameFormat } from "../../core/layout/atrfrm";
import { WrapTextMode } from "../../../../offapi/com/sun/star/text/WrapTextMode";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import { SvxOpaqueItem } from "../../../../editeng/inc/opaqitem";
import { SfxItemSet as ItemSet } from "../../../../svl/source/items/itemset";
import { RES_OPAQUE, RES_SURROUND } from "../../../inc/hintids";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SvxBrushItem } from "../../../../editeng/source/items/frmitems.brush";
import { SvxColorItem } from "../../../../editeng/inc/colritem";
import { Color, COL_TRANSPARENT } from "../../../../tools/inc/color";
import { SID_TABLE_CELL_BACKGROUND_COLOR } from "../../../../svx/inc/svxids";
import { GetSwBoxBackground } from "../../core/docnode/ndtbl1";
import { RES_BACKGROUND } from "../../../inc/hintids";
import { FN_PARAM_3, FN_PARAM_7 } from "../../../inc/cmdid";

/** UI shell delegates complete native items to original core owners. */
export class SwBaseShell {
  /** Binds the actual editing shell. @param target - Native owner. @returns Nothing. */
  public constructor(protected readonly target: SwTextShellTarget) {}
  /** Reads current native attribute state into the caller-owned set. @param state - Requested items. @returns Nothing. */
  public GetTextCtrlState(state: SfxItemSet): void {
    this.target.GetCurAttr(state);
  }
  /** Resolves GetTextFontCtrlState for the active scripts across all selected runs and cells. @param slot - Native font name or height slot. @returns Uniform family or height in points, or undefined for an indeterminate field. */
  public GetTextFontCtrlState(
    slot: typeof SID_ATTR_CHAR_FONT | typeof SID_ATTR_CHAR_FONTHEIGHT,
  ): string | number | undefined {
    const state = new SvxScriptSetItem(slot, this.target.GetDoc().GetAttrPool());
    try {
      if (!this.target.GetCurAttr(state.GetItemSet())) return undefined;
      const item = state.GetItemOfScript(this.target.GetScriptType());
      if (item instanceof SvxFontItem) return item.GetFamilyName();
      if (item instanceof SvxFontHeightItem) return item.GetHeight() / 20;
      return undefined;
    } finally {
      state.Dispose();
    }
  }
  /** Executes complete native character arguments through the editing shell. @param items - Request set. @param range - Optional retained native selection. @returns Whether selected content changed. */
  public ExecTextCtrl(items: SfxItemSet, range?: SwPaM): boolean {
    return this.target.SetAttrSet(items, undefined, range);
  }
}

/** Binds the original shared BaseShell Undo and Redo route. @param target - Actual Writer history owner. @returns The two original history slots. */
export function createWriterHistorySlots(
  target: Pick<SwTextShell, "Undo" | "Redo" | "CanUndo" | "CanRedo" | "GetHistoryComment">,
): readonly WriterSlotHandler<unknown>[] {
  return [
    {
      capabilityId: "CAP-0102",
      /** Restores the previous history state. @returns Whether navigation occurred. */
      execute: (): boolean => target.Undo(),
      id: WRITER_COMMAND_IDS.undo,
      /** Reads the action label. @returns History comment. */
      getStateValue: () => target.GetHistoryComment(false),
      /** Reads Undo availability. @returns Whether Undo is enabled. */
      isEnabled: (): boolean => target.CanUndo(),
    },
    {
      capabilityId: "CAP-0102",
      /** Restores the following history state. @returns Whether navigation occurred. */
      execute: (): boolean => target.Redo(),
      id: WRITER_COMMAND_IDS.redo,
      /** Reads the action label. @returns History comment. */
      getStateValue: () => target.GetHistoryComment(true),
      /** Reads Redo availability. @returns Whether Redo is enabled. */
      isEnabled: (): boolean => target.CanRedo(),
    },
  ];
}

/** Binds the BaseShell page and document-field update commands for all Writer selection shells. @param shell - Active Writer editing shell. @returns Native slot handlers. */
export function createWriterFieldUpdateSlots(
  shell: SwWrtShell,
): readonly WriterSlotHandler<unknown>[] {
  return [
    {
      id: WRITER_COMMAND_IDS.repaginate,
      capabilityId: "CAP-0104",
      /** Formats the active layout and publishes updated frames. @returns Nothing. */
      execute: () => {
        shell.CalcLayout();
        shell.NotifySelectionChanged();
      },
      /** Reads the native writable-document requirement. @returns Whether enabled. */
      isEnabled: () => !shell.GetViewOptions().IsReadonly(),
    },
    {
      id: WRITER_COMMAND_IDS.updateFields,
      capabilityId: "CAP-0111",
      /** Refreshes statistics and ordinary fields, unlocking transient values only on explicit request. @param _context - Original dispatch context. @param args - Native or UNO field refresh arguments. @returns False for the separate field-content request profile. */
      execute: (_context, args) => {
        const native = args.find(
          /** Reads the original unlock request item. @param item - Sfx request item. @returns Whether typed and addressed to this parameter. */
          (item): item is SfxBoolItem => item instanceof SfxBoolItem && item.Which() === FN_PARAM_7,
        );
        const values = getWriterCommandArguments<{ Fields?: unknown; UnlockSoftFixed?: unknown }>(
          args,
        );
        // The separate bulk field-content argument profile is not a recalculation.
        if (
          values?.Fields !== undefined ||
          args.some(
            /** Identifies a bulk field-content list item. @param item - Native request item. @returns Whether another request profile is active. */
            (item) => item.Which() === FN_PARAM_3,
          )
        )
          return false;
        const value = values?.UnlockSoftFixed;
        const document = shell.GetDoc();
        if (native?.GetValue() ?? (value === true || value === "1" || value === "true"))
          document.getIDocumentFieldsAccess().UnlockSoftFixed();
        document.getIDocumentStatistics().GetUpdatedDocStat();
        shell.UpdateFields();
      },
      /** Reads the native writable-document requirement. @returns Whether enabled. */
      isEnabled: () => !shell.GetViewOptions().IsReadonly(),
    },
  ];
}

const wrapModes: Readonly<Record<string, WrapTextMode>> = {
  [WRITER_COMMAND_IDS.wrapOff]: WrapTextMode.NONE,
  [WRITER_COMMAND_IDS.wrapOn]: WrapTextMode.PARALLEL,
  [WRITER_COMMAND_IDS.wrapIdeal]: WrapTextMode.DYNAMIC,
  [WRITER_COMMAND_IDS.wrapLeft]: WrapTextMode.LEFT,
  [WRITER_COMMAND_IDS.wrapRight]: WrapTextMode.RIGHT,
  [WRITER_COMMAND_IDS.wrapThrough]: WrapTextMode.THROUGH,
};
const wrapCommands = [
  ...Object.keys(wrapModes),
  WRITER_COMMAND_IDS.wrapThroughToggle,
  WRITER_COMMAND_IDS.wrapContour,
  WRITER_COMMAND_IDS.wrapAnchorOnly,
];

/** Binds the original base-shell wrap switches to the current frame or graphic selection. */
export class SwFlyCommandShell {
  private readonly commandShell: SfxShell;

  /** Creates one selected-object dispatch interface. @param shell - Original Writer editing shell. @param popup - Native popup resource. @param dialogs - View-owned dialog lifecycle. @param extraSlots - Slots owned by this selection subtype. @returns Nothing. */
  public constructor(
    private readonly shell: SwWrtShell,
    private readonly popup: "frame" | "graphic",
    dialogs: WriterDialogController,
    extraSlots: readonly WriterSlotHandler<unknown>[] = [],
  ) {
    this.commandShell = createSfxShell(
      this,
      createWriterInterface([
        ...createWriterHistorySlots(shell.GetTextShell()),
        ...createFrameAlignmentSlots(shell),
        createFrameWrapSlot(shell, popup, dialogs),
        ...(popup === "frame"
          ? [createUnfloatFrameSlot(shell), createFramePropertiesSlot(shell, dialogs)]
          : []),
        ...extraSlots,
        ...this.CreateAnchorSlots(),
        ...wrapCommands.map(
          /** Binds a native Wrap command. @param id - Slot command URL. @returns Native command handler. */
          (id) => ({
            id,
            capabilityId: "CAP-0112" as const,
            /** Applies the original wrap items. @returns Whether changed. */
            execute: () => this.SetWrapMode(id),
            /** Reads original selection admission. @returns Whether enabled. */
            isEnabled: () => this.GetWrapState(id)?.enabled ?? false,
            /** Reads the native Boolean state. @returns Whether checked. */
            isChecked: () => this.GetWrapState(id)?.checked ?? false,
          }),
        ),
      ]),
    );
    this.commandShell.GetInterface().RegisterPopupMenu(popup);
  }

  /** Returns the native dispatcher owner for this selection. @returns Command interface. */
  public GetCommandShell(): SfxShell {
    return this.commandShell;
  }

  /** Connects the original Anchor controller and native content-anchor choices. @returns Slots for the selected fly shell. */
  private CreateAnchorSlots(): readonly WriterSlotHandler<unknown>[] {
    const ids = WRITER_COMMAND_IDS;
    const choices = [
      [ids.anchorToPage, RndStdIds.FLY_AT_PAGE],
      [ids.anchorToParagraph, RndStdIds.FLY_AT_PARA],
      [ids.anchorToCharacter, RndStdIds.FLY_AT_CHAR],
      [ids.anchorAsCharacter, RndStdIds.FLY_AS_CHAR],
      [ids.anchorToFrame, RndStdIds.FLY_AT_FLY],
    ] as const;
    return [
      {
        id: ids.anchorMenu,
        capabilityId: "CAP-0112",
        /** Reports the native menu's unprotected object admission. @returns Whether the submenu is enabled. */
        isEnabled: () => this.GetAnchorFormat() !== undefined,
      },
      ...choices.map(
        /** Routes a native radio command to the original fly format. @param entry - Slot and anchor category. @returns Slot handler. */
        ([id, type]): WriterSlotHandler<unknown> => ({
          id,
          capabilityId: "CAP-0112",
          /** Applies the requested native anchor category. @returns Whether the document changed. */
          execute: () => this.CanSetAnchor(type) && this.shell.SetFlyFrameAnchor(type),
          /** Checks available content placement modes. @returns Whether enabled. */
          isEnabled: () => this.CanSetAnchor(type),
          /** Reports the real anchor type even if conversion to that type is unavailable. @returns Checked state. */
          isChecked: () => this.shell.GetSelectedFlyFrame()?.GetAnchor().GetAnchorId() === type,
        }),
      ),
    ];
  }

  /** Resolves native selection and ancestor content protection. @returns Writable native format, if any. */
  private GetAnchorFormat(): SwFlyFrameFormat | undefined {
    const format = this.shell.GetSelectedFlyFrame();
    if (
      !format ||
      format.GetProtect().IsContentProtected() ||
      this.shell.GetViewOptions().IsReadonly()
    )
      return undefined;
    const node = format.GetAnchor().GetAnchorNode();
    return node &&
      (isInProtectedTable(node) || node.GetFlyFormat()?.GetProtect().IsContentProtected())
      ? undefined
      : format;
  }

  /** Checks whether the browser can retain the new type on its current layout surface. @param type - Native anchor category. @returns Whether admission succeeded. */
  private CanSetAnchor(type: RndStdIds): boolean {
    return (
      this.GetAnchorFormat() !== undefined &&
      (type !== RndStdIds.FLY_AT_PAGE || this.popup === "frame") &&
      (type !== RndStdIds.FLY_AT_FLY || this.shell.IsFlyInFly() !== undefined)
    );
  }

  /** Resolves the source Boolean slot state and admission. @param command - Native command. @returns State for the current selection. */
  private GetWrapState(
    command: string,
  ): { format: SwFlyFrameFormat; enabled: boolean; checked: boolean } | undefined {
    const format = this.shell.GetSelectedFlyFrame();
    if (!format) return undefined;
    const anchor = format.GetAnchor();
    const anchorType = anchor.GetAnchorId();
    const anchorNode = anchor.GetAnchorNode();
    const surround = format.GetSurround();
    const mode = surround.GetSurround();
    const opaque = format.GetOpaque().GetValue();
    let enabled =
      !this.shell.GetViewOptions().IsReadonly() &&
      !format.GetProtect().IsContentProtected() &&
      (!anchorNode ||
        (!isInProtectedTable(anchorNode) &&
          !anchorNode.GetFlyFormat()?.GetProtect().IsContentProtected())) &&
      anchorType !== RndStdIds.UNKNOWN &&
      anchorType !== RndStdIds.FLY_AS_CHAR;
    let checked: boolean;
    switch (command) {
      case WRITER_COMMAND_IDS.wrapOff:
      case WRITER_COMMAND_IDS.wrapThrough:
        enabled &&=
          anchorType === RndStdIds.FLY_AT_PARA ||
          anchorType === RndStdIds.FLY_AT_CHAR ||
          anchorType === RndStdIds.FLY_AT_PAGE;
        checked =
          mode === wrapModes[command] && (command !== WRITER_COMMAND_IDS.wrapThrough || opaque);
        break;
      case WRITER_COMMAND_IDS.wrapThroughToggle:
        checked = mode === WrapTextMode.THROUGH && !opaque;
        break;
      case WRITER_COMMAND_IDS.wrapContour: {
        const start = format.GetContent().GetContentIdx()?.GetNode();
        const graphic =
          start &&
          start
            .GetNodes()
            .at(start.GetIndex() + 1)
            .GetGrfNode();
        enabled &&=
          mode !== WrapTextMode.NONE &&
          mode !== WrapTextMode.THROUGH &&
          this.popup === "graphic" &&
          !!graphic &&
          !graphic.GetGraphic().IsNone();
        checked = enabled && surround.IsContour();
        break;
      }
      case WRITER_COMMAND_IDS.wrapAnchorOnly:
        enabled &&= anchorType === RndStdIds.FLY_AT_PARA;
        checked = surround.IsAnchorOnly();
        break;
      default:
        checked = mode === wrapModes[command];
        break;
    }
    return { format, enabled, checked };
  }

  /** Applies SwBaseShell::SetWrapMode to the selected fly's original attribute set. @param command - Admitted slot. @returns Whether changed. */
  private SetWrapMode(command: string): boolean {
    const state = this.GetWrapState(command);
    if (!state?.enabled) return false;
    const format = state.format;
    const old = format.GetSurround(),
      surround = old.Clone();
    const mode = old.GetSurround();
    const oldOpaque = format.GetOpaque().GetValue();
    let opaque = true;
    switch (command) {
      case WRITER_COMMAND_IDS.wrapAnchorOnly:
        surround.SetAnchorOnly(!old.IsAnchorOnly());
        if (mode === WrapTextMode.NONE) surround.SetSurround(WrapTextMode.PARALLEL);
        break;
      case WRITER_COMMAND_IDS.wrapContour:
        surround.SetContour(!old.IsContour());
        break;
      case WRITER_COMMAND_IDS.wrapThroughToggle:
        surround.SetContour(false);
        surround.SetSurround(WrapTextMode.THROUGH);
        opaque = !oldOpaque;
        break;
      default:
        if (command === WRITER_COMMAND_IDS.wrapOff) surround.SetContour(false);
        surround.SetSurround(wrapModes[command] ?? WrapTextMode.PARALLEL);
        break;
    }
    const document = format.GetDoc();
    const items = new ItemSet(document.GetAttrPool(), [
      [RES_OPAQUE, RES_OPAQUE],
      [RES_SURROUND, RES_SURROUND],
    ]);
    const opacity = new SvxOpaqueItem(RES_OPAQUE, opaque);
    try {
      if (old.equals(surround) && oldOpaque === opaque) return false;
      items.Put(surround);
      items.Put(opacity);
      return this.shell.SetFlyFrameAttr(items);
    } finally {
      items.Dispose();
      opacity.Dispose();
      surround.Dispose();
    }
  }
}

/** Publishes original BaseShell toolbar color over the current table cell selection. @param shell - Active frame-editing shell. @returns Native background color slot. */
export function createWriterTableCellBackgroundSlot(shell: SwWrtShell): WriterSlotHandler<unknown> {
  return {
    id: WRITER_COMMAND_IDS.tableCellBackgroundColor,
    capabilityId: "CAP-0137",
    /** Disables outside writable table cells. @returns Whether available. */
    isEnabled: () =>
      shell.IsCursorInTable() !== undefined &&
      !shell.GetViewOptions().IsReadonly() &&
      !shell.HasReadonlySel() &&
      !shell.HasReadonlyTableSelection(),
    /** Publishes the first selected native brush, including mixed cell colors. @returns Native slot color item. */
    getStateValue: () => {
      const { item } = GetSwBoxBackground(shell.getShellCursor());
      try {
        return new SvxColorItem(
          item.GetColor(),
          item.getComplexColor(),
          SID_TABLE_CELL_BACKGROUND_COLOR,
        );
      } finally {
        item.Dispose();
      }
    },
    /** Applies the native color argument or transparent for the bare slot. @param _context - Dispatcher owner. @param items - Original request items. @returns Whether applied. */
    execute: (_context, items) => {
      const native = items.find(
        /** Reads the addressed color item. @param item - Request item. @returns Whether typed and addressed. */
        (item): item is SvxColorItem =>
          item instanceof SvxColorItem && item.Which() === SID_TABLE_CELL_BACKGROUND_COLOR,
      );
      const rgb = getWriterCommandArguments<{ TableCellBackgroundColor?: unknown }>(
        items,
      )?.TableCellBackgroundColor;
      if (
        !native &&
        items.length &&
        (typeof rgb !== "number" || !Number.isInteger(rgb) || rgb < -1 || rgb > 0xffffff)
      )
        return false;
      const color =
        native?.GetValue() ??
        (typeof rgb === "number" && rgb >= 0 ? new Color(rgb) : COL_TRANSPARENT);
      const brush = new SvxBrushItem(color, RES_BACKGROUND);
      if (native) brush.setComplexColor(native.getComplexColor());
      const before = shell.CaptureCursorState();
      try {
        return shell.GetDoc().SetBoxAttr(shell.getShellCursor(), brush, before);
      } finally {
        before.pendingCharacterItems.Dispose();
        brush.Dispose();
      }
    },
  };
}
