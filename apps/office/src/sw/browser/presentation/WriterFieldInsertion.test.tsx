/** @fileoverview Exercises the built-in Writer fields through their original insertion slots. */
import { act, fireEvent, render, screen } from "@testing-library/react";
import { assert, expect, it } from "vitest";
import { SvxNumType } from "../../../editeng/inc/svxenum";
import { unicode } from "../../../i18nlangtag/source/isolang/isolang.tables";
import { initializeLibXml2 } from "../../../external/libxml2/libxml2";
import { DateTime } from "../../../offapi/com/sun/star/util/DateTime";
import { SwFormatField } from "../../inc/fmtfld";
import { SwFormatFooter } from "../../inc/fmthdft";
import { RES_TXTATR_FIELD } from "../../inc/hintids";
import { SwTextField } from "../../inc/txtfld";
import { SwFormatPageDesc } from "../../source/core/attr/fmtpdsc";
import {
  SwDocInfoSubType,
  SwDocStatField,
  SwDocStatSubType,
} from "../../source/core/fields/docufld";
import { writeOdtXml } from "../../source/filter/xml/wrtxml";
import { WRITER_COMMAND_IDS } from "../../uiconfig/swriter/menubar/menubar-commands";
import { createWriterDocumentSession } from "../composition/writer-module";
import { WriterWorkbench } from "./writer-view";

it("inserts page fields and updates them with the native page style and numbering range", /** Ports the insertion and repagination checks from tdf125104 using the supported Roman format. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  const mounted = render(<WriterWorkbench isActive view={view} />);
  try {
    fireEvent.click(screen.getByRole("menuitem", { name: "Insert" }));
    fireEvent.keyDown(screen.getByRole("menuitem", { name: "Field" }), { key: "ArrowRight" });
    fireEvent.click(screen.getByRole("menuitem", { name: "Page Number Field" }));
    act(
      /** Inserts a page break and the original page number and count slots on the second page. @returns Nothing. */ () => {
        view.Execute(WRITER_COMMAND_IDS.insertPageCountInRangeField);
        view.Execute(WRITER_COMMAND_IDS.insertPageBreak);
        view.Execute(WRITER_COMMAND_IDS.insertPageNumberField);
        view.Execute(WRITER_COMMAND_IDS.insertPageCountField);
        view.Execute(WRITER_COMMAND_IDS.insertPageCountInRangeField);
      },
    );
    const [first, second] = doc.paragraphs;
    assert(first && second);
    const firstPage = first.GetpSwpHints()?.GetPageNumberFields()[0]?.GetAttr().GetField();
    const firstRange = first.GetpSwpHints()?.GetDocStatFields()[0]?.GetAttr().GetField();
    const secondPage = second.GetpSwpHints()?.GetPageNumberFields()[0]?.GetAttr().GetField();
    const [physicalHint, rangeHint] = second.GetpSwpHints()?.GetDocStatFields() ?? [];
    const physical = physicalHint?.GetAttr().GetField();
    const range = rangeHint?.GetAttr().GetField();
    assert(firstPage && firstRange && secondPage && physical && range);
    expect([firstPage.Expand(), secondPage.Expand(), physical.Expand(), range.Expand()]).toEqual([
      "1",
      "2",
      "2",
      "2",
    ]);
    expect([physical.GetSubType(), range.GetSubType()]).toEqual([
      SwDocStatSubType.Page,
      SwDocStatSubType.PageRange,
    ]);
    expect(
      [firstPage, secondPage, physical, range].map(
        /** Reads the format retained by the model field. @param field - Inserted field. @returns Native field format. */ (
          field,
        ) => field.GetFormat(),
      ),
    ).toEqual(Array(4).fill(SvxNumType.SVX_NUM_PAGEDESC));

    act(
      /** Changes the existing page descriptor and formats its original field portions. @returns Nothing. */ () => {
        doc.GetPageDesc().SetNumType(SvxNumType.SVX_NUM_ROMAN_LOWER);
        view.Execute(WRITER_COMMAND_IDS.repaginate);
      },
    );
    expect([firstPage.Expand(), secondPage.Expand(), physical.Expand(), range.Expand()]).toEqual([
      "i",
      "ii",
      "ii",
      "ii",
    ]);
    expect(
      Array.from(
        mounted.container.querySelectorAll("[data-writer-field-expansion]"),
        /** Reads each mounted field portion after repagination. @param portion - Current rendered field. @returns Visible text. */ (
          portion,
        ) => portion.textContent,
      ),
    ).toEqual(["i", "ii", "ii", "ii", "ii"]);
    act(
      /** Restarts at an odd page number so the layout inserts a blank physical page. @returns Nothing. */ () => {
        second.SetAttr(new SwFormatPageDesc(doc.GetPageDesc().GetName(), 7));
        view.Execute(WRITER_COMMAND_IDS.repaginate);
      },
    );
    expect(shell.GetLayout().GetFormattedPages()[1]?.empty).toBe(true);
    expect([firstRange.Expand(), secondPage.Expand(), physical.Expand(), range.Expand()]).toEqual([
      "i",
      "vii",
      "iii",
      "i",
    ]);
  } finally {
    mounted.unmount();
    session.Close();
  }
});

it("inserts live title, first author and subject fields and exports their native identities", /** Exercises live UNO metadata, field subtypes and generated ODF in one document. @returns Completion. */ async () => {
  await initializeLibXml2();
  const session = createWriterDocumentSession();
  const { view } = session;
  const doc = view.GetWrtShell().GetDoc();
  const properties = doc.documentProperties.GetDocumentProperties();
  const title = unicode("Current title");
  const nextTitle = unicode("Renamed title");
  const subject = unicode("Document subject");
  const firstAuthor = unicode("Initial author");
  try {
    properties.setTitle(title);
    properties.setSubject(subject);
    properties.setAuthor(firstAuthor);
    properties.setCreationDate(new DateTime(0, 0, 0, 0, 2, 12, 2026, false));
    for (const command of [
      WRITER_COMMAND_IDS.insertTitleField,
      WRITER_COMMAND_IDS.insertAuthorField,
      WRITER_COMMAND_IDS.insertTopicField,
    ])
      expect(view.Execute(command)).toMatchObject({ status: "executed", value: true });
    const fields = doc.paragraphs[0]
      ?.GetpSwpHints()
      ?.GetDocInfoFields()
      .map(
        /** Reads the attached document-information model value. @param hint - Original text hint. @returns Field value. */ (
          hint,
        ) => hint.GetAttr().GetField(),
      );
    assert(fields);
    expect(
      fields.map(
        /** Reads the native subtype. @param field - Document-information field. @returns Field subtype. */ (
          field,
        ) => field.GetSubType(),
      ),
    ).toEqual([
      SwDocInfoSubType.Title,
      SwDocInfoSubType.Create | SwDocInfoSubType.SubAuthor,
      SwDocInfoSubType.Subject,
    ]);
    properties.setTitle(nextTitle);
    expect(
      fields.map(
        /** Expands the live field after metadata has changed. @param field - Document-information field. @returns Presentation. */ (
          field,
        ) => field.Expand(),
      ),
    ).toEqual(["Renamed title", "Initial author", "Document subject"]);
    properties.setCreationDate(new DateTime());
    expect(fields[1]?.Expand()).toBe("");
    properties.setCreationDate(new DateTime(0, 0, 0, 0, 2, 12, 2026, false));
    const xml = writeOdtXml(doc, { title: "Renamed title" }).files["content.xml"];
    expect(xml).toContain("<text:title>Renamed title</text:title>");
    expect(xml).toContain("<text:initial-creator>Initial author</text:initial-creator>");
    expect(xml).toContain("<text:subject>Document subject</text:subject>");
  } finally {
    title.dispose();
    nextTitle.dispose();
    subject.dispose();
    firstAuthor.dispose();
    session.Close();
  }
});

it("expands a shared footer range field for each physical occurrence", /** Checks native range expansion without replacing the shared footer field. @returns Nothing. */ () => {
  const session = createWriterDocumentSession();
  const { view } = session;
  const shell = view.GetWrtShell();
  const doc = shell.GetDoc();
  try {
    shell.Insert("First range");
    view.Execute(WRITER_COMMAND_IDS.insertPageBreak);
    shell.Insert("Second range");
    const restart = shell.GetActiveParagraph();
    view.Execute(WRITER_COMMAND_IDS.insertPageBreak);
    shell.Insert("Continuation");
    restart.SetAttr(new SwFormatPageDesc(doc.GetPageDesc().GetName(), 2));

    const master = doc.GetPageDesc().GetMaster();
    master.SetFormatAttr(new SwFormatFooter(true));
    const section = master.GetFooter().GetFooterFormat()?.GetContent().GetContentIdx()?.GetNode();
    assert(section?.IsStartNode());
    const footer = doc.GetNodes().GetSectionContent(section)[0]?.GetTextNode();
    assert(footer);
    const type = doc.getIDocumentFieldsAccess().GetDocStatFieldType();
    const range = new SwDocStatField(type, SwDocStatSubType.PageRange, SvxNumType.SVX_NUM_PAGEDESC);
    expect(footer.InsertHint(new SwTextField(new SwFormatField(range, RES_TXTATR_FIELD), 0))).toBe(
      true,
    );

    const mounted = render(<WriterWorkbench isActive view={view} />);
    try {
      expect(
        Array.from(
          mounted.container.querySelectorAll(
            "footer[data-writer-page-story] [data-writer-field-expansion]",
          ),
          /** Reads one field occurrence from the corresponding footer. @param occurrence - Rendered portion. @returns Visible range size. */ (
            occurrence,
          ) => occurrence.textContent,
        ),
      ).toEqual(["1", "2", "2"]);
      expect(footer.GetpSwpHints()?.GetDocStatFields()).toHaveLength(1);
    } finally {
      mounted.unmount();
    }
  } finally {
    session.Close();
  }
});
