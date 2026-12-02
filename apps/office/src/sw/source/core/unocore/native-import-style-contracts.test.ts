/** @fileoverview Native style descriptor attachment, property-state, reset and family ownership contracts used by Writer import. */
import { expect, it } from "vitest";
import { SwDoc } from "../doc/doc";
import { SwXTextDocument } from "../../uibase/uno/unotxdoc";
import { SwXStyle } from "./unostyle";
import { SwStyleNameMapper } from "../doc/SwStyleNameMapper";
import { SwPoolFormatId, WRITER_PARAGRAPH_STYLE_POOL } from "../../../inc/poolfmt";
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import type { OUString } from "../../../../sal/inc/rtl/ustring";
import { PropertyState } from "../../../../udkapi/com/sun/star/beans/PropertyState";
import { IllegalArgumentException } from "../../../../cppu/inc/com/sun/star/lang/IllegalArgumentException";
import { UnknownPropertyException } from "../../../../cppu/inc/com/sun/star/beans/UnknownPropertyException";
import { NoSuchElementException } from "../../../../cppu/inc/com/sun/star/container/NoSuchElementException";
import { ElementExistException } from "../../../../cppu/inc/com/sun/star/container/ElementExistException";
import { RuntimeException } from "../../../../cppu/inc/com/sun/star/uno/RuntimeException";
import { unicode, text, stringValue, stringAny } from "./unocrsrhelper";

/** Owns actual style suppliers and every native key used by one scenario. @returns Fixture and native key factory. */
function fixture() {
  const document = new SwDoc();
  const model = new SwXTextDocument(document);
  const keys = new Map<string, OUString>();
  return {
    document,
    model,
    families: model.getStyleFamilies(),
    /** Reuses one owned native key. @param name - API name. @returns Native string. */
    key(name: string): OUString {
      let key = keys.get(name);
      if (!key) {
        key = unicode(name);
        keys.set(name, key);
      }
      return key;
    },
    /** Releases the scenario's actual native owners. @returns Nothing. */
    close(): void {
      for (const key of keys.values()) key.dispose();
      model.dispose();
      document.Dispose();
    },
  };
}
/** Captures generated native exception values. @param operation - API operation. @returns Thrown value or unexpected success. */
function failure(operation: () => unknown): unknown {
  try {
    return operation();
  } catch (error) {
    return error;
  }
}
/** Reads numeric native Any and releases it. @param value - Owned Any. @returns Number. */
function number(value: Any): number {
  const result: [number] = [0];
  try {
    expect(value.extract(result, "double")).toBe(true);
    return result[0];
  } finally {
    value.dispose();
  }
}
/** Reads string native Any and releases it. @param value - Owned Any. @returns Logical string. */
function string(value: Any): string {
  try {
    return stringValue(value);
  } finally {
    value.dispose();
  }
}

it("attaches pending paragraph properties to the actual format and retains default versus direct state", /** Exercises descriptor, family insertion and live format identity. @returns Nothing. */ () => {
  const f = fixture();
  const style = new SwXStyle(f.document, "ParagraphStyles");
  const family = f.families.getByName(f.key("ParagraphStyles"));
  const weight = f.key("CharWeight");
  const follow = f.key("FollowStyle");
  const bold = new Any([150], "float");
  const standard = stringAny("Standard");
  try {
    expect(family.getByName(f.key("Standard")).isUserDefined()).toBe(false);
    expect(text(style.getName())).toBe("");
    expect(style.isUserDefined()).toBe(false);
    expect(text(style.getParentStyle())).toBe("");
    expect(style.getPropertyState(weight)).toBe(PropertyState.DEFAULT_VALUE);
    expect(number(style.getPropertyValue(weight))).toBe(100);
    style.setPropertyValue(weight, bold);
    expect(number(style.getPropertyValue(weight))).toBe(150);
    expect(style.getPropertyState(weight)).toBe(PropertyState.DIRECT_VALUE);
    style.setPropertyToDefault(weight);
    expect(style.getPropertyState(weight)).toBe(PropertyState.DEFAULT_VALUE);
    style.setParentStyle(f.key("Standard"));
    style.setPropertyValues([weight, follow], [bold, standard]);
    family.insertByName(f.key("Imported"), style);
    expect(style.isUserDefined()).toBe(true);
    expect(text(style.getParentStyle())).toBe("Standard");
    expect(string(style.getPropertyValue(follow))).toBe("Standard");
    expect(style.getPropertyStates([weight, follow])).toEqual([
      PropertyState.DIRECT_VALUE,
      PropertyState.DIRECT_VALUE,
    ]);
    style.setPropertyToDefault(weight);
    expect(number(style.getPropertyValue(weight))).toBe(100);
    expect(style.getPropertyState(weight)).toBe(PropertyState.DEFAULT_VALUE);
    style.setName(f.key("Renamed"));
    expect(family.hasByName(f.key("Renamed"))).toBe(true);
    expect(family.hasByName(f.key("Imported"))).toBe(false);
    style.setPropertyToDefault(follow);
    expect(string(style.getPropertyValue(follow))).toBe("Renamed");
    expect(family.getElementNames()).toContain("Renamed");
  } finally {
    bold.dispose();
    standard.dispose();
    f.close();
  }
});

it("attaches automatic update as a format flag outside the paragraph item set", /** Exercises the native UNO slot and format identity. @returns Nothing. */ () => {
  const f = fixture();
  const style = new SwXStyle(f.document, "ParagraphStyles");
  const family = f.families.getByName(f.key("ParagraphStyles"));
  const property = f.key("IsAutoUpdate");
  const enabled = new Any([true], "bool");
  try {
    expect(metadata(style.getPropertySetInfo()).hasPropertyByName(property)).toBe(true);
    const character = new SwXStyle(f.document, "CharacterStyles");
    expect(metadata(character.getPropertySetInfo()).hasPropertyByName(property)).toBe(false);
    style.setPropertyValue(property, enabled);
    family.insertByName(f.key("Automatic Update"), style);
    expect(style.getPropertyState(property)).toBe(PropertyState.AMBIGUOUS_VALUE);
    style.setPropertyToDefault(property);
    const value = style.getPropertyValue(property);
    const actual: [boolean] = [false];
    try {
      expect(value.extract(actual, "bool")).toBe(true);
      expect(actual[0]).toBe(true);
    } finally {
      value.dispose();
    }
  } finally {
    enabled.dispose();
    f.close();
  }
});

it("maps native paragraph pool IDs without replacing custom or internet identities", /** Checks source-owned UI versus programmatic names at the existing mapper. @returns Nothing. */ () => {
  const standard = WRITER_PARAGRAPH_STYLE_POOL.find(
    /** Selects the native standard paragraph pool entry. @param style - Pool metadata. @returns Match. */
    (style) => style.name === "Standard",
  );
  const heading = WRITER_PARAGRAPH_STYLE_POOL.find(
    /** Selects the native first heading pool entry. @param style - Pool metadata. @returns Match. */
    (style) => style.name === "Heading 1",
  );
  if (!standard || !heading) throw new Error("Missing pinned paragraph pool metadata");
  expect(SwStyleNameMapper.GetUIName(standard.poolId, "unused")).toBe("Default Paragraph Style");
  expect(SwStyleNameMapper.GetProgName(standard.poolId, "Default Paragraph Style")).toBe(
    "Standard",
  );
  expect(SwStyleNameMapper.GetUIName(heading.poolId, "unused")).toBe("Heading 1");
  expect(SwStyleNameMapper.GetProgName(heading.poolId, "Heading 1")).toBe("Heading 1");
  expect(SwStyleNameMapper.GetProgName(SwPoolFormatId.UNKNOWN, "Custom")).toBe("Custom");
  expect(SwStyleNameMapper.GetUIName(SwPoolFormatId.UNKNOWN, "Custom")).toBe("Custom");
  expect(SwStyleNameMapper.GetUIName(SwPoolFormatId.CHR_INET_NORMAL, "unused")).toBe(
    "Internet Link",
  );
  expect(SwStyleNameMapper.GetUIName(SwPoolFormatId.CHR_INET_VISIT, "unused")).toBe(
    "Visited Internet Link",
  );
});

it("retains page descriptor units, pending values and native follow/reset behavior", /** Verifies physical units and independent descriptor attachment rather than browser preferences. @returns Nothing. */ () => {
  const f = fixture();
  const page = new SwXStyle(f.document, "PageStyles");
  const family = f.families.getByName(f.key("PageStyles"));
  const width = f.key("Width");
  const landscape = f.key("IsLandscape");
  const follow = f.key("FollowStyle");
  const wide = new Any([25400], "sal_Int32");
  const yes = new Any([true], "bool");
  const standard = stringAny("Standard");
  try {
    const defaultWidth = number(page.getPropertyValue(width));
    expect(metadata(page.getPropertySetInfo()).hasPropertyByName(width)).toBe(true);
    expect(metadata(page.getPropertySetInfo()).hasPropertyByName(f.key("CharWeight"))).toBe(false);
    expect(page.getPropertyState(width)).toBe(PropertyState.DEFAULT_VALUE);
    page.setPropertyValues([width, landscape, follow], [wide, yes, standard]);
    expect(page.getPropertyState(width)).toBe(PropertyState.DIRECT_VALUE);
    expect(number(page.getPropertyValue(width))).toBe(25400);
    page.setParentStyle(f.key("Unused"));
    expect(text(page.getParentStyle())).toBe("");
    family.insertByName(f.key("Large"), page);
    expect(number(page.getPropertyValue(width))).toBe(25400);
    expect(string(page.getPropertyValue(follow))).toBe("Standard");
    const actual = page.getPropertyValue(landscape);
    const flag: [boolean] = [false];
    expect(actual.extract(flag, "bool")).toBe(true);
    expect(flag[0]).toBe(true);
    actual.dispose();
    expect(page.getPropertyState(landscape)).toBe(PropertyState.DIRECT_VALUE);
    page.setPropertyToDefault(width);
    page.setPropertyToDefault(landscape);
    page.setPropertyToDefault(follow);
    expect(number(page.getPropertyValue(width))).toBe(defaultWidth);
    expect(string(page.getPropertyValue(follow))).toBe("Large");
    expect(family.getElementNames()).toContain("Large");
    expect(
      failure(
        /** Rejects an unrepresented page-style rename. @returns Nothing. */ () =>
          page.setName(f.key("Other")),
      ),
    ).toBeInstanceOf(IllegalArgumentException);
  } finally {
    wide.dispose();
    yes.dispose();
    standard.dispose();
    f.close();
  }
});

it("rejects invalid style names, typed values and ownership transfers before replacing registered formats", /** Pins native exceptions for malformed descriptor and family use. @returns Nothing. */ () => {
  const f = fixture();
  const other = new SwDoc();
  const family = f.families.getByName(f.key("ParagraphStyles"));
  const descriptor = new SwXStyle(f.document, "ParagraphStyles");
  const wrong = new Any([true], "bool");
  try {
    expect(f.families.getElementNames()).toEqual([
      "CharacterStyles",
      "ParagraphStyles",
      "PageStyles",
      "NumberingStyles",
    ]);
    expect(f.families.hasByName(f.key("PageStyles"))).toBe(true);
    expect(f.families.hasByName(f.key("Unsupported"))).toBe(false);
    expect(
      failure(
        /** Rejects an unsupported family. @returns Family. */ () =>
          f.families.getByName(f.key("Unsupported")),
      ),
    ).toBeInstanceOf(NoSuchElementException);
    expect(
      failure(
        /** Rejects a missing style. @returns Style. */ () => family.getByName(f.key("Missing")),
      ),
    ).toBeInstanceOf(NoSuchElementException);
    expect(
      failure(
        /** Detached descriptors have no format to rename. @returns Nothing. */ () =>
          descriptor.setName(f.key("Name")),
      ),
    ).toBeInstanceOf(RuntimeException);
    for (const operation of [
      /** Unknown descriptor properties have no default. @returns Value. */ () =>
        descriptor.getPropertyValue(f.key("Unknown")),
      /** Unknown descriptor property state is rejected. @returns State. */ () =>
        descriptor.getPropertyState(f.key("Unknown")),
      /** Unknown descriptor reset is rejected. @returns Nothing. */ () =>
        descriptor.setPropertyToDefault(f.key("Unknown")),
    ])
      expect(failure(operation)).toBeInstanceOf(UnknownPropertyException);
    expect(
      failure(
        /** Mismatched property lists cannot partially apply. @returns Nothing. */ () =>
          descriptor.setPropertyValues([f.key("CharWeight")], []),
      ),
    ).toBeInstanceOf(IllegalArgumentException);
    expect(
      failure(
        /** Native font weight rejects a boolean. @returns Nothing. */ () =>
          descriptor.setPropertyValue(f.key("CharWeight"), wrong),
      ),
    ).toBeInstanceOf(IllegalArgumentException);
    expect(
      failure(
        /** Cross-document formats cannot attach. @returns Nothing. */ () =>
          family.insertByName(f.key("Foreign"), new SwXStyle(other, "ParagraphStyles")),
      ),
    ).toBeInstanceOf(IllegalArgumentException);
    expect(
      failure(
        /** Cross-family descriptors cannot attach. @returns Nothing. */ () =>
          family.insertByName(f.key("Wrong"), new SwXStyle(f.document, "PageStyles")),
      ),
    ).toBeInstanceOf(IllegalArgumentException);
    family.insertByName(f.key("Original"), descriptor);
    expect(
      failure(
        /** Existing styles cannot be overwritten by name. @returns Nothing. */ () =>
          family.insertByName(f.key("Original"), new SwXStyle(f.document, "ParagraphStyles")),
      ),
    ).toBeInstanceOf(ElementExistException);
    expect(
      failure(
        /** An attached descriptor cannot attach twice. @returns Nothing. */ () =>
          descriptor.Attach("Another"),
      ),
    ).toBeInstanceOf(RuntimeException);
    expect(
      failure(
        /** Missing parent names cannot change the existing graph. @returns Nothing. */ () =>
          descriptor.setParentStyle(f.key("Missing")),
      ),
    ).toBeInstanceOf(IllegalArgumentException);
  } finally {
    wrong.dispose();
    other.Dispose();
    f.close();
  }
});

it("retains typed failures for missing follow styles, invalid numbering suppliers and unresolved pending parents", /** Covers the public style services used when XML declarations reference unsupported owners. @returns Nothing. */ () => {
  const f = fixture(),
    paragraph = new SwXStyle(f.document, "ParagraphStyles"),
    page = new SwXStyle(f.document, "PageStyles"),
    numbering = new SwXStyle(f.document, "NumberingStyles"),
    pending = new SwXStyle(f.document, "ParagraphStyles");
  const bad = new Any([true], "bool"),
    missing = stringAny("Missing style");
  try {
    paragraph.Attach("Paragraph");
    page.Attach("Page");
    numbering.Attach("Numbering");
    const child = new SwXStyle(f.document, "ParagraphStyles");
    child.setParentStyle(f.key("Paragraph"));
    child.Attach("Child");
    expect(text(page.getName())).toBe("Page");
    expect(text(numbering.getName())).toBe("Numbering");
    expect(numbering.getPropertyState(f.key("NumberingRules"))).toBe(PropertyState.DIRECT_VALUE);
    pending.setParentStyle(f.key("Missing style"));
    for (const operation of [
      /** A child cannot become the parent of its own ancestor. @returns Nothing. */ () =>
        paragraph.setParentStyle(f.key("Child")),
      /** A pending missing parent cannot materialize a format. @returns Nothing. */ () =>
        pending.Attach("Child"),
      /** Unknown paragraph follow styles cannot replace the existing link. @returns Nothing. */ () =>
        paragraph.setPropertyValue(f.key("FollowStyle"), missing),
      /** Unknown page follow styles cannot replace the existing link. @returns Nothing. */ () =>
        page.setPropertyValue(f.key("FollowStyle"), missing),
      /** Numbering rules require the actual native supplier interface. @returns Nothing. */ () =>
        numbering.setPropertyValue(f.key("NumberingRules"), bad),
      /** Numbering rename is explicitly unrepresented at this boundary. @returns Nothing. */ () =>
        numbering.setName(f.key("Other")),
    ])
      expect(failure(operation)).toBeInstanceOf(IllegalArgumentException);
    for (const operation of [
      /** Attached paragraphs reject unknown getters. @returns Value. */ () =>
        paragraph.getPropertyValue(f.key("Missing")),
      /** Pages reject unknown getters. @returns Value. */ () =>
        page.getPropertyValue(f.key("Missing")),
      /** Numbering reset remains explicitly unsupported. @returns Nothing. */ () =>
        numbering.setPropertyToDefault(f.key("NumberingRules")),
    ])
      expect(failure(operation)).toBeInstanceOf(UnknownPropertyException);
  } finally {
    bad.dispose();
    missing.dispose();
    f.close();
  }
});

it("attaches native character descriptors without admitting paragraph properties", /** The original CharacterStyles supplier must own a real SwCharFormat and preserve explicit defaults. @returns Nothing. */ () => {
  const f = fixture();
  const family = f.families.GetCharacterStyles(),
    descriptor = f.model.createCharacterStyle(),
    normal = new Any([100], "float"),
    height = new Any([18], "float"),
    bold = new Any([150], "float");
  try {
    expect(
      metadata(descriptor.getPropertySetInfo()).hasPropertyByName(f.key("CharWeightComplex")),
    ).toBe(true);
    expect(
      metadata(descriptor.getPropertySetInfo()).hasPropertyByName(f.key("ParaLeftMargin")),
    ).toBe(false);
    expect(metadata(descriptor.getPropertySetInfo()).hasPropertyByName(f.key("FollowStyle"))).toBe(
      false,
    );
    const underline = metadata(descriptor.getPropertySetInfo()).getPropertyByName(
      f.key("CharUnderline"),
    );
    const weight = metadata(descriptor.getPropertySetInfo()).getPropertyByName(f.key("CharWeight"));
    try {
      expect(underline.Attributes).toBe(0);
      expect(weight.Attributes).toBe(1);
    } finally {
      underline.Type.dispose();
      underline.Name.dispose();
      weight.Type.dispose();
      weight.Name.dispose();
    }
    descriptor.setPropertyValue(f.key("CharWeight"), normal);
    descriptor.setPropertyValue(f.key("CharHeight"), height);
    descriptor.setPropertyValue(f.key("CharWeightComplex"), bold);
    family.insertStyleByName(f.key("Character"), descriptor);
    expect(family.getElementNames()).toContain("Standard");
    expect(family.getElementNames()).toContain("Character");
    expect(number(descriptor.getPropertyValue(f.key("CharHeight")))).toBe(18);
    expect(number(descriptor.getPropertyValue(f.key("CharWeightComplex")))).toBe(150);
    expect(f.document.FindCharFormatByName("Character")).toBeDefined();
    expect(f.document.FindTextFormatCollByName("Character")).toBeUndefined();
    expect(descriptor.getPropertyState(f.key("CharWeight"))).toBe(PropertyState.DIRECT_VALUE);
    const parent = f.model.createCharacterStyle();
    try {
      family.insertStyleByName(f.key("Parent character"), parent);
      parent.setPropertyValue(f.key("CharWeight"), bold);
      descriptor.setParentStyle(f.key("Parent character"));
      expect(text(descriptor.getParentStyle())).toBe("Parent character");
      expect(number(descriptor.getPropertyValue(f.key("CharWeight")))).toBe(100);
      descriptor.setPropertyToDefault(f.key("CharWeight"));
      expect(number(descriptor.getPropertyValue(f.key("CharWeight")))).toBe(150);
      expect(descriptor.getPropertyState(f.key("CharWeight"))).toBe(PropertyState.DEFAULT_VALUE);
    } finally {
      parent.dispose();
    }
  } finally {
    descriptor.dispose();
    normal.dispose();
    height.dispose();
    bold.dispose();
    f.close();
  }
});

it("stages native character bulk items and wraps unknown properties without partial changes", /** Source SetPropertyValues_Impl commits its item set only after all represented member writes succeed. @returns Nothing. */ () => {
  const f = fixture(),
    family = f.families.GetCharacterStyles(),
    descriptor = f.model.createCharacterStyle(),
    bold = new Any([150], "float"),
    wrong = new Any([true], "bool");
  try {
    family.insertByName(f.key("Atomic character"), descriptor);
    const single = failure(
      /** Original single-property API retains its unwrapped exception message. @returns Nothing. */ () =>
        descriptor.setPropertyValue(f.key("ParaLeftMargin"), wrong),
    );
    expect(single).toBeInstanceOf(UnknownPropertyException);
    if (single instanceof UnknownPropertyException) {
      try {
        expect(text(single.Message)).toBe("Unknown property: ParaLeftMargin");
      } finally {
        single.dispose();
      }
    }
    const error = failure(
      /** Validates an unknown second property after staging the first. @returns Nothing. */ () =>
        descriptor.setPropertyValues([f.key("CharWeight"), f.key("ParaLeftMargin")], [bold, wrong]),
    );
    expect(error).toBeInstanceOf(WrappedTargetException);
    if (!(error instanceof WrappedTargetException))
      throw new Error("Expected original wrapped exception");
    const type = error.TargetException.getValueTypeName();
    try {
      expect(text(type)).toBe("com.sun.star.beans.UnknownPropertyException");
    } finally {
      type.dispose();
      error.dispose();
    }
    expect(number(descriptor.getPropertyValue(f.key("CharWeight")))).toBe(100);
    expect(descriptor.getPropertyState(f.key("CharWeight"))).toBe(PropertyState.DEFAULT_VALUE);
    const invalid = failure(
      /** A later invalid item value cannot publish an earlier valid item. @returns Nothing. */ () =>
        descriptor.setPropertyValues([f.key("CharWeight"), f.key("CharHeight")], [bold, wrong]),
    );
    expect(invalid).toBeInstanceOf(IllegalArgumentException);
    if (invalid instanceof IllegalArgumentException) invalid.dispose();
    expect(number(descriptor.getPropertyValue(f.key("CharWeight")))).toBe(100);
  } finally {
    descriptor.dispose();
    bold.dispose();
    wrong.dispose();
    f.close();
  }
});

it("uses original character programmatic aliases and native short suffix behavior", /** Character name lookup uses UI/programmatic disambiguation rather than paragraph-name lookup or a second catalog. @returns Nothing. */ () => {
  const f = fixture();
  const family = f.families.GetCharacterStyles();
  const internet = family.getStyleByName(f.key("Internet link"));
  try {
    expect(text(internet.getName())).toBe("Internet link");
    expect(f.document.GetCharFormatFromPool(SwPoolFormatId.CHR_INET_NORMAL)?.GetName()).toBe(
      "Internet Link",
    );
    expect(internet.isUserDefined()).toBe(false);
    expect(family.hasByName(f.key("Emphasis (user)"))).toBe(true);
    const duplicate = f.model.createCharacterStyle();
    try {
      const error = failure(
        /** Original UI name resolution detects the built-in collision. @returns Nothing. */ () =>
          family.insertByName(f.key("Emphasis (user)"), duplicate),
      );
      expect(error).toBeInstanceOf(ElementExistException);
      if (error instanceof ElementExistException) error.dispose();
    } finally {
      duplicate.dispose();
    }
    expect(text(family.getStyleByName(f.key("Standard")).getParentStyle())).toBe("");
    expect(SwStyleNameMapper.FillUIName("Internet Link", SwGetPoolIdFromName.ChrFmt)).toBe(
      "Internet Link (user)",
    );
    expect(SwStyleNameMapper.FillUIName("Internet link", SwGetPoolIdFromName.ChrFmt)).toBe(
      "Internet Link",
    );
    for (const value of [" (user)", "A (user)", "AB (user)"])
      expect(SwStyleNameMapper.FillProgName(value, SwGetPoolIdFromName.ChrFmt)).toBe(
        value.length > 8 ? "AB" : value,
      );
    expect(SwStyleNameMapper.FillUIName("A (user)", SwGetPoolIdFromName.ChrFmt)).toBe("A (user)");
  } finally {
    internet.dispose();
    f.close();
  }
});
import { WrappedTargetException } from "../../../../cppu/inc/com/sun/star/lang/WrappedTargetException";
import { SwGetPoolIdFromName } from "../../../inc/SwGetPoolIdFromName";

import { metadata } from "../../../../test/uno-property-metadata";
