/** @fileoverview Calc RefEdit and RefButton activation for a single collapsible reference field. */
import { useRef, type ReactNode, type ComponentProps } from "react";
import { glyph } from "../../../framework/browser/presentation/colibre-icon";
import shrink from "../../../icon-themes/colibre_svg/formula/res/refinp1.svg";
import expand from "../../../icon-themes/colibre_svg/formula/res/refinp2.svg";

const Shrink = glyph(shrink);
const Expand = glyph(expand);

/** Mirrors RefButton::SetStartImage and SetEndImage while keeping the field name on the button. @param props - Reference control and current picker state. @param props.collapsed - Whether only the reference field remains visible. @returns Button with its native image. */
export function ScReferenceButton({
  collapsed,
  ...props
}: Omit<ComponentProps<"button">, "children" | "type"> & { readonly collapsed: boolean }) {
  return (
    <button {...props} type="button" title={collapsed ? "Expand" : "Shrink"}>
      {collapsed ? <Expand /> : <Shrink />}
    </button>
  );
}

/** One labeled reference editor and its optional picker button. */
interface Props {
  readonly children: ReactNode;
  readonly collapsed: boolean;
  readonly label: string | undefined;
  readonly disabled?: boolean;
  readonly onCollapse: (collapsed: boolean) => void;
}

/** Mirrors ScFormulaReferenceHelper::ActivateHdl for both the entry and its button. @param props - Current picker state and labeled input. @returns Reference control pair. */
export function ScReferenceRow({ children, collapsed, label, disabled, onCollapse }: Props) {
  const row = useRef<HTMLDivElement>(null);

  /** Gives the reference field ownership before changing the dialog layout. @returns Nothing. */
  function toggle(): void {
    row.current?.querySelector("input")?.focus();
    onCollapse(!collapsed);
  }

  return (
    <div
      ref={row}
      className="flex items-end gap-2 has-[select]:grid has-[select]:grid-cols-[minmax(0,1fr)_auto] sm:has-[select]:grid-cols-[minmax(0,1fr)_10rem_auto]"
      onKeyDown={
        /** Completes only the collapsed picker, leaving the parent draft open. @param event - RefEdit or RefButton key. @returns Nothing. */
        (event) => {
          if (!collapsed || (event.key !== "Enter" && event.key !== "Escape")) return;
          event.preventDefault();
          event.stopPropagation();
          toggle();
        }
      }
    >
      {children}
      {label && (
        <ScReferenceButton
          collapsed={collapsed}
          className="office-dialog-secondary col-start-[-2] row-start-1 inline-flex size-10 shrink-0 items-center justify-center !p-0"
          aria-label={label}
          aria-expanded={!collapsed}
          disabled={disabled}
          onClick={toggle}
        />
      )}
    </div>
  );
}
