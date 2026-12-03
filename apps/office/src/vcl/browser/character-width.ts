/** @fileoverview Uses browser glyph layout and a horizontal transform for original character width scaling. */

/** Scales glyphs and adjusts their inline advance after browser font layout. @param run - The single text layer. @param percent - Original horizontal scale. @returns Observer cleanup if needed. */
export function bindCharacterWidth(run: HTMLElement, percent: number): (() => void) | undefined {
  if (percent === 100) return undefined;
  const ratio = percent / 100;
  run.style.display = "inline-block";
  run.style.transform = `scaleX(${ratio})`;
  /** Keeps the advance in sync with the actual laid-out browser run. @returns Nothing. */
  function update(): void {
    const rtl = getComputedStyle(run).direction === "rtl";
    run.style.transformOrigin = rtl ? "right center" : "left center";
    run.style.marginInlineEnd = `${run.offsetWidth * (ratio - 1)}px`;
  }
  update();
  if (typeof ResizeObserver === "undefined") return undefined;
  const observer = new ResizeObserver(update);
  observer.observe(run);
  return /** Stops measuring the removed browser run. @returns Nothing. */ () =>
    observer.disconnect();
}
