/** @fileoverview Redline ranges after native named-section insertion. */
import { assert, expect, it } from "vitest";
import { RedlineType } from "../../../../svx/inc/ctredlin";
import { Date } from "../../../../tools/source/datetime/tdate";
import { DateTime } from "../../../../tools/source/datetime/datetime";
import { SwPosition } from "../crsr/pam";
import { SwDoc } from "../doc/doc";
import { InsertRedlineAuthor, SwRangeRedline, SwRedlineData } from "../doc/docredln";
import { SectionType, SwSectionData } from "./section";

it("keeps actual text ranges on their own side of a section and retains an explicit separator revision", /** Exercises original node and change ownership while a named section wraps existing content. @returns Nothing. */ () => {
  const doc = new SwDoc();
  const nodes = doc.GetNodes();
  const heading = doc.paragraphs[0];
  assert(heading);
  heading.SetText("Heading");
  const tail = nodes.MakeTextNode("Following");
  const start = new SwPosition(heading, 0);
  const separator = new SwPosition(heading, heading.Len());
  const afterSeparator = new SwPosition(tail, 0);
  const end = new SwPosition(tail, 3);
  try {
    const table = doc.GetIDocumentRedlineAccess().GetRedlineTable();
    const author = InsertRedlineAuthor("Ada");
    const time = new DateTime(new Date(1, 1, 2024));
    const deletion = new SwRangeRedline(
      new SwRedlineData(RedlineType.Delete, author, time, 2, "Move source"),
      end,
      start,
    );
    const marker = new SwRangeRedline(
      new SwRedlineData(RedlineType.Insert, author, time, 3, "Move marker"),
      afterSeparator,
      separator,
    );
    table.Insert(deletion);
    table.Insert(marker);

    const section = nodes.InsertTextSection(
      heading,
      new SwSectionData(SectionType.Content, "Title"),
      undefined,
      heading,
    );
    const [first, boundary, second] = table.entries();
    expect(table.entries()).toHaveLength(3);
    expect(first).toBe(deletion);
    expect(first?.Start().GetNode()).toBe(heading);
    expect(first?.End().GetNode()).toBe(heading);
    expect(first?.End().GetContentIndex()).toBe(heading.Len());
    expect(boundary).toBe(marker);
    expect(boundary?.Start().compare(separator)).toBe(0);
    expect(boundary?.End().compare(afterSeparator)).toBe(0);
    expect(second?.Start().compare(afterSeparator)).toBe(0);
    expect(second?.End().compare(end)).toBe(0);
    expect(second?.GetRedlineData()).not.toBe(first?.GetRedlineData());
    expect(second?.GetRedlineData().GetMovedID()).toBe(2);
    expect(second?.GetRedlineData().GetComment()).toBe("Move source");
    expect(heading.StartOfSectionNode()).toBe(section);
    expect(tail.StartOfSectionNode()).toBe(section.StartOfSectionNode());
  } finally {
    end.Dispose();
    afterSeparator.Dispose();
    separator.Dispose();
    start.Dispose();
    doc.Dispose();
  }
});
