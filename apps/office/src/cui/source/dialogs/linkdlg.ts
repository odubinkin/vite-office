/** @fileoverview Shared native Links dialog projection over registered file clients. */
import { LinkManager } from "../../../sfx2/source/appl/linkmgr2";
import { SfxLinkUpdateMode, type SvBaseLink } from "../../../sfx2/source/appl/lnkbase2";
import { decodeUnambiguous } from "../../../tools/source/fsys/urlobj";

/** One registered file link with the original dialog's four display columns. */
export interface SvBaseLinksRow {
  readonly link: SvBaseLink;
  readonly file: string;
  readonly name: string;
  readonly source: string;
  readonly type: string;
  readonly status: string;
}

/** Collects file clients in manager registration order and exposes their native source state. */
export class SvBaseLinksDlg {
  /** Borrows the workbook link manager. @param manager - Active document link owner. @returns Dialog model. */
  constructor(private readonly manager: LinkManager) {}

  /** Projects the original ordered file-source rows. @returns Display rows. */
  GetRows(): SvBaseLinksRow[] {
    const rows: SvBaseLinksRow[] = [];
    for (const link of this.manager.GetLinks()) {
      const fields = LinkManager.GetDisplayNames(link);
      if (!fields) continue;
      const file = decodeUnambiguous(fields.file);
      const leaf = file.slice(file.lastIndexOf("/") + 1);
      rows.push({
        link,
        file,
        name: leaf || file,
        source: fields.source,
        type: fields.type,
        status: !link.HasSource()
          ? "Not available"
          : link.GetUpdateMode() === SfxLinkUpdateMode.ALWAYS
            ? "Automatic"
            : "Manual",
      });
    }
    return rows;
  }
}
