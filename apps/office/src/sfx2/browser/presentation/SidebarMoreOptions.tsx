/** @fileoverview Native panel.ui More Options button with a panel-specific command binding. */
import { Ellipsis } from "lucide-react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import {
  CommandButton,
  type CommandButtonProps,
} from "../../../framework/browser/presentation/CommandToolbar";

/** Keeps the panel title toolbox independent of the command's menu label and image.
 * @param props - Existing panel slot, resources and dispatcher.
 * @returns Localized title button.
 */
export function SidebarMoreOptions(
  props: Pick<
    CommandButtonProps,
    "commandId" | "commandSource" | "resolveArguments" | "getCommandResource"
  >,
) {
  const localization = useBrowserLocalization();
  return (
    <CommandButton
      {...props}
      icon={Ellipsis}
      getCommandResource={
        /** Preserves the original command semantics. @param url - Panel command. @returns Title bar resource. */
        (url) => ({
          ...props.getCommandResource(url),
          label: localization.GetText("sidebar.panel.more-options", "More Options"),
        })
      }
    />
  );
}
