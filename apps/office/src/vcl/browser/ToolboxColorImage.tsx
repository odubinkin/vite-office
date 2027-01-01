/** @fileoverview Small square toolbox image with the active paint color. */
import type { ReactNode } from "react";

/** Paints the lower quarter in a vertical flex slot, as in ToolboxButtonColorUpdaterBase. @param props - Image parts. @param props.color - Current tool color. @param props.children - Small command image. @returns Clipped glyph and swatch. */
export function ToolboxColorImage({
  color,
  children,
}: {
  color: string;
  children: ReactNode;
}): React.JSX.Element {
  return (
    <>
      <span className="shrink-0" style={{ clipPath: "inset(0 0 25%)" }}>
        {children}
      </span>
      <span
        aria-hidden="true"
        data-office-color={color}
        className="shrink-0"
        style={{
          width: 16,
          height: 4,
          marginTop: -4,
          backgroundColor: color,
          border: color === "transparent" ? "1px solid GrayText" : undefined,
        }}
      />
    </>
  );
}
