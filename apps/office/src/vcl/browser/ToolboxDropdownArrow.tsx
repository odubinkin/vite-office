/** @fileoverview Browser drawing of VCL's horizontal ImplDrawDropdownArrow. */

/** Draws the filled triangle in the 11 pixel toolbox dropdown with two pixel margins. @returns Decorative arrow. */
export function ToolboxDropdownArrow() {
  return (
    <svg aria-hidden="true" width="7" height="4" viewBox="0 0 7 4" fill="currentColor">
      <path d="M0 0 4 4 7 0Z" />
    </svg>
  );
}
