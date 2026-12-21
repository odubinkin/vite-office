/** @fileoverview Checks availability of all conditional icon resources in the browser renderer. */
import { render } from "@testing-library/react";
import { expect, it } from "vitest";
import { ScIconSetFormat, ScIconSetType } from "../../inc/colorscale";
import { ScConditionMode } from "../../inc/conditio";
import { ScCellIconSet } from "./ScCellIconSet";

it("resolves every native icon set entry to a bundled bitmap", /** Exercises each type and threshold and accounts for shared bitmap aliases. @returns Nothing. */ () => {
  const resources = new Map<string, string>();
  const view = render(<></>);
  try {
    for (const type of Object.values(ScIconSetType)) {
      if (typeof type !== "number") continue;
      for (let index = 0; index < ScIconSetFormat.getIconSetElements(type); index++) {
        view.rerender(
          <ScCellIconSet
            info={{
              eIconSetType: type,
              nIconIndex: index,
              mbShowValue: true,
              mnHeight: 240,
              eConditionMode: ScConditionMode.Equal,
            }}
          />,
        );
        const image = view.container.querySelector("img");
        const name = image?.dataset.calcConditionalIcon;
        if (!name || !image?.src)
          throw new Error("Missing bitmap for " + ScIconSetType[type] + " at " + index);
        expect(image.style.height).toBe("16px");
        if (resources.has(name)) expect(image.src).toBe(resources.get(name));
        resources.set(name, image.src);
      }
    }
    expect(resources.size).toBe(56);
  } finally {
    view.unmount();
  }
});
