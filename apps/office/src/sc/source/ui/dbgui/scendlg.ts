/** @fileoverview Native scenario creation dialog values and name validation. */
import { text, unicode } from "../../../../i18nlangtag/source/isolang/isolang.tables";
import { COL_LIGHTGRAY, Color } from "../../../../tools/inc/color";
import { ScDocument } from "../../../inc/document";
import { ScScenarioFlags } from "../../../inc/global";
import { ScenarioSheets } from "../../core/data/documen3.scenario";

/** Original accepted scenario name, comment and options. */
export interface ScScenarioData {
  readonly name: string;
  readonly comment: string;
  readonly color: Readonly<Color>;
  readonly flags: ScScenarioFlags;
}

/** Owns the default name and options for the original Create Scenario dialog. */
export class ScNewScenarioDlg {
  readonly initial: ScScenarioData;
  readonly title: string;
  private readonly editing: boolean;

  /** Creates a dialog from the source sheet and current system date. @param document - Workbook. @param tab - Base sheet. @param now - Original system time. @param existing - Saved scenario in edit mode. @returns Scenario dialog model. */
  constructor(
    private readonly document: ScDocument,
    tab: number,
    now = new Date(),
    existing?: ScScenarioData,
  ) {
    this.editing = existing !== undefined;
    this.title = this.editing ? "Edit Scenario" : "Create Scenario";
    if (existing) {
      this.initial = { ...existing, flags: existing.flags & ~ScScenarioFlags.CopyAll };
      return;
    }
    const sheet = document.FetchTable(tab);
    const base = sheet ? text(sheet.GetName()) : "";
    const first = [...ScenarioSheets(document, tab)].length + 1;
    let name: string;
    for (let suffix = first; ; suffix++) {
      name = `${base}_Scenario_${suffix}`;
      const candidate = unicode(name);
      try {
        if (document.ValidNewTabName(candidate)) break;
      } finally {
        candidate.dispose();
      }
      if (!base || suffix > document.GetTableCount() + 2) break;
    }
    const date = new Intl.DateTimeFormat(undefined, { dateStyle: "short" }).format(now);
    const time = new Intl.DateTimeFormat(undefined, { timeStyle: "medium" }).format(now);
    this.initial = {
      name,
      comment: `Created by  , on ${date}, ${time}`,
      color: new Color(COL_LIGHTGRAY),
      flags:
        ScScenarioFlags.ShowFrame |
        ScScenarioFlags.TwoWay |
        (sheet?.IsProtected() ? ScScenarioFlags.NONE : ScScenarioFlags.Protected),
    };
  }

  /** Applies native space trimming and validation to the entered name. @param value - Draft name. @returns Accepted spelling or a native error message. */
  ValidateName(value: string): { name: string } | { error: string } {
    const name = value.replace(/^ +| +$/gu, "");
    const candidate = unicode(name);
    try {
      if (!ScDocument.ValidTabName(candidate)) return { error: "Invalid sheet name." };
      if (!this.editing && !this.document.ValidNewTabName(candidate))
        return { error: "This name already exists." };
      return { name };
    } finally {
      candidate.dispose();
    }
  }
}
