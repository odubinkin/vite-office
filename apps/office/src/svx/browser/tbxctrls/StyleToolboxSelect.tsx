/** @fileoverview SvxStyleBox controller acceptance and saved-value focus contracts from pinned tbcontrl.cxx. */
import commandImage from "../../../icon-themes/colibre_svg/cmd/sc_styleapply.svg";
import type { ReactNode } from "react";
import { ComboBox } from "../../../vcl/browser/ComboBox";
import type { StyleToolboxEntry } from "./style-toolbox-control";

/** Original frame-owned style pool lookup and dispatch ports. */
export interface StyleToolboxSelectProps {
  readonly moreStyles?: { readonly label: string; readonly show: () => void };
  readonly popupWidth?: number;
  readonly options: readonly StyleToolboxEntry[];
  readonly value: string;
  readonly enabled: boolean;
  readonly label: string;
  readonly getLabel: (style: StyleToolboxEntry) => string;
  readonly applyStyle: (style: StyleToolboxEntry) => void;
  readonly acceptName: (name: string) => void;
  readonly focusDocument?: () => void;
  readonly inSidebar?: boolean;
  readonly renderItem?: (style: StyleToolboxEntry, selected: boolean) => ReactNode;
}

/** Resolves actual style identities before dispatch while the shared widget owns only text and travel. @param props - Actual pool projection and frame controller ports. @returns Style combo. */
export function StyleToolboxSelect(props: StyleToolboxSelectProps): React.JSX.Element {
  const current = props.options.find(
    /** Resolves the actual document style identity. @param entry - Pool row. @returns Match. */
    (entry) => entry.id === props.value,
  );
  const more = props.moreStyles;
  const rows = more ? [...props.options, more] : props.options;
  return (
    <ComboBox
      completeEntry
      commandImage={commandImage}
      {...(props.popupWidth === undefined ? {} : { popupWidth: props.popupWidth })}
      resetKey={props.options}
      options={rows}
      value={current === undefined ? "" : props.getLabel(current)}
      enabled={props.enabled}
      label={props.label}
      getText={
        /** Resolves the command caption without creating a pool entry. @param row - Style or action. @returns Accessible text. */ (
          row,
        ) => ("show" in row ? row.label : props.getLabel(row))
      }
      getId={
        /** Supplies native identity independently of translated display text. @param entry - Pool row. @returns Identity. */
        (entry) => ("show" in entry ? "more" : "style:" + entry.id)
      }
      renderItem={
        /** Only real styles use the document preview. @param row - Visible row. @param selected - Current list selection. @returns Row content. */ (
          row,
          selected,
        ) =>
          "show" in row
            ? row.label
            : props.renderItem
              ? props.renderItem(row, selected)
              : props.getLabel(row)
      }
      onAccept={
        /** Releases focus before dispatch, preserving raw names for creation. @param text - Accepted text. @param release - Whether controller focus release is requested. @param row - Explicitly accepted row. @returns Nothing. */
        (text, release, row) => {
          if (release) props.focusDocument?.();
          if (row && "show" in row) {
            // SvxStyleBox posts ShowMoreHdl after popup dismissal and focus release.
            queueMicrotask(row.show);
            return;
          }
          const entry =
            row ??
            props.options.find(
              /** Translates visible names to real pool identities. @param style - Pool row. @returns Match. */
              (style) => props.getLabel(style) === text,
            );
          if (entry !== undefined) props.applyStyle(entry);
          else props.acceptName(text);
        }
      }
      onCancel={
        /** Sidebar Escape belongs to its deck; toolbar cancellation releases document focus. @returns Whether the key was consumed. */
        () => {
          if (props.inSidebar) return false;
          props.focusDocument?.();
          return true;
        }
      }
    />
  );
}
