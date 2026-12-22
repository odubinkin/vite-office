/** @fileoverview Shared palette recent-color/default/disabled contracts and native browser color binding. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { expect, it, vi } from "vitest";
import { getToolboxColor, setToolboxColor } from "./palette-manager";
import { ColorControl } from "./ColorControl";
import { ColorSelect } from "./ColorSelect";
import { createBrowserColorItem } from "./color-item";
import { SfxObjectShell, createDocument } from "../../../sfx2/source/doc/objsh";
import { Color, ColorAlpha, COL_AUTO, COL_TRANSPARENT } from "../../../tools/inc/color";
import { browserColor } from "../../../vcl/browser/color";
import { NamedColor } from "../../../sfx2/inc/namedcolor";
import { unicode, text } from "../../../i18nlangtag/source/isolang/isolang.tables";
it("retains the native twelve-entry recent bound and RGB equality in the actual Writer palette", /** Tests visible widget choices and resulting recent controls. @returns Nothing. */ () => {
  const onColor = vi.fn(),
    props = {
      label: "Font Color",
      property: "color" as const,
      value: "#000000",
      fallback: "#000000",
      disabled: false,
      onColor,
    },
    mounted = render(<ColorControl {...props} />);
  const trigger = screen.getByLabelText("Font Color palette");
  expect(trigger.textContent).toBe("");
  expect(trigger.querySelector("svg")).not.toBeNull();
  for (const color of [
    ...Array.from(
      { length: 12 },
      /** Creates distinct RGB input choices. @param unused - Unused array item. @param index - Color position. @returns RGB choice. */ (
        _unused,
        index,
      ) => `#${(index + 1).toString(16).padStart(6, "0")}`,
    ),
    "#abcdef",
  ]) {
    fireEvent.click(screen.getByLabelText("Font Color palette"));
    fireEvent.change(screen.getByLabelText("Font Color custom color"), {
      target: { value: color },
    });
  }
  fireEvent.click(screen.getByLabelText("Font Color palette"));
  expect(screen.getAllByRole("button", { name: /^Font Color recent #/ })).toHaveLength(12);
  expect(screen.queryByRole("button", { name: "Font Color recent #000001" })).toBeNull();
  mounted.rerender(<ColorControl {...props} value="#ABCDEF" />);
  fireEvent.click(screen.getByRole("button", { name: "Font Color" }));
  fireEvent.click(screen.getByLabelText("Font Color palette"));
  expect(screen.getAllByRole("button", { name: /^Font Color recent #/ })).toHaveLength(12);
  expect(screen.queryByRole("button", { name: "Font Color recent #ABCDEF" })).toBeNull();
  expect(screen.getByRole("button", { name: "Font Color recent #abcdef" })).toBeInTheDocument();
  fireEvent.pointerDown(screen.getByLabelText("Font Color palette"));
  expect(screen.getByLabelText("Font Color palette").parentElement).toHaveAttribute("open");
  fireEvent.keyDown(document, { key: "Escape" });
  expect(screen.getByLabelText("Font Color palette").parentElement).not.toHaveAttribute("open");
  fireEvent.click(screen.getByLabelText("Font Color palette"));
  fireEvent.pointerDown(document.body);
  expect(screen.getByLabelText("Font Color palette").parentElement).not.toHaveAttribute("open");
  mounted.rerender(<ColorControl {...props} disabled />);
  fireEvent.click(screen.getByLabelText("Font Color palette"));
  expect(screen.getByLabelText("Font Color palette").parentElement).not.toHaveAttribute("open");
  mounted.unmount();
});
it("uses native document defaults and independent palette item requests", /** Exercises original recent ownership rather than a fake document model. @returns Nothing. */ () => {
  const shell = new SfxObjectShell(
      createDocument({ id: "palette", suiteId: "calc", title: "Palette" }),
      { kind: "untitled", name: "Palette" },
    ),
    onSelect = vi.fn(),
    onApply = vi.fn(),
    mounted = render(
      <ColorSelect
        objectShell={shell}
        slotId={10017}
        label="Font Color"
        value={undefined}
        enabled
        onSelect={onSelect}
        onApply={onApply}
      />,
    );
  const font = shell.GetRecentColor(10017);
  expect(font?.m_aColor.toUInt32()).toBe(0xc9211e);
  if (font === undefined) throw Error("Missing seeded font color");
  expect(text(font.m_aName)).toBe("Dark Red 2");
  font?.Dispose();
  mounted.rerender(
    <ColorSelect
      objectShell={shell}
      slotId={10186}
      label="Background Color"
      value={undefined}
      enabled
      onSelect={onSelect}
      onApply={onApply}
    />,
  );
  const background = shell.GetRecentColor(10186);
  expect(background?.m_aColor.toUInt32()).toBe(0xffff00);
  background?.Dispose();
  fireEvent.click(screen.getByRole("button", { name: "Background Color" }));
  expect(onApply).toHaveBeenCalledTimes(1);
  fireEvent.click(screen.getByLabelText("Background Color palette"));
  fireEvent.change(screen.getByLabelText("Background Color custom color"), {
    target: { value: "#123456" },
  });
  expect(onSelect.mock.calls[0]?.[0].GetValue().toUInt32()).toBe(0x123456);
  const recent = shell.GetRecentColor(10186);
  expect(recent?.m_aColor.toUInt32()).toBe(0x123456);
  recent?.Dispose();
  expect(shell.IsModified()).toBe(false);
  expect(shell.GetContentGeneration()).toBe(0);
  mounted.unmount();
  shell.Dispose();
});
it("keeps actual native sentinels and alpha at the browser boundary", /** Verifies opaque,transparent and partial-alpha channel projection. @returns Nothing. */ () => {
  expect(createBrowserColorItem("auto", 10017).GetValue().equals(COL_AUTO)).toBe(true);
  expect(createBrowserColorItem("transparent", 10186).GetValue().equals(COL_TRANSPARENT)).toBe(
    true,
  );
  expect(createBrowserColorItem("#AbCdEf", 10017).GetValue().toUInt32()).toBe(0xabcdef);
  expect(
    /** Rejects a non-offered lexical value before dispatch. @returns Never. */ () =>
      createBrowserColorItem("red", 10017),
  ).toThrow("RGB24");
  expect(browserColor(COL_TRANSPARENT)).toBe("transparent");
  expect(browserColor(new Color(0x123456))).toBe("#123456");
  expect(browserColor(new Color(ColorAlpha, 128, 17, 34, 51, "ColorAlphaTag"))).toBe(
    "rgba(17, 34, 51, 0.5019607843137255)",
  );
});

it("creates actual popup contents on demand and restores its connected summary owner on Escape", /** Native lazy popup lifecycle shared by Writer and Calc. @returns Nothing. */ () => {
  const mounted = render(
    <ColorControl
      label="Font Color"
      property="color"
      value="#000000"
      fallback="#000000"
      disabled={false}
      onColor={vi.fn()}
    />,
  );
  const summary = screen.getByLabelText("Font Color palette");
  expect(screen.queryByLabelText("Font Color custom color")).toBeNull();
  fireEvent.click(summary);
  expect(screen.getByLabelText("Font Color custom color")).toBeInTheDocument();
  const automatic = screen.getByRole("button", { name: "Automatic" });
  automatic.focus();
  fireEvent.keyDown(automatic, { key: "Escape" });
  expect(summary).toHaveFocus();
  expect(screen.queryByLabelText("Font Color custom color")).toBeNull();
  mounted.unmount();
});
it("focuses the current color and travels by twelve swatches without applying on Escape", /** Checks split keyboard activation and cancellation. @returns Nothing. */ () => {
  const onColor = vi.fn();
  const mounted = render(
    <ColorControl
      label="Ink"
      property="color"
      value="#111111"
      fallback="#000000"
      disabled={false}
      onColor={onColor}
    />,
  );
  const main = screen.getByRole("button", { name: "Ink" });
  main.focus();
  fireEvent.keyDown(main, { key: "ArrowUp" });
  const active = screen.getByLabelText("Ink #111111");
  expect(active).toHaveFocus();
  fireEvent.keyDown(active, { key: "ArrowDown" });
  const next = screen.getByLabelText("Ink #ffbf00");
  expect(next).toHaveFocus();
  fireEvent.keyDown(next, { key: "Escape" });
  expect(main).toHaveFocus();
  expect(onColor).not.toHaveBeenCalled();
  mounted.unmount();
});

it("keeps document paint values through toolbar replacement and listens for external slot changes", /** Verifies document precedence, independent slots and live indicators. @returns Nothing. */ () => {
  const shell = new SfxObjectShell(
    createDocument({ id: "existing", suiteId: "calc", title: "Existing" }),
    { kind: "untitled", name: "Existing" },
  );
  const name = unicode("Existing");
  const saved = new NamedColor(new Color(0x123456), name);
  const next = new NamedColor(new Color(0x765432), name);
  const slots = [
    [10017, "Font Color"],
    [10186, "Background Color"],
    [10202, "Border Color"],
  ] as const;
  try {
    for (const [slot] of slots) shell.SetRecentColor(slot, saved, false);
    for (const pass of [0, 1]) {
      const mounted = render(
        <>
          {slots.map(([slot, label]) => (
            <ColorSelect
              key={slot}
              objectShell={shell}
              slotId={slot}
              label={label}
              value={undefined}
              enabled
              onSelect={vi.fn()}
              onApply={vi.fn()}
            />
          ))}
        </>,
      );
      try {
        for (const [slot, label] of slots) {
          const indicator = screen.getByRole("button", { name: label }).lastElementChild;
          expect(indicator).toHaveStyle({ backgroundColor: pass === 0 ? "#123456" : "#765432" });
          act(() => shell.SetRecentColor(slot, next));
          expect(indicator).toHaveStyle({ backgroundColor: "#765432" });
        }
      } finally {
        mounted.unmount();
      }
    }
    expect(shell.IsModified()).toBe(false);
  } finally {
    saved.Dispose();
    next.Dispose();
    name.dispose();
    shell.Dispose();
  }
});

it("preserves automatic paint and rejects malformed saved colors", /** Checks the native packed value including the high transparency byte. @returns Nothing. */ () => {
  const key = "ToolboxButtonColor/10017";
  const previous = localStorage.getItem(key);
  try {
    setToolboxColor(10017, "Automatic", COL_AUTO);
    const automatic = getToolboxColor(10017);
    expect(automatic?.color.equals(COL_AUTO)).toBe(true);
    expect(automatic?.name).toBe("Automatic");
    for (const value of ["not a color", "red;-1", "red;4294967296", "red;"]) {
      localStorage.setItem(key, value);
      expect(getToolboxColor(10017)).toBeUndefined();
    }
  } finally {
    if (previous === null) localStorage.removeItem(key);
    else localStorage.setItem(key, previous);
  }
});
