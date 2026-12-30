/** @fileoverview Browser text/spin presentation of the actual weld metric parser and normalized numeric owner. */
import {
  useLayoutEffect,
  useRef,
  useState,
  useSyncExternalStore,
  type InputHTMLAttributes,
} from "react";
import { SpinArrows } from "./SpinArrows";
import { MetricSpinBinding, type MetricSpinConfiguration } from "./metric-spin-binding";
import { FieldUnit } from "../../../tools/inc/fldunit";
import {
  getSystemDecimalSeparator,
  getSystemDecimalSeparatorAlternate,
} from "../../../unotools/source/misc/syslocale";

/** Physical twip binding;the browser adapter retains editable text and the actual native numeric owner. */
export interface MetricSpinButtonProps extends Omit<
  InputHTMLAttributes<HTMLInputElement>,
  "value" | "defaultValue" | "onChange" | "min" | "max" | "step"
> {
  readonly value: number | undefined;
  readonly onValueChange: (value: number) => void;
  /** With a UI adjustment, bounds and values use the scaled display unit. */
  readonly adjustment?: MetricSpinConfiguration["adjustment"];
  readonly unit?: FieldUnit;
  readonly minimum?: number;
  readonly maximum?: number;
  /** Native page Reset/assignment identity;ordinary twip notifications do not reset normalized input. */
  readonly resetKey?: unknown;
  readonly sidebar?: boolean;
  /** Use VCL FormattedField stepping and endpoints. */
  readonly formatted?: boolean;
}

/** Presents native unit suffix entry without rounding untouched physical values back into the document. @param props - Twip binding,display unit and native bounds. @returns Metric entry. */
export function MetricSpinButton({
  value,
  onValueChange,
  unit = FieldUnit.CM,
  minimum = 0,
  maximum = 2147483647,
  sidebar = false,
  formatted = sidebar,
  resetKey,
  adjustment,
  disabled = false,
  onBlur,
  onKeyDown,
  ...attributes
}: MetricSpinButtonProps): React.JSX.Element {
  const decimal = getSystemDecimalSeparator(),
    alternate = getSystemDecimalSeparatorAlternate();
  const input = useRef<HTMLInputElement>(null);
  const [binding] = useState(
    /** Creates the native owner once for this mounted entry. @returns Binding. */ () =>
      new MetricSpinBinding({
        value,
        unit,
        minimum,
        maximum,
        decimal,
        alternate,
        resetKey,
        adjustment,
      }),
  );
  useLayoutEffect(
    /** Applies genuine native parent assignments before paint;feedback keeps normalized precision. @returns Nothing. */ () => {
      binding.Update({ value, unit, minimum, maximum, decimal, alternate, resetKey, adjustment });
    },
    [binding, value, unit, minimum, maximum, decimal, alternate, resetKey, adjustment],
  );
  const inactive = disabled || Boolean(attributes.readOnly);
  const snapshot = useSyncExternalStore(
    binding.Subscribe,
    binding.GetSnapshot,
    binding.GetSnapshot,
  );
  return (
    <span className="inline-flex min-w-0 items-stretch">
      <input
        ref={input}
        disabled={disabled}
        {...attributes}
        type="text"
        role="spinbutton"
        inputMode="decimal"
        aria-valuemin={snapshot.minimum}
        aria-valuemax={snapshot.maximum}
        aria-valuenow={snapshot.value}
        aria-valuetext={snapshot.text}
        value={snapshot.text}
        onChange={
          /** Retains incomplete input and forwards only parsed values. @param event - Text edit. @returns Nothing. */ (
            event,
          ) => {
            const result = binding.SetText(event.target.value);
            if (result !== undefined) onValueChange(result);
          }
        }
        onBlur={
          /** Restores native formatting without rewriting untouched geometry. @param event - Focus departure. @returns Nothing. */ (
            event,
          ) => {
            binding.CommitText();
            onBlur?.(event);
          }
        }
        onKeyDown={
          /** Applies native configured step and page increments;other keys remain owned by the dialog. @param event - Key event. @returns Nothing. */ (
            event,
          ) => {
            onKeyDown?.(event);
            if (
              event.defaultPrevented ||
              inactive ||
              event.nativeEvent.isComposing ||
              event.ctrlKey ||
              event.shiftKey ||
              event.altKey ||
              event.metaKey
            )
              return;
            const key = event.key;
            if (!["ArrowUp", "ArrowDown", "PageUp", "PageDown"].includes(key)) return;
            event.preventDefault();
            onValueChange(
              binding.Step(
                key === "ArrowDown" || key === "PageDown" ? -1 : 1,
                key === "PageUp" || key === "PageDown",
                formatted,
              ),
            );
          }
        }
      />
      <SpinArrows
        input={input}
        label={attributes["aria-label"] ?? "value"}
        disableUp={inactive || snapshot.value === undefined || snapshot.value >= snapshot.maximum}
        disableDown={inactive || snapshot.value === undefined || snapshot.value <= snapshot.minimum}
        step={
          /** Applies the native normalized step. @param direction - Spin direction. @returns Nothing. */ (
            direction,
          ) => onValueChange(binding.Step(direction, false, formatted))
        }
      />
    </span>
  );
}
