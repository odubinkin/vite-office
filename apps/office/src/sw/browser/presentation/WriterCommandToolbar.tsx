/** @fileoverview Renders the pinned standard toolbar subset from declarative command placements. */
import { commandQuickHelp } from "../../../framework/browser/presentation/toolbar-resource";
import { WriterTableInsertControl } from "./WriterTableInsertControl";
import {
  getWriterPopupMenuPlacements,
  WRITER_COMMAND_IDS,
} from "../../uiconfig/swriter/menubar/menubar-commands";
import { writerStandardBarItems } from "../../uiconfig/swriter/toolbar/standardbar";
import { selectWriterCommandResource } from "./writer-command-presentation";
import { useState } from "react";
import { ToolboxDropdownArrow } from "../../../vcl/browser/ToolboxDropdownArrow";
import { CommandPopupMenu } from "../../../framework/browser/presentation/CommandPopupMenu";
import { CommandToolbarItems } from "../../../framework/browser/presentation/CommandToolbar";
import {
  officeCommandIcons,
  standardCommandIcons,
} from "../../../framework/browser/presentation/office-command-icons";
import {
  useBrowserCommandState,
  type BrowserCommandSurfaceProps,
} from "../../../framework/browser/presentation/command-surface";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";

const InsertFieldIcon = standardCommandIcons[".uno:InsertFieldCtrl"];

const tableIndex = writerStandardBarItems.findIndex(
  /** Finds Insert Table in pinned order. @param item - Toolbar placement. @returns Match. */ (
    item,
  ) => item.kind === "command" && item.commandId === WRITER_COMMAND_IDS.insertTable,
);
const beforeTable = writerStandardBarItems.slice(0, tableIndex);
const afterTable = writerStandardBarItems.slice(tableIndex + 1);

const fieldItems = getWriterPopupMenuPlacements("insertfield") ?? [];

/** Opens the same resource menu as Insert → Field at its native toolbar placement. @param props - Current bindings and resource lookup. @returns Drop-down-only control. */
function WriterFieldToolbarControl({
  commandSource,
  resolveArguments,
  getCommandResource,
}: BrowserCommandSurfaceProps & {
  readonly getCommandResource: (
    commandUrl: string,
  ) => ReturnType<typeof selectWriterCommandResource>;
}): React.JSX.Element {
  const [position, setPosition] = useState<{ x: number; y: number }>();
  const state = useBrowserCommandState(commandSource, WRITER_COMMAND_IDS.insertDateField);
  const field = getCommandResource(WRITER_COMMAND_IDS.insertFieldCtrl);
  const label = field.label;
  return (
    <>
      <button
        type="button"
        aria-label={label}
        aria-haspopup="menu"
        aria-expanded={position !== undefined}
        disabled={!state.enabled}
        data-office-tooltip={commandQuickHelp(field)}
        className="flex h-7 shrink-0 items-center gap-1 rounded-md px-1.5 text-slate-700 hover:bg-indigo-50 hover:text-indigo-800 disabled:opacity-50"
        onClick={
          /** Places the resource popup below its controlling tool. @param event - Button activation. @returns Nothing. */ (
            event,
          ) => {
            const bounds = event.currentTarget.getBoundingClientRect();
            setPosition({ x: bounds.left, y: bounds.bottom });
          }
        }
      >
        <InsertFieldIcon aria-hidden size={16} />
        <ToolboxDropdownArrow />
      </button>
      {position && (
        <CommandPopupMenu
          ariaLabel={label}
          commandSource={commandSource}
          getCommandResource={getCommandResource}
          items={fieldItems}
          position={position}
          resolveArguments={resolveArguments}
          onClose={
            /** Releases the native pop-up's toolbar owner. @returns Nothing. */ () =>
              setPosition(undefined)
          }
        />
      )}
    </>
  );
}

/** Browser-only insertion action occupying the native Insert Table placement. */
interface WriterCommandToolbarProps extends BrowserCommandSurfaceProps {
  readonly onInsertTable: (columns: number, rows: number) => void;
  readonly onTableMoreOptions: () => void;
}

/** Renders a standard toolbar from descriptor-backed resource items. @param props - Shared command surface. @returns Toolbar item fragment. */
export function WriterCommandToolbar({
  commandSource,
  onInsertTable,
  onTableMoreOptions,
  resolveArguments,
}: WriterCommandToolbarProps): React.JSX.Element {
  const localization = useBrowserLocalization();
  /** Localizes one generated toolbar resource. @param commandUrl - Command URL. @returns Localized resource. */
  function getCommandResource(commandUrl: string) {
    return selectWriterCommandResource(localization, commandUrl);
  }
  const common = { commandSource, getCommandResource, icons: officeCommandIcons, resolveArguments };
  return (
    <>
      <CommandToolbarItems {...common} items={beforeTable} />
      <WriterTableInsertControl
        quickHelp={commandQuickHelp(getCommandResource(WRITER_COMMAND_IDS.insertTable))}
        onInsert={onInsertTable}
        onMoreOptions={onTableMoreOptions}
      />
      <CommandToolbarItems
        {...common}
        items={afterTable}
        renderCommandItem={
          /** Gives the pinned Field placement its dropdown-only controller. @param item - Original toolbar placement. @returns Custom control when applicable. */ (
            item,
          ) =>
            item.commandId === WRITER_COMMAND_IDS.insertFieldCtrl ? (
              <WriterFieldToolbarControl {...common} key={item.commandId} />
            ) : undefined
        }
      />
    </>
  );
}
