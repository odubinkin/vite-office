/** @fileoverview Shared resource-driven Sfx command controls for browser toolbars. */

import { useMemo, type ComponentType, type ReactNode } from "react";

import { type BrowserCommandSurfaceProps, useBrowserCommandPresentation } from "./command-surface";
import { normalizeToolbarItems } from "./toolbar-resource";

/** Minimal icon contract used by command buttons without coupling to an icon package. */
export type CommandIcon = ComponentType<Readonly<{ "aria-hidden"?: boolean; size?: number }>>;

/** Resource fields required by a toolbar control. */
export interface ToolbarCommandResource {
  readonly label: string;
  readonly semantics: "action" | "check" | "radio";
  readonly shortcuts?: readonly string[];
}

/** Resource placement rendered by the generic toolbar. */
export type CommandToolbarPlacement =
  | Readonly<{ commandId: string; kind: "command" }>
  | Readonly<{ kind: "separator" }>
  | Readonly<{ kind: "command-select" | "font-select" | "font-size-select" | "color-select" }>;

/** Inputs for one bindings-backed command button. */
export interface CommandButtonProps extends BrowserCommandSurfaceProps {
  readonly className?: string;
  readonly commandId: string;
  readonly content?: ReactNode;
  readonly getCommandResource: (commandUrl: string) => ToolbarCommandResource;
  readonly icon?: CommandIcon;
}

/** Renders one command whose execution and state both come from the active Sfx frame. @param props - Command control inputs. @returns Accessible command button retaining unavailable source placements. */
export function CommandButton({
  commandId,
  commandSource,
  className,
  content,
  getCommandResource,
  icon: Icon,
  resolveArguments,
}: CommandButtonProps): React.JSX.Element {
  const presentation = useBrowserCommandPresentation(commandSource, commandId, getCommandResource);
  const resource = presentation.resource;
  const pressed = !presentation.checkable
    ? undefined
    : presentation.mixed
      ? "mixed"
      : presentation.checked;
  return (
    <button
      aria-label={resource.label}
      aria-keyshortcuts={resource.shortcuts?.[0]}
      aria-pressed={pressed}
      className={
        className ??
        "grid size-7 shrink-0 place-items-center rounded-md text-sm font-bold text-slate-700 transition hover:bg-indigo-50 hover:text-indigo-800 disabled:cursor-not-allowed disabled:opacity-50 data-[active=true]:bg-indigo-100 data-[active=true]:text-indigo-900"
      }
      data-active={pressed}
      disabled={!presentation.enabled}
      onMouseDown={
        /** Keep a document text selection focused while pressing a docked tool. @param event - Toolbox press. @returns Nothing. */ (
          event,
        ) => {
          const button = event.currentTarget;
          const active = button.ownerDocument.activeElement;
          if (
            event.button === 0 &&
            active?.closest("[data-office-retain-editor-focus]") &&
            button.closest('[role="toolbar"]')
          )
            event.preventDefault();
        }
      }
      onClick={
        /** Dispatches through the same Sfx source that supplied state. @returns Nothing. */ () =>
          commandSource.Execute(commandId, resolveArguments(commandId))
      }
      data-office-tooltip={presentation.error ?? resource.label}
      type="button"
    >
      {content ?? (Icon === undefined ? resource.label : <Icon aria-hidden={true} size={16} />)}
    </button>
  );
}

/** Inputs for a sequence of generated toolbar placements. */
export interface CommandToolbarItemsProps<
  Placement extends CommandToolbarPlacement = CommandToolbarPlacement,
> extends BrowserCommandSurfaceProps {
  readonly buttonClassName?: string;
  readonly getCommandResource: (commandUrl: string) => ToolbarCommandResource;
  readonly getButtonContent?: (commandUrl: string) => ReactNode;
  readonly icons?: ReadonlyMap<string, CommandIcon>;
  readonly hideUnregistered?: boolean;
  readonly items: readonly Placement[];
  readonly renderCommandItem?: (
    item: Extract<Placement, { kind: "command" }>,
    index: number,
  ) => ReactNode;
  readonly renderSpecialItem?: (
    item: Exclude<Placement, { kind: "command" | "separator" }>,
    index: number,
  ) => ReactNode;
}

/** Renders commands and separators in generated resource order. @param props - Toolbar resource inputs. @returns Toolbar item fragment. */
export function CommandToolbarItems<
  Placement extends CommandToolbarPlacement = CommandToolbarPlacement,
>({
  commandSource,
  buttonClassName,
  getCommandResource,
  getButtonContent,
  hideUnregistered = false,
  icons,
  items,
  renderSpecialItem,
  renderCommandItem,
  resolveArguments,
}: CommandToolbarItemsProps<Placement>): React.JSX.Element {
  const visibleItems = useMemo(
    /** Filters a fixed command surface once per resource and frame pair. @returns Visible placements. */ () =>
      hideUnregistered
        ? normalizeToolbarItems(
            items.filter(
              /** Keeps controls without a slot and all connected commands. @param item - Placement. @returns Whether visible. */ (
                item,
              ) =>
                !("commandId" in item) ||
                typeof item.commandId !== "string" ||
                commandSource.QueryCommand(item.commandId) !== undefined,
            ),
          )
        : items,
    [commandSource, hideUnregistered, items],
  );
  return (
    <>
      {visibleItems.map(
        /** Projects one generated placement. @param item - Toolbar placement. @param index - Resource index. @returns Rendered toolbar node. */ (
          item,
          index,
        ) => {
          if (item.kind === "separator")
            return (
              <span
                aria-hidden="true"
                className="mx-0.5 h-5 border-l border-slate-200"
                key={`separator-${index}`}
              />
            );
          if (item.kind !== "command")
            return (
              renderSpecialItem?.(
                item as Exclude<Placement, { kind: "command" | "separator" }>,
                index,
              ) ?? null
            );
          const custom = renderCommandItem?.(
            item as Extract<Placement, { kind: "command" }>,
            index,
          );
          if (custom !== undefined) return custom;
          const content = getButtonContent?.(item.commandId);
          const icon = icons?.get(item.commandId);
          return (
            <CommandButton
              commandId={item.commandId}
              commandSource={commandSource}
              {...(buttonClassName === undefined ? {} : { className: buttonClassName })}
              {...(content === undefined ? {} : { content })}
              getCommandResource={getCommandResource}
              {...(icon === undefined ? {} : { icon })}
              key={item.commandId}
              resolveArguments={resolveArguments}
            />
          );
        },
      )}
    </>
  );
}
