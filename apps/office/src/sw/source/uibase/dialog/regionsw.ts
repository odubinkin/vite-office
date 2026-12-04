/** @fileoverview Connects the native section property dialog to Writer's editing shell. */
import {
  GetSectionLayoutOptions,
  type SectionLayoutOptions,
} from "../../core/docnode/ndsect-update";
import { IsProtectedRange } from "../../core/crsr/trvltbl";
import { IsInsRegionAvailable } from "../../core/docnode/ndsect-insert";
import { SectionType, SwSectionData } from "../../core/docnode/section";
import { SwUndoInsSection } from "../../core/undo/unsect";
import type { SwSectionNode } from "../../core/docnode/ndsect";
import { SwXTextSection } from "../../core/unocore/unosect";
import { SfxStringItem } from "../../../../svl/source/items/stritem";
import { getWriterSlotId, type WriterSlotHandler } from "../../../sdi/swriter";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import type { SwTextShell, SwTextShellTarget } from "../shells/textsh1";
import { IsRegion } from "../utlui/content-named";
import {
  DeleteSectionFormats,
  UpdateSection,
  type SectionPropertyChanges,
} from "../wrtsh/wrtsh-section";
import type { WriterDialogController } from "./writer-dialog-controller";

/** The initial state of one live ordinary section in the dialog's native tree. */
export interface EditSectionRow {
  readonly id: number;
  readonly parent?: number;
  readonly name: string;
  readonly hidden: boolean;
  readonly condition: string;
  readonly protected: boolean;
  readonly hasPassword: boolean;
  readonly layout: SectionLayoutOptions;
  readonly link?: { readonly url: string; readonly region: string };
}

/** Accepted section edits or removals addressed to the original dialog rows. */
export interface EditSectionResult {
  readonly changes: readonly (SectionPropertyChanges & {
    readonly id: number;
    readonly remove?: boolean;
  })[];
}

/** The accepted section page and represented format tabs. */
export interface InsertSectionResult {
  readonly name: string;
  readonly hidden: boolean;
  readonly condition: string;
  readonly protected: boolean;
  readonly layout: SectionLayoutOptions;
}

/** Applies the section insertion slot's native selection and document gates. @param target - Active text shell. @returns Admitted original Writer selection. */
function InsertRegionRange(target: SwTextShellTarget): ReturnType<typeof IsInsRegionAvailable> {
  if (target.GetViewOptions().IsReadonly() || target.IsTableMode() || target.GetSelectedFlyFrame())
    return undefined;
  const cursor = target.GetCursor();
  if (IsProtectedRange(cursor)) return undefined;
  return IsInsRegionAvailable(cursor);
}

/** Registers the section insertion command against the native Writer cursor owner. @param target - Active text shell. @param dialogs - Shared Writer dialog controller. @returns Insert Section slot handler. */
export function createInsertRegionSlot(
  target: SwTextShellTarget,
  dialogs: WriterDialogController,
): WriterSlotHandler<SwTextShell> {
  const id = WRITER_COMMAND_IDS.insertSection;
  return {
    id,
    capabilityId: "CAP-0123",
    isEnabled:
      /** Disables insertion across partial sections, table selections or protected content. @returns Whether the native range is admissible. */
      () => InsertRegionRange(target) !== undefined,
    execute:
      /** Opens the initial section name and applies the accepted data to the active section range. @returns Whether insertion completed. */
      async () => {
        if (!InsertRegionRange(target)) return false;
        const document = target.GetDoc();
        const names = getSections(target)
          .map(
            /** Borrows an ordinary section format's name. @param node - Section. @returns Existing section name. */
            (node) => node.GetSection().GetFormat().GetName(),
          )
          .sort();
        const result = await dialogs.RequestInsertSection(
          id,
          document.GetUniqueSectionName(),
          names,
        );
        if (!result?.name || target.GetDoc() !== document) return false;
        const range = InsertRegionRange(target);
        if (!range) return false;
        const data = new SwSectionData(
          SectionType.Content,
          document.GetUniqueSectionName(result.name),
        );
        data.hidden = result.hidden;
        data.condition = result.condition;
        const { before, after, background } = result.layout;
        const cursor = target.CaptureCursorState();
        try {
          return target.ApplyAction(
            new SwUndoInsSection(
              range,
              data,
              result.protected,
              {
                ...(before || after ? { indents: { before, after } } : {}),
                ...(background === "transparent" ? {} : { background }),
              },
              cursor,
            ),
          );
        } finally {
          cursor.pendingCharacterItems.Dispose();
        }
      },
  };
}

/** Returns connected ordinary sections in the current document. @param target - Active text shell. @returns Section formats represented by the edit dialog. */
function getSections(target: SwTextShellTarget): SwSectionNode[] {
  const sections = new Set<SwSectionNode>();
  for (const node of target.GetDoc().GetNodes().entries()) {
    const section = node.GetSectionNode();
    if (!section || !IsRegion(section)) continue;
    const parent = section.StartOfSectionNode().FindSectionNode();
    if (!parent || sections.has(parent)) sections.add(section);
  }
  return [...sections];
}

/** Opens the original section request and applies its accepted changes as one undo group. @param target - Active text shell. @param dialogs - Shared Writer dialog controller. @param command - Invoked native command. @param args - Request items, including a Navigator name when supplied. @returns Whether an edit was applied. */
async function EditRegion(
  target: SwTextShellTarget,
  dialogs: WriterDialogController,
  command: string,
  args: readonly unknown[],
): Promise<boolean> {
  const sections = getSections(target);
  if (!sections.length || target.GetViewOptions().IsReadonly()) return false;
  const doc = target.GetDoc();
  const slot = getWriterSlotId(command);
  const name = args
    .find(
      /** Matches the section name passed under the slot's original request ID. @param item - Native request item. @returns Whether it is the explicit name. */
      (item): item is SfxStringItem => item instanceof SfxStringItem && item.Which() === slot,
    )
    ?.GetValue();
  const current = target.GetCursor().GetPoint().GetNode().FindSectionNode();
  const ids = new Map<SwSectionNode, number>();
  const rows: EditSectionRow[] = [];
  let selected = current === null ? 0 : Math.max(0, sections.indexOf(current));
  for (const [id, node] of sections.entries()) {
    ids.set(node, id);
    const section = node.GetSection();
    const data = section.GetSectionData();
    const parentSection = node.StartOfSectionNode().FindSectionNode();
    const parent = parentSection ? ids.get(parentSection) : undefined;
    const link = SwXTextSection.GetFileLink(data);
    rows.push({
      id,
      ...(parent === undefined ? {} : { parent }),
      name: data.name,
      hidden: data.hidden && data.condHidden,
      protected: section.IsProtect(),
      hasPassword: data.password.length > 0,
      condition: data.condition,
      layout: GetSectionLayoutOptions(node),
      ...(link && (link.url || link.region)
        ? { link: { url: link.url, region: link.region } }
        : {}),
    });
    if (name === data.name) selected = id;
  }
  const result = await dialogs.RequestEditSections(command, rows, selected);
  if (!result || target.GetDoc() !== doc || target.GetViewOptions().IsReadonly()) return false;
  const changes = new Map(
    result.changes.map(
      /** Associates one response with its original snapshot identity. @param row - Accepted edit. @returns Row and update. */
      (row) => [row.id, row] as const,
    ),
  );
  if (changes.size === 0) return false;
  return doc.RunModelTransaction(
    /** Applies modifications first and removes the marked sections in reverse format order. @returns Whether the document changed. */
    () => {
      const undo = doc.GetUndoManager();
      undo.StartUndo("Edit Sections");
      try {
        const removed: SwSectionNode[] = [];
        let changed = false;
        for (const [id, node] of sections.entries()) {
          const update = changes.get(id);
          if (
            !update ||
            doc.GetNodes().indexOfOrUndefined(node) === undefined ||
            node.GetSection().GetSectionData().password.length !== 0
          )
            continue;
          if (update.remove) removed.unshift(node);
          else changed = UpdateSection(target, node, update) || changed;
        }
        return DeleteSectionFormats(target, removed) || changed;
      } finally {
        undo.EndUndo();
      }
    },
  );
}

/** Registers both native Edit Region command entries. @param target - Active text shell. @param dialogs - Shared Writer dialog controller. @returns Native edit-section slot handlers. */
export function createEditRegionSlots(
  target: SwTextShellTarget,
  dialogs: WriterDialogController,
): readonly WriterSlotHandler<SwTextShell>[] {
  return [WRITER_COMMAND_IDS.editRegion, WRITER_COMMAND_IDS.editCurrentRegion].map(
    /** Registers one original dialog slot. @param id - Native command URL. @returns Command registration. */
    (id) => ({
      id,
      capabilityId: "CAP-0123",
      execute:
        /** Opens the asynchronous named section dialog. @param _context - Active shell. @param args - Original request items. @returns Whether an edit was applied. */
        (_context, args) => EditRegion(target, dialogs, id, args),
      isEnabled:
        /** Requires at least one ordinary section in an editable document. @returns Command availability. */
        () => {
          if (target.GetViewOptions().IsReadonly()) return false;
          if (id === WRITER_COMMAND_IDS.editRegion) return getSections(target).length > 0;
          const current = target.GetCursor().GetPoint().GetNode().FindSectionNode();
          return current !== null && IsRegion(current);
        },
    }),
  );
}
