/** @fileoverview Original Sfx2 ordered file-link registration from linkmgr2.cxx. */
import { SfxLinkUpdateMode, SvBaseLinkObjectType, type SvBaseLink } from "./lnkbase2";

const cTokenSeparator = "\uFFFF";

/** Owns registered links independently of clients' cached document contents. */
export class LinkManager {
  private readonly aLinkTbl: SvBaseLink[] = [];

  /** Borrows the native registration order. @returns Registered client links. */
  GetLinks(): readonly SvBaseLink[] {
    return this.aLinkTbl;
  }

  /** Inserts a file client using the native source name representation. @param link - Actual link. @param type - File client type. @param file - Source document URL. @param filter - Filter name. @param range - Source range. @returns Nothing. */
  InsertFileLink(
    link: SvBaseLink,
    type: SvBaseLinkObjectType.ClientFile,
    file: string,
    filter?: string,
    range?: string,
  ): void {
    if (!(link.GetObjType() & SvBaseLinkObjectType.ClientSo)) return;
    const name =
      file +
      cTokenSeparator +
      (range ?? "") +
      (filter === undefined ? "" : cTokenSeparator + filter);
    link.SetObjType(type);
    link.SetLinkSourceName(name);
    link.SetUpdateMode(SfxLinkUpdateMode.ONCALL);
    if (this.aLinkTbl.includes(link)) return;
    link.SetLinkManager(this);
    this.aLinkTbl.push(link);
  }

  /** Decodes the original source name of a represented file client. @param link - File client. @returns File display fields or absence for unknown clients. */
  static GetDisplayNames(link: SvBaseLink):
    | Readonly<{
        type: string;
        file: string;
        source: string;
        filter: string;
      }>
    | undefined {
    const name = link.GetLinkSourceName();
    if (!name || link.GetObjType() !== SvBaseLinkObjectType.ClientFile) return undefined;
    const [file = "", source = "", ...filter] = name.split(cTokenSeparator);
    return { type: "Document", file, source, filter: filter.join(cTokenSeparator) };
  }

  /** Removes the exact registered client and clears its backlink. @param link - Original client. @returns Whether removed. */
  Remove(link: SvBaseLink): boolean {
    const position = this.aLinkTbl.indexOf(link);
    if (position === -1) return false;
    this.aLinkTbl.splice(position, 1);
    link.SetLinkManager(undefined);
    return true;
  }

  /** Detaches the links when their document closes. @returns Nothing. */
  Dispose(): void {
    for (const link of this.aLinkTbl) link.SetLinkManager(undefined);
    this.aLinkTbl.length = 0;
  }
}
