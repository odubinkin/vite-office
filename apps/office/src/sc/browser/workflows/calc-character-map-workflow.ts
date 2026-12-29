/** @fileoverview Calc CellShell and EditShell special-character commands and picker requests. */
import type { CharAndFont } from "../../../sfx2/browser/control/charmapcontainer";
import type { SfxSlotDefinition } from "../../../sfx2/source/control/msg";
import type { SfxRequest } from "../../../sfx2/source/control/request";
import { SfxDialogController } from "../../../sfx2/source/dialog/basedlgs";
import { SfxUnoAnyItem } from "../../../sfx2/source/view/frame";
import { SvxScriptSetItem } from "../../../editeng/source/items/textitem.scriptset";
import * as EE from "../../../editeng/inc/eeitem";
import { SvxFontItem } from "../../../editeng/inc/fontitem";
import { SvtScriptType } from "../../../svl/inc/languageoptions";
import { SfxStringItem } from "../../../svl/source/items/stritem";
import { createBrowserFontItem } from "../../../svx/browser/tbxctrls/font-item";
import { ATTR_FONT, ATTR_CJK_FONT, ATTR_CTL_FONT } from "../../inc/scitems";
import { ScInputMode } from "../../inc/global";
import { ScEditableTester } from "../../source/ui/docshell/editable";
import { ScFormatShell } from "../../source/ui/view/formatsh";
import { getCalcCommandResource } from "../../uiconfig/scalc/menubar/menubar";
import {
  getCalcEditScriptType,
  getCalcSelectionScriptType,
  getCalcSymbolScriptType,
} from "../controller/calc-selection-script";
import { GetEditSelection, SetEditedInput } from "../controller/calc-cell-input";
import type { CalcViewController } from "../controller/calc-view-controller";

const cellFonts = [ATTR_FONT, ATTR_CJK_FONT, ATTR_CTL_FONT] as const;
const SID_CHARMAP = 10503;
const SID_ATTR_SPECIALCHAR = 11120;
const marks = [
  [".uno:InsertSoftHyphen", 20343, "\u00ad"],
  [".uno:InsertHardHyphen", 20385, "\u2011"],
  [".uno:InsertNonBreakingSpace", 20344, "\u00a0"],
  [".uno:InsertNarrowNobreakSpace", 20345, "\u202f"],
  [".uno:InsertLRM", 11057, "\u200e"],
  [".uno:InsertRLM", 11056, "\u200f"],
  [".uno:InsertZWSP", 11058, "\u200b"],
  [".uno:InsertWJ", 11059, "\u2060"],
] as const;

/** Active Calc text workflow at the Sfx dispatch boundary. */
interface CalcCharacterMapTarget {
  readonly textCommands: { readonly characterMap: CalcCharacterMapWorkflow };
}

/** Registers the source Calc character insertion slots. @returns Calc command bindings. */
export function createCalcCharacterMapSlots(): SfxSlotDefinition<CalcCharacterMapTarget>[] {
  return [
    {
      commandUrl: ".uno:InsertSymbol",
      slotId: SID_CHARMAP,
      label: "Symbol",
      /** Queries the active sheet or edit shell. @param target - Active workflows. @returns Bindings state. */
      getState: (target) => ({ enabled: target.textCommands.characterMap.CanInsert() }),
      /** Routes the dialog or typed insertion request. @param target - Active workflows. @param request - Source slot request. @returns Completion. */
      execute: (target, request) => target.textCommands.characterMap.Execute(request),
    },
    {
      commandUrl: ".uno:CharmapControl",
      slotId: 5406,
      label: "Symbol",
      /** Shares insertion admission with the popup. @param target - Active workflows. @returns Bindings state. */
      getState: (target) => ({ enabled: target.textCommands.characterMap.CanInsert() }),
    },
    ...marks.map<SfxSlotDefinition<CalcCharacterMapTarget>>(
      /** Registers a native formatting-mark command for active edit mode. @param item - Command, slot and character. @returns Slot. */
      ([commandUrl, slotId, symbol]) => ({
        commandUrl,
        slotId,
        label: getCalcCommandResource(commandUrl).label,
        /** Reads the source edit shell state. @param target - Active workflows. @returns Bindings state. */
        getState: (target) => ({ enabled: target.textCommands.characterMap.CanInsert(true) }),
        /** Inserts a native formatting mark in the selection. @param target - Active workflows. @returns Whether inserted. */
        execute: (target) => target.textCommands.characterMap.InsertMark(symbol),
      }),
    ),
  ];
}

/** Owns the shared CUI picker while preserving Calc's source input-shell behavior. */
export class CalcCharacterMapWorkflow {
  readonly dialogs = new SfxDialogController<
    Readonly<{ family: string; insert: (choice: CharAndFont) => boolean }>,
    CharAndFont
  >();

  /** Binds native input and dialog admission. @param controller - Active Calc view. @param canOpen - Modal admission. @returns Workflow. */
  constructor(
    private readonly controller: CalcViewController,
    private readonly canOpen: () => boolean,
  ) {}

  /** Checks whether Calc can enter characters in the selected cell or live edit. @param editOnly - Formatting marks require EditShell. @returns Command availability. */
  CanInsert(editOnly = false): boolean {
    return this.canOpen() && this.CanEdit(editOnly);
  }

  /** Checks editability independently of the picker that owns the modal slot. @param editOnly - Requires an existing edit. @returns Whether editable. */
  private CanEdit(editOnly = false): boolean {
    const { inputHandler, viewData } = this.controller;
    if (inputHandler.validityAlerts.GetSnapshot()) return false;
    if (inputHandler.IsInputMode()) return true;
    if (editOnly) return false;
    const doc = viewData.GetDocument(),
      marks = viewData.GetMarkData();
    return (
      marks.IsMarked() || marks.IsMultiMarked()
        ? ScEditableTester.CreateAndTestSelection(doc, marks)
        : ScEditableTester.CreateAndTestSelectedBlock(
            doc,
            viewData.GetCurX(),
            viewData.GetCurY(),
            viewData.GetCurX(),
            viewData.GetCurY(),
            marks,
          )
    ).IsEditable();
  }

  /** Replaces the live EditView selection, keeping the existing rich input owner. @param symbol - Native formatting mark. @returns Whether inserted. */
  InsertMark(symbol: string): boolean {
    return this.CanInsert(true) && this.Insert({ character: symbol, font: "" }, false);
  }

  /** Opens CUI or executes the original Symbols and FontName slot parameters. @param request - Source slot. @returns Whether inserted. */
  async Execute(request: SfxRequest): Promise<boolean> {
    if (!this.CanInsert()) return false;
    if (request.GetArgs().length) {
      let character = "",
        font = "";
      for (const item of request.GetArgs()) {
        if (item instanceof SfxStringItem) {
          if (item.Which() === SID_CHARMAP) character = item.GetValue();
          if (item.Which() === SID_ATTR_SPECIALCHAR) font = item.GetValue();
        } else if (item instanceof SfxUnoAnyItem && item.Which() === SID_CHARMAP) {
          const args = item.GetValue();
          if (typeof args === "object" && args !== null) {
            if ("Symbols" in args && typeof args.Symbols === "string") character = args.Symbols;
            if ("FontName" in args && typeof args.FontName === "string") font = args.FontName;
          }
        }
      }
      if (!character || !this.Insert({ character, font }, true)) return false;
      request.Done();
      return true;
    }

    const doc = this.controller.shell.GetDocument();
    const position = this.controller.Position();
    let generation = this.controller.inputHandler.GetEditGeneration();
    let input = GetEditSelection.call(this.controller);
    /** Continue only the original edit or one created by this picker. @param choice - Selected symbol. @returns Whether inserted. */
    const apply = (choice: CharAndFont): boolean => {
      const current = GetEditSelection.call(this.controller);
      if (
        this.controller.shell.GetDocument() !== doc ||
        !this.controller.Position().equals(position) ||
        this.controller.inputHandler.GetEditGeneration() !== generation ||
        current?.draft !== input?.draft ||
        !this.CanEdit()
      )
        return false;
      if (input) this.controller.SetInputSelection(...input.selection);
      if (!this.Insert(choice, true)) return false;
      generation = this.controller.inputHandler.GetEditGeneration();
      input = GetEditSelection.call(this.controller);
      return true;
    };
    const picker = {
      family: this.GetFont().GetFamilyName(),
      /** Dispatches only for this live frame. @param choice - Selected symbol. @returns Whether inserted. */
      insert: (choice: CharAndFont): boolean =>
        this.dialogs.GetSnapshot()?.request === picker && apply(choice),
    };
    const answer = await this.dialogs.Request(picker);
    return answer.kind === "accepted" && this.canOpen() && apply(answer.result);
  }

  /** Reads the source font value for the current EditView or worksheet cursor. @returns Independent font item. */
  private GetFont(): SvxFontItem {
    const edit = GetEditSelection.call(this.controller);
    const doc = this.controller.shell.GetDocument();
    const engine = edit?.input.GetEditEngine();
    const items = edit && engine?.GetAttribs(...edit.selection);
    const scripts = edit
      ? (engine?.GetItemScriptType(...edit.selection) ?? getCalcEditScriptType(edit))
      : getCalcSelectionScriptType(this.controller.viewData);
    const which = scripts === SvtScriptType.ASIAN ? 1 : scripts === SvtScriptType.COMPLEX ? 2 : 0;
    const editFonts = [
      EE.EE_CHAR_FONTINFO,
      EE.EE_CHAR_FONTINFO_CJK,
      EE.EE_CHAR_FONTINFO_CTL,
    ] as const;
    try {
      const pattern = doc.GetPattern(this.controller.Position());
      const item = items?.Get(editFonts[which]) ?? pattern?.GetItem(cellFonts[which]);
      return item instanceof SvxFontItem ? item.Clone() : createBrowserFontItem("Liberation Sans");
    } finally {
      items?.Dispose();
    }
  }

  /** Inserts source text and applies the font in the original placement scope. @param choice - Character and font selection. @param applyFont - Whether the caller supplied a Character Map request. @returns Whether inserted. */
  private Insert(choice: CharAndFont, applyFont: boolean): boolean {
    const controller = this.controller;
    const view = GetEditSelection.call(controller);
    const doc = controller.shell.GetDocument();
    const font = applyFont
      ? choice.font
        ? createBrowserFontItem(choice.font)
        : this.GetFont()
      : undefined;
    const script = font ? getCalcSymbolScriptType(doc, choice.character) : SvtScriptType.NONE;

    if (!view) {
      if (font)
        new ScFormatShell(controller.viewData, controller.shell).SetFontFamily(font, script);
      return controller.StartInput(ScInputMode.SC_INPUT_TYPE, choice.character);
    }

    const engine = view.input.EnsureEditEngine(doc, view.position, view.draft);
    const [draft, caret] = engine.PasteText(...view.selection, choice.character);
    if (font) {
      const output = new SvxScriptSetItem(10007, doc.GetEditEnginePool());
      try {
        output.PutItemForScriptType(script, font);
        engine.SetAttribs(caret - choice.character.length, caret, output.GetItemSet());
      } finally {
        output.GetItemSet().Dispose();
      }
    }
    SetEditedInput.call(controller, draft, [caret, caret]);
    return true;
  }

  /** Cancels the native picker owned by this frame. @returns Nothing. */
  Close(): void {
    const active = this.dialogs.GetSnapshot();
    if (active) this.dialogs.Cancel(active.id);
  }
}
