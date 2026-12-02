/** @fileoverview Mounted Calc File Properties and native typed metadata/ODS regression checks. */
import { act, cleanup, fireEvent, render, screen, within } from "@testing-library/react";
import { afterEach, assert, beforeAll, expect, it } from "vitest";
import { SequenceAsHashMap } from "../../../comphelper/source/misc/sequenceashashmap";
import { Any } from "../../../cppu/inc/com/sun/star/uno/Any";
import { Reference, UNO_QUERY_THROW } from "../../../cppu/inc/com/sun/star/uno/Reference";
import { implementations } from "../../../desktop/browser/app/uno-components";
import { InitApplicationServiceManager } from "../../../desktop/source/app/appinit";
import { initializeLibXml2 } from "../../../external/libxml2/libxml2";
import { text, unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { OUString } from "../../../sal/inc/rtl/ustring";
import { REMOVABLE } from "../../../udkapi/com/sun/star/beans/PropertyAttribute";
import { XPropertySet } from "../../../udkapi/com/sun/star/beans/XPropertySet";
import { ScAddress } from "../../inc/address";
import { readOdsDocument } from "../../source/filter/xml/xmlwrap";
import { createCalcSession } from "../composition/calc-module";
import { encodeCalcDocument } from "../filter/xml/calc-document-codec";
import { processOdsWorkerRequest } from "../filter/xml/ods-worker-runtime";
import { CalcWorkbench } from "./calc-workbench";

InitApplicationServiceManager(implementations);
beforeAll(initializeLibXml2);
let active: ReturnType<typeof createCalcSession> | undefined;
afterEach(
  /** Disposes the mounted session. @returns Nothing. */
  () => {
    cleanup();
    active?.Close();
    active = undefined;
  },
);

/** Opens the real File menu and native Properties command. @returns Current dialog. */
function openProperties() {
  fireEvent.click(screen.getByRole("menuitem", { name: "File" }));
  fireEvent.click(screen.getByRole("menuitem", { name: /Properties/ }));
  return within(screen.getByRole("dialog", { name: /Properties of/ }));
}

it("wires the File Properties notebook and preserves accepted native values through the ODS worker", /** Drives the actual menu, model and Worker filter. @returns Completion. */ async () => {
  active = createCalcSession();
  const shell = active.controller.shell,
    document = shell.GetDocument();
  document.SetValue(new ScAddress(), 7);
  render(<CalcWorkbench {...active} />);
  const generation = shell.GetContentGeneration();
  let dialog = openProperties();
  expect(
    dialog.getAllByRole("tab").map(
      /** Reads each native page title. @param tab - Notebook tab. @returns Title. */
      (tab) => tab.textContent,
    ),
  ).toEqual(["General", "Description", "Custom Properties", "Font", "Statistics"]);
  fireEvent.keyDown(dialog.getByRole("tab", { name: "General" }), { key: "ArrowRight" });
  expect(dialog.getByRole("tab", { name: "Description" })).toHaveFocus();
  fireEvent.change(dialog.getByLabelText("Title"), { target: { value: "Discarded" } });
  await act(
    /** Waits for the cancelling slot to settle before reopening. @returns Completion. */
    async () => {
      fireEvent.click(dialog.getByRole("button", { name: "Cancel" }));
    },
  );
  expect(shell.GetContentGeneration()).toBe(generation);
  dialog = openProperties();
  fireEvent.click(dialog.getByRole("tab", { name: "Statistics" }));
  expect(dialog.getByRole("tabpanel")).toHaveTextContent(/Cells1/);
  fireEvent.click(dialog.getByRole("tab", { name: "Description" }));
  expect(dialog.getByLabelText("Title")).toHaveValue("");
  fireEvent.change(dialog.getByLabelText("Title"), { target: { value: "Quarterly revenue" } });
  fireEvent.change(dialog.getByLabelText("Keywords"), { target: { value: " north, ,south  " } });
  fireEvent.click(dialog.getByRole("tab", { name: "Custom Properties" }));
  fireEvent.click(dialog.getByRole("button", { name: "Add Property" }));
  fireEvent.change(dialog.getByLabelText("Property name 1"), { target: { value: "Reviewed" } });
  fireEvent.change(dialog.getByLabelText("Property type 1"), { target: { value: "boolean" } });
  fireEvent.change(dialog.getByLabelText("Property value 1"), { target: { value: "true" } });
  fireEvent.click(dialog.getByRole("tab", { name: "Font" }));
  fireEvent.click(dialog.getByLabelText("Embed fonts in the document"));
  fireEvent.click(dialog.getByLabelText("Asian fonts"));
  await act(
    /** Applies all edited pages through the real modal response. @returns Nothing. */
    async () => {
      fireEvent.click(dialog.getByRole("button", { name: "OK" }));
    },
  );
  expect(shell.GetContentGeneration()).toBe(generation + 1);
  const bytes = await processOdsWorkerRequest({
    id: 1,
    operation: "export",
    document: encodeCalcDocument(document),
  });
  assert(bytes instanceof ArrayBuffer);
  const reopened = await readOdsDocument(new Uint8Array(bytes));
  const properties = reopened.documentProperties.GetDocumentProperties();
  const title = properties.getTitle();
  const bag = properties.getUserDefinedProperties();
  const set = new Reference<XPropertySet>(bag, UNO_QUERY_THROW, XPropertySet.static_type);
  const name = unicode("Reviewed");
  try {
    expect(text(title)).toBe("Quarterly revenue");
    const value = set.operatorStar().getPropertyValue(name),
      result: [boolean] = [false];
    try {
      expect(value.extract(result, "bool")).toBe(true);
      expect(result[0]).toBe(true);
    } finally {
      value.dispose();
    }
    expect(reopened.IsEmbedFonts()).toBe(true);
    expect(reopened.IsEmbedFontScriptAsian()).toBe(false);
  } finally {
    name.dispose();
    title.dispose();
    set.dispose();
    bag.dispose();
    reopened.Dispose();
  }
});

/** Stores an original OUString value in a typed native argument map. @param map - Argument map. @param name - Native argument name. @param value - Argument value. @returns Nothing. */
function setString(map: SequenceAsHashMap, name: string, value: string) {
  const key = unicode(name),
    str = unicode(value);
  try {
    map.operatorIndex(key).insert(str.getDataAddress(), "OUString");
  } finally {
    key.dispose();
    str.dispose();
  }
}

it("updates only prefixed removable user-defined properties through SID_DOCINFO", /** Ports testSetDocumentPropertiesUpdate from sfx2/qa/cppunit/doc.cxx. @returns Completion. */ async () => {
  active = createCalcSession();
  const shell = active.controller.shell,
    native = shell.GetDocument().documentProperties.GetDocumentProperties();
  const bag = native.getUserDefinedProperties(),
    set = new Reference<XPropertySet>(bag, UNO_QUERY_THROW, XPropertySet.static_type);
  const arguments_ = new SequenceAsHashMap(),
    replacements = new SequenceAsHashMap();
  const propertiesKey = unicode("UserDefinedProperties");
  try {
    for (const [key, source, flags] of [
      ["ZOTERO_PREF_1", "foo", REMOVABLE],
      ["ZOTERO_PREF_2", "bar", REMOVABLE],
      ["OTHER", "baz", REMOVABLE],
      ["ZOTERO_PREF_LOCKED", "protected", 0],
    ] as const) {
      const name = unicode(key),
        str = unicode(source),
        value = new Any(str.getDataAddress(), "OUString");
      try {
        bag.operatorStar().addProperty(name, flags, value);
      } finally {
        value.dispose();
        str.dispose();
        name.dispose();
      }
    }
    setString(arguments_, "NamePrefix", "ZOTERO_PREF_");
    setString(replacements, "ZOTERO_PREF_1", "test");
    const nested = replacements.getAsConstAny(true);
    arguments_.operatorIndex(propertiesKey).assign(nested);
    nested.dispose();
    const updated = arguments_.getAsConstAny(true);
    try {
      const result = active.frame
        .GetDispatcher()
        .Execute(".uno:SetDocumentProperties", { UpdatedProperties: updated });
      expect(result.status).toBe("executed");
      if (result.status === "executed") expect(await result.value).toBe(true);
    } finally {
      updated.dispose();
    }
    const info = set.operatorStar().getPropertySetInfo();
    const erased = unicode("ZOTERO_PREF_2");
    try {
      expect(info.operatorStar().hasPropertyByName(erased)).toBe(false);
    } finally {
      erased.dispose();
      info.dispose();
    }
    for (const [key, expected] of [
      ["ZOTERO_PREF_1", "test"],
      ["OTHER", "baz"],
      ["ZOTERO_PREF_LOCKED", "protected"],
    ] as const) {
      const name = unicode(key),
        value = set.operatorStar().getPropertyValue(name),
        result = new OUString();
      try {
        expect(value.extract(result, "OUString")).toBe(true);
        expect(text(result)).toBe(expected);
      } finally {
        value.dispose();
        result.dispose();
        name.dispose();
      }
    }
  } finally {
    arguments_.dispose();
    replacements.dispose();
    propertiesKey.dispose();
    set.dispose();
    bag.dispose();
  }
});
