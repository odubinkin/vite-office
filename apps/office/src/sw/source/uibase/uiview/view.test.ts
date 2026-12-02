/** @fileoverview Verifies Writer view attachment and command routing contracts. */

import { describe, expect, it, vi } from "vitest";

import { SID_SEARCH_REPLACESET, SID_SEARCH_SEARCHSET } from "../../../../svx/inc/svxids";
import { SvxSetItem } from "../../../../svx/source/items/pageitem";
import { SvxProtectItem } from "../../../../editeng/source/items/frmitems";
import { createNativeRegexMatcher, hasNativeRegexProbe } from "../../../../test/icu-regex-probe";
import { SearchOptions2 } from "../../../../i18nutil/inc/searchopt";
import { LanguageTag } from "../../../../i18nlangtag/inc/languagetag";
import { Any } from "../../../../cppu/inc/com/sun/star/uno/Any";
import { PropertyValue } from "../../../../udkapi/com/sun/star/beans/PropertyValue";
import { PropertyState } from "../../../../udkapi/com/sun/star/beans/PropertyState";
import { unicode } from "../../core/unocore/unocrsrhelper";
import { SID_SEARCH_QUIET } from "../../../../sfx2/inc/sfxsids";
import { SfxBoolItem } from "../../../../svl/source/items/cenumitm";
import { SvxSearchItem } from "../../../../svl/source/items/srchitem";
import * as MID from "../../../../svl/inc/memberid";
import { ABSOLUTE, REGEXP, WILDCARD } from "../../../../offapi/com/sun/star/util/SearchAlgorithms2";
import {
  REG_NOT_BEGINOFLINE,
  REG_NOT_ENDOFLINE,
} from "../../../../offapi/com/sun/star/util/SearchFlags";
import { SfxItemSet, SfxItemState } from "../../../../svl/source/items/itemset";
import { SearchOptionFlags } from "../../../../svl/inc/srchdefs";
import { SfxUInt16Item } from "../../../../svl/source/items/intitem";
import { SvxSearchCmd } from "../../../../svl/inc/srchitem";
import { GetSettings } from "../../../../vcl/source/app/svapp";
import { FontWeight } from "../../../../tools/inc/fontenum";
import { SvxWeightItem } from "../../../../editeng/source/items/textitem";
import { SvxAdjust, SvxAdjustItem } from "../../../../editeng/inc/adjustitem";
import { SearchAttrItemList } from "../../../../svx/source/dialog/srchdlg";
import { RndStdIds } from "../../../../svx/inc/swframetypes";
import {
  RES_CHRATR_WEIGHT,
  RES_FRMATR_BEGIN,
  RES_FRMATR_END,
  RES_PARATR_ADJUST,
  RES_PROTECT,
} from "../../../inc/hintids";
import { SwPosition } from "../../core/crsr/pam";
import { SwCursor } from "../../core/crsr/swcrsr";
import { BrowserSfxDispatcher } from "../../../../framework/browser/dispatch/browser-dispatcher";
import { createDocument } from "../../../../sfx2/source/doc/objsh";
import { SfxViewFrame } from "../../../../sfx2/source/view/viewfrm";
import { MakeFlySection } from "../../core/doc/doclay";
import { createWriterDocument } from "../../core/doc/doc";
import { createDefaultWriterPageDescriptor } from "../../../../test/writer-page-descriptor";
import { WRITER_COMMAND_IDS } from "../../../uiconfig/swriter/menubar/menubar-commands";
import { SwDocShell } from "../app/docsh";
import { SwView } from "./view";

it("uses the application language and native scope options for Writer search commands", /** Checks the options reaching the actual Writer cursor strategy. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "search", suiteId: "writer", title: "Search" }),
    ),
  );
  const locale = new LanguageTag("tr-TR");
  const settings = vi.spyOn(GetSettings(), "GetLanguageTag").mockReturnValue(locale);
  const find = vi.spyOn(SwCursor.prototype, "Find_Text");
  const shell = view.GetWrtShell();
  const search = view.GetSearch();
  shell.Insert("cat cat");
  shell.ExtendedSelectAll();
  const item = { ...search.GetSearchItem(), search: "cat", replacement: "dog", selection: true };
  try {
    expect(search.ExecSearch(item, SvxSearchCmd.FIND_ALL).matches).toBe(2);
    const options = find.mock.calls[0]?.[0];
    expect(options?.Locale.equals(locale.getLocale())).toBe(true);
    expect(options?.AlgorithmType2).toBe(ABSOLUTE);
    expect(options?.searchFlag).toBe(REG_NOT_BEGINOFLINE | REG_NOT_ENDOFLINE);
    expect(options?.replaceString.getLength()).toBe(0);

    expect(search.ExecSearch(item, SvxSearchCmd.REPLACE_ALL).matches).toBe(2);
    expect(shell.GetActiveParagraph().GetText()).toBe("dog dog");
    expect(find.mock.lastCall?.[0].replaceString.getLength()).toBe(3);
  } finally {
    find.mockRestore();
    settings.mockRestore();
    view.Close();
  }
});

it("continues backwards from the replaced match inside a larger selection", /** Checks the keep-current Pop and SwapPam sequence from SwView::ExecSearch. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "replace", suiteId: "writer", title: "Replace" }),
    ),
  );
  const shell = view.GetWrtShell();
  const search = view.GetSearch();
  shell.Insert("cat cat cat");
  const start = new SwPosition(shell.GetActiveParagraph(), 4);
  const end = new SwPosition(start.GetNode(), 11);
  shell.SetPaM(end, start);
  start.Dispose();
  end.Dispose();
  try {
    const item = { ...search.GetSearchItem(), search: "cat", replacement: "catapult" };
    expect(search.ExecSearch(item, SvxSearchCmd.REPLACE, true)).toEqual({
      matches: 1,
      wrapped: false,
    });
    expect(shell.GetActiveParagraph().GetText()).toBe("cat cat catapult");
    expect(shell.GetCursor().Start().GetContentIndex()).toBe(4);
  } finally {
    view.Close();
  }
});

it("lists hidden paragraph collections when used or offered by the favourite pool path", /** Checks the native visible stylesheet pool and the two style lists. @returns Nothing. */ () => {
  const document = createWriterDocument();
  const view = new SwView(
    new SwDocShell(document, createDocument({ id: "styles", suiteId: "writer", title: "Styles" })),
  );
  const search = view.GetSearch();
  const used = document.GetTextFormatColl("heading-1");
  const unused = document.GetTextFormatColl("heading-2");
  const favourite = document.GetTextFormatColl("heading-3");
  favourite.SetHidden(true);
  favourite.SetFavourite(true);
  used.SetHidden(true);
  unused.SetHidden(true);
  view.GetWrtShell().SetParagraphStyle(used.id);
  const lists = search.GetParagraphStyles();
  expect(lists.search).toContainEqual({ id: used.id, name: used.GetName() });
  expect(lists.replace).toContainEqual({ id: used.id, name: used.GetName() });
  expect(lists.replace).not.toContainEqual({ id: unused.id, name: unused.GetName() });
  expect(lists.replace).toContainEqual({ id: favourite.id, name: favourite.GetName() });
  expect(lists.search).not.toContainEqual({ id: favourite.id, name: favourite.GetName() });
  view.Close();
});

it("resolves styles by display name and handles stale style requests", /** Exercises the source fallback collection and missing replacement paths. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "styles", suiteId: "writer", title: "Styles" }),
    ),
  );
  const shell = view.GetWrtShell();
  const search = view.GetSearch();
  shell.Insert("Default style");
  const item = {
    ...search.GetSearchItem(),
    styleSearch: true,
    searchStyle: "Missing style",
    replaceStyle: "Heading 2",
  };
  expect(search.ExecSearch(item, SvxSearchCmd.REPLACE_ALL).matches).toBe(1);
  expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("heading-2");
  expect(
    search.ExecSearch(
      { ...item, searchStyle: "Heading 2", replaceStyle: "Missing style" },
      SvxSearchCmd.REPLACE_ALL,
    ).matches,
  ).toBe(1);
  expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("heading-2");
  search.ExecSearch({ ...item, replaceStyle: "Missing style" }, SvxSearchCmd.REPLACE);
  expect(shell.GetActiveParagraph().GetParagraphStyle()).toBe("default");
  view.Close();
});

it("finds protected cell text but skips it in text and style replacement", /** Uses the actual protected cell format for single and bulk view commands. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "protection", suiteId: "writer", title: "Search" }),
    ),
  );
  const shell = view.GetWrtShell();
  const body = shell.GetActiveParagraph();
  body.SetText("needle body");
  const table = shell.InsertTable({ mnInsMode: 0, mnRowsToRepeat: 0 }, 1, 2);
  const [box, otherBox] = table?.GetTabLines()[0]?.GetTabBoxes() ?? [];
  const protectedText = box?.GetParagraphs()[0];
  const editableText = otherBox?.GetParagraphs()[0];
  if (!box || !protectedText || !editableText) throw new Error("Missing Writer cell content.");
  protectedText.SetText("needle protected");
  editableText.SetText("needle editable");
  const protect = new SvxProtectItem(RES_PROTECT);
  protect.SetContentProtect(true);
  box.ClaimFrameFormat().SetFormatAttr(protect);
  const search = view.GetSearch();
  const item = { ...search.GetSearchItem(), search: "needle", replacement: "match" };
  const start = new SwPosition(protectedText, 0);
  const end = new SwPosition(protectedText, 6);
  try {
    expect(search.ExecSearch(item, SvxSearchCmd.FIND_ALL).matches).toBe(3);
    shell.SetPaM(end, start);
    expect(shell.HasReadonlySel()).toBe(true);
    search.ExecSearch(item, SvxSearchCmd.REPLACE);
    expect(protectedText.GetText()).toBe("needle protected");
    expect(search.ExecSearch(item, SvxSearchCmd.REPLACE_ALL).matches).toBe(2);
    expect([protectedText.GetText(), editableText.GetText(), body.GetText()]).toEqual([
      "needle protected",
      "match editable",
      "match body",
    ]);
    const styleItem = {
      ...item,
      styleSearch: true,
      searchStyle: protectedText.GetParagraphStyle(),
      replaceStyle: "heading-1",
    };
    shell.SetPaM(end, start);
    search.ExecSearch(styleItem, SvxSearchCmd.REPLACE);
    expect(protectedText.GetParagraphStyle()).toBe(styleItem.searchStyle);
    expect(search.ExecSearch(styleItem, SvxSearchCmd.REPLACE_ALL).matches).toBe(1);
    expect(protectedText.GetParagraphStyle()).toBe(styleItem.searchStyle);
    expect(editableText.GetParagraphStyle()).toBe("heading-1");
  } finally {
    end.Dispose();
    start.Dispose();
    view.Close();
  }
});

it("finds anchored text in a protected fly and leaves it intact during Replace All", /** Uses the original fly format's protection bit with native search traversal. @returns Nothing. */ () => {
  const document = createWriterDocument();
  const view = new SwView(
    new SwDocShell(
      document,
      createDocument({ id: "protected-fly", suiteId: "writer", title: "Search" }),
    ),
  );
  const body = view.GetWrtShell().GetActiveParagraph();
  body.SetText("needle body");
  const anchor = new SwPosition(body, 0);
  const items = new SfxItemSet(document.GetAttrPool(), [[RES_FRMATR_BEGIN, RES_FRMATR_END - 1]]);
  const protect = new SvxProtectItem(RES_PROTECT);
  protect.SetContentProtect(true);
  items.Put(protect);
  const fly = MakeFlySection(document, RndStdIds.FLY_AT_PARA, anchor, items);
  items.Dispose();
  anchor.Dispose();
  const start = fly?.GetContent().GetContentIdx()?.GetNode();
  const text = start && document.nodes.at(start.GetIndex() + 1).GetTextNode();
  if (!text) throw new Error("Missing Writer text frame content.");
  text.SetText("needle frame");
  const search = view.GetSearch();
  const item = { ...search.GetSearchItem(), search: "needle", replacement: "edited" };
  const caret = new SwPosition(text, 0);
  try {
    view.GetWrtShell().SetCursor(caret);
    expect(view.GetWrtShell().HasReadonlySel()).toBe(true);
  } finally {
    caret.Dispose();
  }
  expect(search.ExecSearch(item, SvxSearchCmd.FIND_ALL).matches).toBe(2);
  expect(search.ExecSearch(item, SvxSearchCmd.REPLACE_ALL).matches).toBe(1);
  expect(text.GetText()).toBe("needle frame");
  expect(body.GetText()).toBe("edited body");
  view.Close();
});

it("dispatches ExecuteSearch through the native view slot and honors Quiet", /** Exercises the actual generated command, nested SearchItem and repeat request. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "execute-search", suiteId: "writer", title: "Search" }),
    ),
  );
  const frame = new SfxViewFrame<SwView>(new BrowserSfxDispatcher());
  view.AttachFrame(frame);
  frame.SetActiveView(view, [view.GetCommandShell(), view.GetWrtShell().GetCommandShell()]);
  const shell = view.GetWrtShell();
  shell.Insert("cat cat");
  const item = { ...view.GetSearch().GetSearchItem(), search: "cat" };
  expect(view.Execute(WRITER_COMMAND_IDS.executeSearch)).toMatchObject({ value: false });
  expect(
    view.Execute(WRITER_COMMAND_IDS.executeSearch, {
      SearchItem: { ...item, command: SvxSearchCmd.FIND_ALL, backward: false },
    }),
  ).toMatchObject({ value: true });
  expect(view.GetSearch().GetFeedback()).toMatchObject({ result: { matches: 2 } });
  expect(
    view.Execute(WRITER_COMMAND_IDS.executeSearch, {
      SearchItem: { ...item, command: SvxSearchCmd.FIND_ALL, backward: true },
      Quiet: true,
    }),
  ).toMatchObject({ value: true });
  expect(view.GetSearch().GetFeedback()).toBeUndefined();
  expect(view.Execute(WRITER_COMMAND_IDS.repeatSearch)).toMatchObject({ value: true });
  expect(view.GetSearch().GetFeedback()).toMatchObject({ backward: true });
  view.Close();
});

it("dispatches a named wildcard Replace All request with native property values and grouped undo", /** Verifies dotted UNO member order, the backslash escape and actual cursor replacement. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "wildcard-dispatch", suiteId: "writer", title: "Search" }),
    ),
  );
  const frame = new SfxViewFrame<SwView>(new BrowserSfxDispatcher());
  view.AttachFrame(frame);
  frame.SetActiveView(view, [view.GetCommandShell(), view.GetWrtShell().GetCommandShell()]);
  const shell = view.GetWrtShell();
  shell.Insert("file?.txt fileA.txt file?.tat");
  const property =
    /** Builds one real UNO property. @param name - Formal argument name. @param value - UNO Any value. @returns Property. */
    (name: string, value: Any): PropertyValue =>
      new PropertyValue(unicode(name), 0, value, PropertyState.DIRECT_VALUE);
  const arguments_ = [
    property(
      "SearchItem.SearchString",
      new Any(unicode("file\\?.t?t").getDataAddress(), "OUString"),
    ),
    property("SearchItem.ReplaceString", new Any(unicode("$1").getDataAddress(), "OUString")),
    property("SearchItem.Command", new Any([SvxSearchCmd.REPLACE_ALL], "sal_Int16")),
    property("SearchItem.AlgorithmType", new Any([0], "sal_Int16")),
    property("SearchItem.AlgorithmType2", new Any([WILDCARD], "sal_Int16")),
    property("Quiet", new Any(true)),
  ];
  expect(view.Execute(WRITER_COMMAND_IDS.executeSearch, arguments_)).toMatchObject({ value: true });
  expect(shell.GetActiveParagraph().GetText()).toBe("$1 fileA.txt $1");
  expect(view.GetSearch().GetFeedback()).toBeUndefined();
  expect(shell.Undo()).toBe(true);
  expect(shell.GetActiveParagraph().GetText()).toBe("file?.txt fileA.txt file?.tat");
  view.Close();
});

it.skipIf(!hasNativeRegexProbe).each([
  { name: "Replace expands captures", format: false, all: false, fallback: false },
  { name: "Replace with formatting expands captures", format: true, all: false, fallback: false },
  {
    name: "Replace All with formatting expands captures",
    format: true,
    all: true,
    fallback: false,
  },
  {
    name: "Replace All with formatting spans inserted paragraphs",
    format: true,
    all: true,
    fallback: false,
    paragraphBreak: true,
  },
  { name: "Replace keeps the template on capture miss", format: false, all: false, fallback: true },
  {
    name: "Replace All with formatting keeps the template on capture miss",
    format: true,
    all: true,
    fallback: true,
  },
])(
  "$name and preserves undo",
  /** Exercises search dispatch and preserves the raw replacement stored by the view. @param scenario - Plain or formatted replacement case. @returns Nothing. */ (
    scenario,
  ) => {
    const doc = createWriterDocument();
    const view = new SwView(
      new SwDocShell(
        doc,
        createDocument({ id: "regex-replace", suiteId: "writer", title: "Search" }),
      ),
      undefined,
      undefined,
      createNativeRegexMatcher,
    );
    const shell = view.GetWrtShell();
    const search = view.GetSearch();
    const node = shell.GetActiveParagraph();
    const original = scenario.fallback ? "a\u00adb" : "a1 b2";
    shell.Insert(original);
    node.SetAttr(new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST));
    const set = new SfxItemSet(doc.GetAttrPool(), [[RES_PARATR_ADJUST, RES_PARATR_ADJUST]]);
    const searchAttributes = new SearchAttrItemList();
    const replaceAttributes = new SearchAttrItemList();
    set.Put(new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST));
    searchAttributes.Put(set);
    set.Put(new SvxAdjustItem(SvxAdjust.Right, RES_PARATR_ADJUST));
    replaceAttributes.Put(set);
    const start = new SwPosition(node, 0);
    shell.SetPaM(start);
    start.Dispose();
    const options = new SearchOptions2();
    options.AlgorithmType2 = REGEXP;
    const properties = {
      ...search.GetSearchItem(),
      search: scenario.fallback ? "(ab)" : "([a-z])([0-9])",
      replacement: scenario.paragraphBreak ? String.raw`$2\n$1` : String.raw`$2\u002D$1`,
      searchOptions: options,
      ...(scenario.format ? { replaceAttributes } : {}),
      ...(scenario.format && !scenario.all ? { searchAttributes } : {}),
      command: scenario.all ? SvxSearchCmd.REPLACE_ALL : SvxSearchCmd.REPLACE,
      backward: false,
    };
    try {
      search.SetSearchProperties(properties);
      const item = search.GetSearchItem();
      if (!scenario.all) expect(search.ExecSearch(item, SvxSearchCmd.FIND).matches).toBe(1);
      search.ExecSearch(item, properties.command);
      const expected = scenario.all ? "1-a 2-b" : "1-a b2";
      if (scenario.paragraphBreak) {
        expect(doc.paragraphs).toHaveLength(3);
        expect(doc.paragraphs[0]?.GetText()).toBe("1");
        expect(doc.paragraphs[1]?.GetText()).toBe("a 2");
        expect(doc.paragraphs[2]?.GetText()).toBe("b");
        for (const paragraph of doc.paragraphs)
          expect((paragraph.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem).GetAdjust()).toBe(
            SvxAdjust.Right,
          );
      } else expect(node.GetText()).toBe(scenario.fallback ? properties.replacement : expected);
      expect((node.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem).GetAdjust()).toBe(
        scenario.format ? SvxAdjust.Right : SvxAdjust.Center,
      );
      expect(search.GetSearchItem().replacement).toBe(properties.replacement);
      expect(shell.Undo()).toBe(true);
      expect(doc.paragraphs).toHaveLength(1);
      expect(node.GetText()).toBe(original);
      expect((node.GetAttr(RES_PARATR_ADJUST) as SvxAdjustItem).GetAdjust()).toBe(SvxAdjust.Center);
    } finally {
      set.Dispose();
      view.Close();
    }
  },
);

it("returns the saved native search and replacement sets exactly once each", /** Exercises the distinct format slots, including a presence criterion and an exact value. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "search-sets", suiteId: "writer", title: "Search sets" }),
    ),
  );
  const frame = new SfxViewFrame<SwView>(new BrowserSfxDispatcher());
  view.AttachFrame(frame);
  frame.SetActiveView(view, [view.GetCommandShell(), view.GetWrtShell().GetCommandShell()]);
  const pool = view.GetDocShell().GetDoc().GetAttrPool();
  const search = new SearchAttrItemList();
  search.Insert({ slot: pool.GetSlotId(RES_CHRATR_WEIGHT) });
  const replace = new SearchAttrItemList();
  replace.Insert({
    slot: pool.GetSlotId(RES_PARATR_ADJUST),
    item: new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST),
  });
  /** Executes a format slot and checks its returned item kind. @param command - Search or replacement slot URL. @returns Returned item. */
  function take(command: string): SvxSetItem {
    const result = view.Execute(command);
    if (result.status !== "executed" || !(result.value instanceof SvxSetItem))
      throw new Error("Missing native search format set");
    return result.value;
  }
  try {
    view.Execute(WRITER_COMMAND_IDS.searchOff, {
      SearchItem: {
        ...view.GetSearch().StateSearch(),
        searchAttributes: search,
        replaceAttributes: replace,
      },
    });
    const searchSet = take(WRITER_COMMAND_IDS.searchSet);
    const searchEmpty = take(WRITER_COMMAND_IDS.searchSet);
    const replaceSet = take(WRITER_COMMAND_IDS.replaceSet);
    const replaceEmpty = take(WRITER_COMMAND_IDS.replaceSet);
    try {
      expect(searchSet.Which()).toBe(SID_SEARCH_SEARCHSET);
      expect(searchSet.GetItemSet().GetItemState(RES_CHRATR_WEIGHT, false)).toBe(
        SfxItemState.INVALID,
      );
      expect(searchEmpty.GetItemSet().Count()).toBe(0);
      expect(replaceSet.Which()).toBe(SID_SEARCH_REPLACESET);
      expect(replaceSet.GetItemSet().GetItemState(RES_PARATR_ADJUST, false)).toBe(SfxItemState.SET);
      expect(
        (replaceSet.GetItemSet().Get(RES_PARATR_ADJUST, false) as SvxAdjustItem).GetAdjust(),
      ).toBe(SvxAdjust.Center);
      expect(replaceEmpty.GetItemSet().Count()).toBe(0);
      expect(searchEmpty.GetItemSet().GetRanges()).toEqual(replaceEmpty.GetItemSet().GetRanges());
    } finally {
      searchSet.Dispose();
      searchEmpty.Dispose();
      replaceSet.Dispose();
      replaceEmpty.Dispose();
    }
  } finally {
    view.Close();
  }
});

it("executes independent pooled and aggregate SearchItems through the Sfx view", /** Covers pooled option copying, quiet and named aggregate request admission. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "pooled-search", suiteId: "writer", title: "Search" }),
    ),
  );
  const frame = new SfxViewFrame<SwView>(new BrowserSfxDispatcher());
  view.AttachFrame(frame);
  frame.SetActiveView(view, [view.GetCommandShell(), view.GetWrtShell().GetCommandShell()]);
  const shell = view.GetWrtShell();
  shell.Insert("cat cat dog");
  const item = new SvxSearchItem(10_291);
  item.PutValue("cat", MID.MID_SEARCH_SEARCHSTRING);
  item.PutValue(SvxSearchCmd.FIND_ALL, MID.MID_SEARCH_COMMAND);
  const command = WRITER_COMMAND_IDS.executeSearch;
  expect(view.Execute(command, [item, new SfxBoolItem(SID_SEARCH_QUIET, true)])).toMatchObject({
    value: true,
  });
  expect(view.GetSearch().GetFeedback()).toBeUndefined();
  item.PutValue("dog", MID.MID_SEARCH_SEARCHSTRING);
  expect(view.Execute(WRITER_COMMAND_IDS.repeatSearch)).toMatchObject({ value: true });
  expect(view.GetSearch().GetFeedback()).toMatchObject({ result: { matches: 2 } });
  expect(view.Execute(command, { SearchItem: item.QueryValue() })).toMatchObject({ value: true });
  expect(view.GetSearch().GetFeedback()).toMatchObject({ result: { matches: 1 } });
  const encoded = new Any();
  expect(item.QueryValue(encoded)).toBe(true);
  const whole = new PropertyValue(unicode("SearchItem"), 0, encoded, PropertyState.DIRECT_VALUE);
  const dotted = new PropertyValue(
    unicode("SearchItem.SearchString"),
    0,
    new Any(unicode("missing").getDataAddress(), "OUString"),
    PropertyState.DIRECT_VALUE,
  );
  expect(view.Execute(command, [dotted, whole])).toMatchObject({ value: true });
  expect(view.Execute(command, [whole, dotted])).toMatchObject({ value: true });
  whole.Value = new Any(false);
  expect(view.Execute(command, [whole, dotted])).toMatchObject({ value: false });
  view.Close();
});

it("retains native admission by the last recognized named member", /** Exercises the two orders of a malformed SearchItem member and a valid search term. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "search-member-order", suiteId: "writer", title: "Search" }),
    ),
  );
  const frame = new SfxViewFrame<SwView>(new BrowserSfxDispatcher());
  view.AttachFrame(frame);
  frame.SetActiveView(view, [view.GetCommandShell(), view.GetWrtShell().GetCommandShell()]);
  view.GetWrtShell().Insert("cat cat");
  const command = WRITER_COMMAND_IDS.executeSearch;
  expect(
    view.Execute(command, { "SearchItem.SearchString": "cat", "SearchItem.Backward": "false" }),
  ).toMatchObject({ value: false });
  expect(
    view.Execute(command, { "SearchItem.Backward": "false", "SearchItem.SearchString": "cat" }),
  ).toMatchObject({ value: true });
  view.Close();
});

it("seeds SearchProperties once after SearchOn and saves the dialog state through SearchOff", /** Covers the modeless dialog slot lifecycle and the retained native search request. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "search-properties", suiteId: "writer", title: "Search" }),
    ),
  );
  const frame = new SfxViewFrame<SwView>(new BrowserSfxDispatcher());
  view.AttachFrame(frame);
  frame.SetActiveView(view, [view.GetCommandShell(), view.GetWrtShell().GetCommandShell()]);
  const shell = view.GetWrtShell();
  shell.Insert("cat dog");
  view.Execute(WRITER_COMMAND_IDS.selectAll);
  const item = {
    ...view.GetSearch().GetSearchItem(),
    search: "cat",
    command: SvxSearchCmd.FIND,
    backward: true,
  };
  expect(view.Execute(WRITER_COMMAND_IDS.searchProperties, item).status).toBe("executed");
  expect(view.QueryState(WRITER_COMMAND_IDS.searchProperties).value).toMatchObject({
    search: "cat",
    backward: true,
  });
  expect(view.Execute(WRITER_COMMAND_IDS.searchOn).status).toBe("executed");
  expect(view.QueryState(WRITER_COMMAND_IDS.searchProperties).value).toMatchObject({
    search: "cat dog",
    selection: false,
  });
  const endOfText = new SwPosition(shell.GetActiveParagraph(), 7);
  shell.SetPaM(endOfText);
  endOfText.Dispose();
  expect(view.QueryState(WRITER_COMMAND_IDS.searchProperties).value).toMatchObject({
    search: "cat dog",
  });
  expect(
    view.Execute(WRITER_COMMAND_IDS.searchOff, { SearchItem: { ...item, search: "dog" } }).status,
  ).toBe("executed");
  expect(view.QueryState(WRITER_COMMAND_IDS.searchProperties).value).toMatchObject({
    search: "dog",
    backward: true,
  });
  expect(view.Execute(WRITER_COMMAND_IDS.repeatSearch)).toMatchObject({ value: true });
  expect(view.GetSearch().GetFeedback()).toMatchObject({ backward: true });
  view.Close();
});

it("publishes the native SearchOptions item through the view bindings", /** Covers the editable and read-only masks on a state-only slot. @returns Nothing. */ () => {
  const view = new SwView(
    new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "search-options", suiteId: "writer", title: "Search" }),
    ),
  );
  const frame = new SfxViewFrame<SwView>(new BrowserSfxDispatcher());
  view.AttachFrame(frame);
  frame.SetActiveView(view, [view.GetCommandShell(), view.GetWrtShell().GetCommandShell()]);
  const command = WRITER_COMMAND_IDS.searchOptions;
  const state = view.QueryState(command);
  expect(state.value).toBeInstanceOf(SfxUInt16Item);
  const options = state.value as SfxUInt16Item;
  expect(options.Which()).toBe(10_281);
  expect(options.GetValue()).toBe(SearchOptionFlags.ALL);
  expect(view.Execute(command)).toMatchObject({ status: "disabled" });
  view.GetWrtShell().GetViewOptions().SetReadonly(true);
  expect((view.QueryState(command).value as SfxUInt16Item).GetValue()).toBe(
    SearchOptionFlags.ALL & ~(SearchOptionFlags.REPLACE | SearchOptionFlags.REPLACE_ALL),
  );
  view.Close();
});

describe("SwView frame ownership", /** Groups SwView frame ownership. @returns Test callback result. */ () => {
  it("requires one attached frame for dispatch and exposes its command state", /** Checks requires one attached frame for dispatch and exposes its command state. @returns Test callback result. */ () => {
    const shell = new SwDocShell(
      createWriterDocument(),
      createDocument({ id: "view", suiteId: "writer", title: "View" }),
    );
    const view = new SwView(shell);
    expect(
      /** Runs the test callback. @returns Test callback result. */ () => view.GetViewFrame(),
    ).toThrow(/not attached/);
    expect(
      /** Runs the test callback. @returns Test callback result. */ () =>
        view.Execute(WRITER_COMMAND_IDS.bold),
    ).toThrow(/not attached/);
    expect(
      /** Runs the test callback. @returns Test callback result. */ () =>
        view.QueryState(WRITER_COMMAND_IDS.bold),
    ).toThrow(/not attached/);
    expect(
      /** Runs the test callback. @returns Test callback result. */ () =>
        view.ToggleHorizontalRuler(),
    ).not.toThrow();
    const frame = new SfxViewFrame<SwView>(new BrowserSfxDispatcher());
    view.AttachFrame(frame);
    expect(
      /** Runs the test callback. @returns Test callback result. */ () => view.AttachFrame(frame),
    ).toThrow(/already attached/);
    frame.SetActiveView(view, [view.GetCommandShell(), view.GetWrtShell().GetCommandShell()]);
    expect(view.QueryCommand(WRITER_COMMAND_IDS.bold)?.id).toBe(WRITER_COMMAND_IDS.bold);
    expect(view.QueryState(WRITER_COMMAND_IDS.bold).enabled).toBe(true);
    expect(view.Execute(WRITER_COMMAND_IDS.bold).status).toBe("executed");
    view.Close();
    expect(
      /** Runs the test callback. @returns Test callback result. */ () => view.GetViewFrame(),
    ).toThrow(/not attached/);
  });

  it("keeps one layout root and invalidates it for Writer document changes", /** Checks shell-to-core layout invalidation. @returns Nothing. */ () => {
    const document = createWriterDocument();
    const shell = new SwDocShell(
      document,
      createDocument({ id: "layout-view", suiteId: "writer", title: "Layout" }),
    );
    const view = new SwView(shell);
    const layout = view.GetLayout();
    expect(view.GetEditWin().GetDoc()).toBe(document);
    const input = [
      {
        id: "node",
        lines: [{ start: 0, end: 1, height: 300 }],
        lowerSpacing: 0,
        upperSpacing: 0,
        contextualSpacing: false,
        style: "body-text",
      },
    ];
    const page = createDefaultWriterPageDescriptor("en-GB").GetValue();
    const info = document.GetLineNumberInfo().QueryValue();
    const initial = layout.Format(input, page, undefined, info);
    expect(layout.Format(input, page, undefined, info)).toBe(initial);
    view.GetWrtShell().Insert("x");
    const changed = layout.Format(input, page, undefined, info);
    expect(changed.revision).toBe(initial.revision + 1);
    expect(view.GetLayout()).toBe(layout);
    view.GetWrtShell().SetParagraphStyle("heading-1");
    expect(layout.Format(input, page, undefined, info).revision).toBe(changed.revision + 1);
    const node = document.paragraphs[0];
    if (node === undefined) throw new Error("Missing layout paragraph");
    document.NotifyModelChange({ kind: "attribute-set-changed", nodeIndex: node.GetIndex() });
    const attributed = layout.Format(input, page, undefined, info);
    document.NotifyModelChange({ kind: "node-inserted", index: node.GetIndex() });
    expect(layout.Format(input, page, undefined, info).revision).toBe(attributed.revision + 1);
    view
      .GetWrtShell()
      .CallSwClientNotify({ kind: "attribute-set-changed", nodeIndex: node.GetIndex() });
    expect(layout.Format(input, page, undefined, info).revision).toBe(attributed.revision + 2);
    view.Close();
  });
});

it("extends paragraph-only attribute candidates to the directional edge of the selected paragraph", /** Preserves the pinned FindAttrsImpl OtherSet endpoint rule. @returns Nothing. */ () => {
  const doc = createWriterDocument();
  const view = new SwView(
    new SwDocShell(
      doc,
      createDocument({ id: "paragraph-bounds", suiteId: "writer", title: "Search" }),
    ),
  );
  const shell = view.GetWrtShell();
  const search = view.GetSearch();
  const node = shell.GetActiveParagraph();
  shell.Insert("red word");
  const centered = new SvxAdjustItem(SvxAdjust.Center, RES_PARATR_ADJUST);
  node.SetAttr(centered);
  const set = new SfxItemSet(doc.GetAttrPool(), [
    [RES_CHRATR_WEIGHT, RES_CHRATR_WEIGHT],
    [RES_PARATR_ADJUST, RES_PARATR_ADJUST],
  ]);
  set.Put(centered);
  const searchAttributes = new SearchAttrItemList();
  searchAttributes.Put(set);
  const point = new SwPosition(node, 0);
  const mark = new SwPosition(node, 3);
  try {
    const item = { ...search.GetSearchItem(), searchAttributes, selection: true };
    shell.SetPaM(mark, point);
    expect(search.ExecSearch({ ...item, search: "word" }, SvxSearchCmd.FIND_ALL).matches).toBe(1);
    expect(shell.GetCursor().Start().GetContentIndex()).toBe(4);
    expect(shell.GetCursor().End().GetContentIndex()).toBe(8);

    point.SetContent(4);
    mark.SetContent(8);
    shell.SetPaM(mark, point);
    expect(search.ExecSearch({ ...item, search: "red" }, SvxSearchCmd.FIND_ALL, true).matches).toBe(
      1,
    );
    expect(shell.GetCursor().Start().GetContentIndex()).toBe(0);
    expect(shell.GetCursor().End().GetContentIndex()).toBe(3);

    const weight = new SvxWeightItem(FontWeight.WEIGHT_BOLD, RES_CHRATR_WEIGHT);
    node.SetAttr(weight);
    set.Put(weight);
    const mixed = new SearchAttrItemList();
    mixed.Put(set);
    point.SetContent(0);
    mark.SetContent(3);
    shell.SetPaM(mark, point);
    expect(
      search.ExecSearch({ ...item, search: "word", searchAttributes: mixed }, SvxSearchCmd.FIND_ALL)
        .matches,
    ).toBe(0);
  } finally {
    point.Dispose();
    mark.Dispose();
    set.Dispose();
    view.Close();
  }
});
