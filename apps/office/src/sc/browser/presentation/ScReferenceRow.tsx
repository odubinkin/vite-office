/** @fileoverview Calc RefEdit and RefButton activation for a single collapsible reference field. */
import { useRef, type ReactNode } from "react";
import { ChevronDown, ChevronUp } from "lucide-react";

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
        <button
          type="button"
          className="office-dialog-secondary col-start-[-2] row-start-1 inline-flex size-10 shrink-0 items-center justify-center !p-0"
          aria-label={label}
          aria-expanded={!collapsed}
          title={label}
          disabled={disabled}
          onClick={toggle}
        >
          {collapsed ? <ChevronDown size={16} /> : <ChevronUp size={16} />}
        </button>
      )}
    </div>
  );
}
