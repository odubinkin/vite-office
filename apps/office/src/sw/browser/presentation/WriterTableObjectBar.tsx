/** @fileoverview Renders the consumed contextual Writer table toolbar through actual Sfx bindings. */
import {
  Trash2,
  LockKeyhole,
  LockKeyholeOpen,
  ListOrdered,
  ArrowUpToLine,
  ArrowDownToLine,
  ArrowLeftToLine,
  ArrowRightToLine,
  Square,
  Table2,
  TableProperties,
  AlignStartVertical,
  AlignCenterVertical,
  AlignEndVertical,
  FunctionSquare,
  Sigma,
  Captions,
  Combine,
  Split,
  Rows2,
  Columns2,
  PaintBucket,
} from "lucide-react";
import {
  CommandToolbarItems,
  type CommandIcon,
} from "../../../framework/browser/presentation/CommandToolbar";
import type { SfxObjectShell } from "../../../sfx2/source/doc/objsh";
import {
  useBrowserCommandState,
  type BrowserCommandSurfaceProps,
} from "../../../framework/browser/presentation/command-surface";
import { officeCommandIcons } from "../../../framework/browser/presentation/office-command-icons";
import { officeToolbarButtonClassName } from "../../../framework/browser/presentation/office-control-styles";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import { ColorSelect } from "../../../svx/browser/tbxctrls/ColorSelect";
import { SvxColorItem } from "../../../editeng/inc/colritem";
import { COL_DEFAULT_HIGHLIGHT } from "../../../svx/inc/xdef";
import { SID_TABLE_CELL_BACKGROUND_COLOR } from "../../../svx/inc/svxids";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { writerTableObjectBarItems } from "../../uiconfig/swriter/toolbar/tableobjectbar";
import { selectWriterCommandResource } from "./writer-command-presentation";

const icons = new Map<string, CommandIcon>([
  ...officeCommandIcons,
  [".uno:InsertRowsBefore", ArrowUpToLine],
  [".uno:InsertRowsAfter", ArrowDownToLine],
  [".uno:InsertColumnsBefore", ArrowLeftToLine],
  [".uno:InsertColumnsAfter", ArrowRightToLine],
  [".uno:DeleteTable", Trash2],
  [".uno:TableNumberFormatDialog", ListOrdered],
  [".uno:Protect", LockKeyhole],
  [".uno:UnsetCellsReadOnly", LockKeyholeOpen],
  [".uno:DeleteRows", Rows2],
  [".uno:DeleteColumns", Columns2],
  [".uno:EntireCell", Square],
  [".uno:SelectTable", Table2],
  [".uno:TableDialog", TableProperties],
  [".uno:InsertFormula", FunctionSquare],
  [".uno:AutoSum", Sigma],
  [".uno:InsertCaptionDialog", Captions],
  [".uno:MergeCells", Combine],
  [".uno:SplitCell", Split],
  [".uno:CellVertTop", AlignStartVertical],
  [".uno:CellVertCenter", AlignCenterVertical],
  [".uno:CellVertBottom", AlignEndVertical],
]);

/** Projects source placements without retaining document state in React. @param props - Actual frame command ports. @returns Contextual toolbar items. */
export function WriterTableObjectBar({
  objectShell,
  ...props
}: BrowserCommandSurfaceProps & { objectShell: SfxObjectShell }): React.JSX.Element {
  const localization = useBrowserLocalization();
  return (
    <CommandToolbarItems
      {...props}
      items={writerTableObjectBarItems}
      buttonClassName={officeToolbarButtonClassName}
      icons={icons}
      renderCommandItem={
        /** Binds the split palette at the original resource position. @param item - Native toolbar placement. @returns Special control or default rendering. */
        (item) =>
          item.commandId === WRITER_COMMAND_IDS.tableCellBackgroundColor ? (
            <TableCellBackgroundButton {...props} objectShell={objectShell} key={item.commandId} />
          ) : undefined
      }
      getCommandResource={
        /** Localizes original generated resources. @param id - Slot URL. @returns Resource. */
        (id) => selectWriterCommandResource(localization, id)
      }
    />
  );
}

/** Binds the native toolbar palette to the table-cell color slot. @param props - Native dispatch and document color owner. @returns Split color control. */
function TableCellBackgroundButton({
  commandSource,
  objectShell,
}: BrowserCommandSurfaceProps & { objectShell: SfxObjectShell }): React.JSX.Element {
  const id = WRITER_COMMAND_IDS.tableCellBackgroundColor;
  const localization = useBrowserLocalization();
  const state = useBrowserCommandState(commandSource, id);
  const slot = SID_TABLE_CELL_BACKGROUND_COLOR;
  return (
    <ColorSelect
      objectShell={objectShell}
      label={selectWriterCommandResource(localization, id).label}
      slotId={slot}
      value={state.value}
      enabled={state.enabled}
      icon={<PaintBucket size={16} aria-hidden="true" />}
      onSelect={
        /** Dispatches the complete selected palette item. @param item - Actual color item. @returns Nothing. */
        (item) => {
          commandSource.Execute(id, [item]);
        }
      }
      onApply={
        /** Reapplies the last toolbox color. @returns Nothing. */ () => {
          const recent = objectShell.GetRecentColor(slot);
          try {
            commandSource.Execute(id, [
              new SvxColorItem(recent?.m_aColor ?? COL_DEFAULT_HIGHLIGHT, slot),
            ]);
          } finally {
            recent?.Dispose();
          }
        }
      }
    />
  );
}
