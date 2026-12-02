/** @fileoverview Writer configuration settings export from pinned xmlexp.cxx. */
import { exportDocumentSettings } from "../../../../xmloff/source/core/SettingsExportHelper";
import type { SwDoc } from "../../core/doc/doc";
import { SwXDocumentSettings } from "../../uibase/uno/SwXDocumentSettings";

/** Exports represented Writer configuration through the original common settings format. @param document - Canonical Writer model. @returns Settings stream. */
export function exportSettingsXml(document: SwDoc): string {
  const properties = new SwXDocumentSettings(document).getConfigurationSettings();
  try {
    const redlines = document.GetIDocumentRedlineAccess();
    const hideRedlines = redlines.IsHideRedlines();
    return exportDocumentSettings(
      undefined,
      properties,
      hideRedlines || redlines.GetRedlineTable().entries().length
        ? [["ShowRedlineChanges", !hideRedlines]]
        : undefined,
    );
  } finally {
    for (const property of properties) {
      property.Name.dispose();
      property.Value.dispose();
    }
  }
}
