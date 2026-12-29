/** @fileoverview Defines presentation-free Writer UI placement records corresponding to LibreOffice resources. */
/** Places one executable command. */
export interface WriterCommandPlacement {
  readonly commandId: string;
  readonly kind: "command";
  readonly mnemonic?: string | undefined;
  readonly label?: string;
  readonly showsDialog?: boolean;
}

/** Places a labelled nested menu. */
export interface WriterSubmenuPlacement {
  readonly commandId?: string;
  readonly id: string;
  readonly items: readonly WriterMenuItemPlacement[];
  readonly kind: "submenu";
  readonly mnemonic?: string | undefined;
  readonly label: string;
}

/** Separates adjacent command groups. */
export interface WriterSeparatorPlacement {
  readonly kind: "separator";
}

/** All supported declarative menu item shapes. */
export type WriterMenuItemPlacement =
  WriterCommandPlacement | WriterSeparatorPlacement | WriterSubmenuPlacement;

/** Declares one top-level menu and its ordered items. */
export interface WriterMenuPlacement {
  readonly id: string;
  readonly items: readonly WriterMenuItemPlacement[];
  readonly mnemonic?: string | undefined;
  readonly label: string;
}

/** All supported declarative toolbar item shapes. */
export type WriterToolbarItemPlacement =
  | WriterCommandPlacement
  | WriterSeparatorPlacement
  | Readonly<{ kind: "command-select"; label: string; options: readonly string[] }>
  | Readonly<{ commandId: string; kind: "font-select"; label: string }>
  | Readonly<{ commandId: string; kind: "font-size-select"; label: string }>;

/** Retains Writer resource API over the shared office placement normalizer. */
export { normalizeToolbarItems as normalizeWriterToolbarItems } from "../../../framework/browser/presentation/toolbar-resource";
