/** @fileoverview Renders the consumed contextual Writer table toolbar through actual Sfx bindings. */
import { formattingCommandIcons } from "../../../framework/browser/presentation/formatting-command-icons";
import { CommandToolbarItems } from "../../../framework/browser/presentation/CommandToolbar";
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

const CellBackgroundIcon = formattingCommandIcons[".uno:TableCellBackgroundColor"];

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
      icons={officeCommandIcons}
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
      icon={<CellBackgroundIcon />}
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
