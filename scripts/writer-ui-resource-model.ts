/** @fileoverview Compatibility exports for the Writer generator over shared office resource helpers. */
import { readFile } from "node:fs/promises";

/** One supported command and any explicit browser-bound divergence. */
export interface CommandSpec {
  readonly acceleratorOnly?: boolean;
  readonly declarationOnly?: boolean;
  readonly sidebarOnly?: boolean;
  readonly inlineLabelId?: string;
  readonly browserArguments?: readonly string[];
  readonly browserControlLabel?: string;
  readonly browserLabel?: string;
  readonly browserSlotId?: number;
  readonly commandUrl: string;
  readonly internalLabel?: string;
  readonly popupLabelProperty?: "ContextLabel";
  readonly showsDialog?: boolean;
  readonly preferWriterCatalog?: boolean;
  readonly semantics?: "action" | "check" | "radio";
  readonly sourceUrl?: string;
}

export * from "./office-ui-resource-model";

import type { ResourceNode } from "./office-ui-resource-model";

/** Expands a UNO menu-controller placement using its own pinned popup resource. @param nodes - Original containing resource nodes. @param menu - Controlled submenu and its parsed children. @returns Projected containing resource. */
export function expandWriterPopupController(
  nodes: readonly ResourceNode[],
  menu: Extract<ResourceNode, { kind: "menu" }>,
): readonly ResourceNode[] {
  return nodes.map(
    /** Replaces the control entry without moving neighboring menu items. @param node - Original placement. @returns Expanded placement. */
    (node) => {
      if (node.kind === "command" && node.commandUrl === menu.id) return menu;
      return node.kind === "menu"
        ? { ...node, items: expandWriterPopupController(node.items, menu) }
        : node;
    },
  );
}

/** Original Writer update commands represented by the current field and page-formatting owners. */
export const writerUpdateCommands = {
  convertSelectedField: ".uno:ConvertSelectedField",
  insertField: ".uno:InsertField",
  insertReferenceField: ".uno:InsertReferenceField",
  editField: ".uno:FieldDialog",
  insertFieldCtrl: ".uno:InsertFieldCtrl",
  insertPageNumberField: ".uno:InsertPageNumberField",
  insertPageCountField: ".uno:InsertPageCountField",
  insertPageCountInRangeField: ".uno:InsertPageCountInRangeField",
  insertTitleField: ".uno:InsertTitleField",
  insertAuthorField: ".uno:InsertAuthorField",
  insertTopicField: ".uno:InsertTopicField",
  insertDateField: ".uno:InsertDateField",
  insertDateFieldVar: ".uno:InsertDateFieldVar",
  insertTimeField: ".uno:InsertTimeField",
  insertTimeFieldVar: ".uno:InsertTimeFieldVar",
  repaginate: ".uno:Repaginate",
  updateSelectedField: ".uno:UpdateSelectedField",
  updateFields: ".uno:UpdateFields",
} as const;

/** Original catalogs supplying the generated SDI slot declarations. */
export const sdiPaths = ["sw/sdi/swriter.sdi", "sfx2/sdi/sfx.sdi", "svx/sdi/svx.sdi"] as const;
/** Original headers supplying the HRC slot identities. */
export const macroPaths = [
  "include/svl/solar.hrc",
  "include/sfx2/sfxsids.hrc",
  "include/svx/svxids.hrc",
  "include/editeng/editids.hrc",
  "sw/inc/cmdid.h",
] as const;

/** Pinned menu and accelerator URLs for the supported Writer update commands. */
export const writerUpdateSpecs = [
  { commandUrl: writerUpdateCommands.insertFieldCtrl },
  {
    commandUrl: writerUpdateCommands.insertField,
    preferWriterCatalog: true,
    showsDialog: true,
    semantics: "check",
  },
  {
    commandUrl: writerUpdateCommands.insertReferenceField,
    preferWriterCatalog: true,
    showsDialog: true,
  },
  { commandUrl: writerUpdateCommands.editField, preferWriterCatalog: true, showsDialog: true },
  { commandUrl: writerUpdateCommands.convertSelectedField },
  { commandUrl: writerUpdateCommands.insertPageNumberField, preferWriterCatalog: true },
  { commandUrl: writerUpdateCommands.insertPageCountField, preferWriterCatalog: true },
  { commandUrl: writerUpdateCommands.insertPageCountInRangeField, preferWriterCatalog: true },
  { commandUrl: writerUpdateCommands.insertTitleField, preferWriterCatalog: true },
  { commandUrl: writerUpdateCommands.insertAuthorField, preferWriterCatalog: true },
  { commandUrl: writerUpdateCommands.insertTopicField, preferWriterCatalog: true },
  { commandUrl: writerUpdateCommands.insertDateField },
  { commandUrl: writerUpdateCommands.insertDateFieldVar },
  { commandUrl: writerUpdateCommands.insertTimeField, preferWriterCatalog: true },
  { commandUrl: writerUpdateCommands.insertTimeFieldVar },
  { commandUrl: writerUpdateCommands.repaginate },
  { commandUrl: writerUpdateCommands.updateSelectedField },
  {
    commandUrl: writerUpdateCommands.updateFields,
    sourceUrl: ".uno:UpdateFields?UnlockSoftFixed:bool=1",
    browserArguments: ["UnlockSoftFixed:SfxBoolItem"],
  },
] as const;

/** Capability owners for the supported field and page commands. */
export const writerUpdateCapabilities = {
  [writerUpdateCommands.insertField]: "CAP-0111",
  [writerUpdateCommands.insertReferenceField]: "CAP-0111",
  [writerUpdateCommands.editField]: "CAP-0111",
  [writerUpdateCommands.insertFieldCtrl]: "CAP-0111",
  [writerUpdateCommands.convertSelectedField]: "CAP-0111",
  [writerUpdateCommands.insertPageNumberField]: "CAP-0111",
  [writerUpdateCommands.insertPageCountField]: "CAP-0111",
  [writerUpdateCommands.insertPageCountInRangeField]: "CAP-0111",
  [writerUpdateCommands.insertTitleField]: "CAP-0111",
  [writerUpdateCommands.insertAuthorField]: "CAP-0111",
  [writerUpdateCommands.insertTopicField]: "CAP-0111",
  [writerUpdateCommands.insertDateField]: "CAP-0111",
  [writerUpdateCommands.insertDateFieldVar]: "CAP-0111",
  [writerUpdateCommands.insertTimeField]: "CAP-0111",
  [writerUpdateCommands.insertTimeFieldVar]: "CAP-0111",
  [writerUpdateCommands.repaginate]: "CAP-0104",
  [writerUpdateCommands.updateSelectedField]: "CAP-0111",
  [writerUpdateCommands.updateFields]: "CAP-0111",
} as const;

/** Menu generated by the pinned Insert Field controller. @param nodes - Parsed supported commands from insertfield.xml. @param label - Label of InsertFieldCtrl. @returns The projected menu. */
export function writerInsertFieldPopup(nodes: readonly ResourceNode[], label: string) {
  return { id: ".uno:InsertFieldCtrl", kind: "menu", label, items: nodes } as const;
}

/** Original resources supplying Writer menu and toolbar placement. */
export const resourcePaths = [
  "sw/uiconfig/swriter/menubar/menubar.xml",
  "sw/uiconfig/swriter/toolbar/standardbar.xml",
  "sw/uiconfig/swriter/toolbar/textobjectbar.xml",
  "sw/uiconfig/swriter/toolbar/numobjectbar.xml",
  "sw/uiconfig/swriter/popupmenu/text.xml",
  "sw/uiconfig/swriter/popupmenu/table.xml",
  "sw/uiconfig/swriter/toolbar/tableobjectbar.xml",
  "sw/uiconfig/swriter/popupmenu/frame.xml",
  "sw/uiconfig/swriter/popupmenu/graphic.xml",
  "sw/uiconfig/swriter/popupmenu/anchor.xml",
  "sw/uiconfig/swriter/statusbar/statusbar.xml",
  "sw/uiconfig/swriter/popupmenu/insertfield.xml",
] as const;

/** Adds explicitly browser-owned commands and the bounded style collection without changing upstream command identity. @param nodes - Generated upstream menu nodes. @returns Extended menu nodes. */
export function addBrowserMenuExtensions(nodes: readonly ResourceNode[]): readonly ResourceNode[] {
  /** Applies browser extensions recursively while retaining generated order. @param node - Generated node. @returns Extended node. */
  function extend(node: ResourceNode): ResourceNode {
    if (node.kind !== "menu") return node;
    let items: readonly ResourceNode[] = node.items.map(extend);
    if (node.id === ".uno:FormatStylesMenu")
      items = [
        { commandUrl: ".uno:StyleApply", kind: "command", visible: true },
        { kind: "separator" },
        ...items,
      ];
    return { ...node, items };
  }
  return nodes.map(extend);
}

export const writerTrackedChangesSpecs = [
  {
    browserArguments: ["TrackChanges:boolean"],
    commandUrl: ".uno:TrackChanges",
    semantics: "check",
  },
  { commandUrl: ".uno:ShowTrackedChanges", semantics: "check" },
  { commandUrl: ".uno:AcceptTrackedChanges", semantics: "check", showsDialog: true },
  { commandUrl: ".uno:AcceptTrackedChange" },
  { commandUrl: ".uno:RejectTrackedChange" },
  { commandUrl: ".uno:AcceptAllTrackedChanges" },
  { commandUrl: ".uno:RejectAllTrackedChanges" },
  { commandUrl: ".uno:AcceptTrackedChangeToNext" },
  { commandUrl: ".uno:RejectTrackedChangeToNext" },
  { commandUrl: ".uno:NextTrackedChange" },
  { commandUrl: ".uno:PreviousTrackedChange" },
  { commandUrl: ".uno:CommentChangeTracking", showsDialog: true },
] as const;

export const writerTrackedChangesCommands = {
  trackChanges: ".uno:TrackChanges",
  showTrackedChanges: ".uno:ShowTrackedChanges",
  acceptTrackedChanges: ".uno:AcceptTrackedChanges",
  acceptTrackedChange: ".uno:AcceptTrackedChange",
  rejectTrackedChange: ".uno:RejectTrackedChange",
  acceptAllTrackedChanges: ".uno:AcceptAllTrackedChanges",
  rejectAllTrackedChanges: ".uno:RejectAllTrackedChanges",
  acceptTrackedChangeToNext: ".uno:AcceptTrackedChangeToNext",
  rejectTrackedChangeToNext: ".uno:RejectTrackedChangeToNext",
  nextTrackedChange: ".uno:NextTrackedChange",
  previousTrackedChange: ".uno:PreviousTrackedChange",
  commentChangeTracking: ".uno:CommentChangeTracking",
} as const;

export const writerTrackedChangesCapabilities = {
  ".uno:TrackChanges": "CAP-0104",
  ".uno:ShowTrackedChanges": "CAP-0104",
  ".uno:AcceptTrackedChanges": "CAP-0104",
  ".uno:AcceptTrackedChange": "CAP-0104",
  ".uno:RejectTrackedChange": "CAP-0104",
  ".uno:AcceptAllTrackedChanges": "CAP-0104",
  ".uno:RejectAllTrackedChanges": "CAP-0104",
  ".uno:AcceptTrackedChangeToNext": "CAP-0104",
  ".uno:RejectTrackedChangeToNext": "CAP-0104",
  ".uno:NextTrackedChange": "CAP-0104",
  ".uno:PreviousTrackedChange": "CAP-0104",
  ".uno:CommentChangeTracking": "CAP-0104",
} as const;

/** Validates that Writer's runtime adapters only consume generated command identities. @returns Completion of the runtime source check. */
export async function checkWriterResourceAdapters(): Promise<void> {
  const runtimeResourcePaths = [
    "apps/office/src/sw/uiconfig/swriter/menubar/menubar-commands.ts",
    "apps/office/src/sw/uiconfig/swriter/toolbar/standardbar.ts",
    "apps/office/src/sw/uiconfig/swriter/toolbar/textobjectbar.ts",
    "apps/office/src/sw/uiconfig/swriter/toolbar/numobjectbar.ts",
    "apps/office/src/sw/uiconfig/swriter/toolbar/tableobjectbar.ts",
    "apps/office/src/sw/uiconfig/swriter/writer-command-resources.ts",
  ] as const;
  for (const [index, text] of (
    await Promise.all(
      runtimeResourcePaths.map(
        /** Reads one runtime adapter. @param path - Adapter path. @returns Source text. */ (
          path,
        ) => readFile(path, "utf8"),
      ),
    )
  ).entries()) {
    if (/['"]\.uno:/.test(text))
      throw new Error(`Handwritten Writer command URL in ${runtimeResourcePaths[index]}`);
  }
}

/** Original Writer image command controls and slot semantics. */
export const writerGraphicSpecs: readonly CommandSpec[] = [
  { commandUrl: ".uno:InsertGraphic", showsDialog: true },
  { commandUrl: ".uno:Crop" },
  { commandUrl: ".uno:RotateLeft" },
  { commandUrl: ".uno:RotateRight" },
  { commandUrl: ".uno:Rotate180" },
  { commandUrl: ".uno:RotateReset" },
  { commandUrl: ".uno:FlipHorizontal", semantics: "check" },
  { commandUrl: ".uno:FlipVertical", semantics: "check" },
  { commandUrl: ".uno:ChangePicture", showsDialog: true, popupLabelProperty: "ContextLabel" },
  { commandUrl: ".uno:GraphicSizeCheck", showsDialog: true },
  { commandUrl: ".uno:GraphicDialog", showsDialog: true },
];

/** Public identities of represented native image commands. */
export const writerGraphicCommands = {
  insertGraphic: ".uno:InsertGraphic",
  cropImage: ".uno:Crop",
  rotateLeft: ".uno:RotateLeft",
  rotateRight: ".uno:RotateRight",
  rotate180: ".uno:Rotate180",
  rotateReset: ".uno:RotateReset",
  flipHorizontal: ".uno:FlipHorizontal",
  flipVertical: ".uno:FlipVertical",
  changePicture: ".uno:ChangePicture",
  graphicSizeCheck: ".uno:GraphicSizeCheck",
  graphicDialog: ".uno:GraphicDialog",
} as const;

/** Native image commands implemented by Writer's editing view and graphic shell. */
export const writerGraphicCapabilities = {
  ".uno:InsertGraphic": "CAP-0112",
  ".uno:Crop": "CAP-0112",
  ".uno:RotateLeft": "CAP-0112",
  ".uno:RotateRight": "CAP-0112",
  ".uno:Rotate180": "CAP-0112",
  ".uno:RotateReset": "CAP-0112",
  ".uno:FlipHorizontal": "CAP-0112",
  ".uno:FlipVertical": "CAP-0112",
  ".uno:ChangePicture": "CAP-0112",
  ".uno:GraphicSizeCheck": "CAP-0112",
  ".uno:GraphicDialog": "CAP-0112",
} as const;
