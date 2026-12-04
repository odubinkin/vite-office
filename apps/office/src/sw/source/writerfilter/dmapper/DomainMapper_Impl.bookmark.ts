/** @fileoverview Bookmark range and move name handling from DomainMapper_Impl.cxx. */
import { SwPaM } from "../../core/crsr/pam";
import { SwXBookmark } from "../../core/unocore/unobkm";
import { SwXTextRange } from "../../core/unocore/unoobj2";
import { text, unicode } from "../../core/unocore/unocrsrhelper";
import type { Value } from "../inc/dmapper/resourcemodel";
import { NS_ooxml } from "../inc/ooxml/resourceids";
import type { StreamState } from "./DomainMapper_Impl.stream";
import { CurrentTextPosition } from "./FieldContext";

/** Pairs native bookmark ranges and shares move identifiers across document stories. */
export class DomainMapperBookmarks {
  private readonly m_aRedlineMoveIDs: string[] = [];
  private m_nLastRedlineMovedID = 1;

  /** Prefixes the next bookmark name with the source move direction. @param stream - Active text substream. @param from - Whether this is the deletion side. @returns Nothing. */
  SetMoveBookmark(stream: StreamState, from: boolean): void {
    stream.currentBookmarkPrefix = from ? "__RefMoveFrom__" : "__RefMoveTo__";
  }

  /** Resolves the native moved ID and fallback for the current range. @param stream - Active text substream. @returns The original move group ID or original unnamed sentinel. */
  GetRedlineMovedID(stream: StreamState): number {
    const { bookmarks, currentBookmarkId } = stream;
    if (!currentBookmarkId) return this.m_nLastRedlineMovedID;
    const name = bookmarks.get(currentBookmarkId)?.name ?? "";
    const moveName = name.includes("__RefMoveFrom__")
      ? name.slice(15)
      : name.includes("__RefMoveTo__")
        ? name.slice(13)
        : undefined;
    const index = moveName === undefined ? -1 : this.m_aRedlineMoveIDs.indexOf(moveName);
    if (index < 0) return 1;
    this.m_nLastRedlineMovedID = index + 2;
    return this.m_nLastRedlineMovedID;
  }

  /** Receives the native bookmark name and the paired range ID. @param stream - Active text substream. @param id - Source attribute ID. @param value - Source value. @returns Whether consumed. */
  HandleBookmarkAttribute(stream: StreamState, id: number, value: Value): boolean {
    if (id !== NS_ooxml.LN_CT_Bookmark_name && id !== NS_ooxml.LN_CT_MarkupRangeBookmark_id)
      return false;
    const name = value.getString();
    try {
      if (id === NS_ooxml.LN_CT_Bookmark_name) {
        const entry = stream.bookmarks.get(stream.currentBookmarkId);
        const bookmarkName = text(name);
        if (entry) {
          if (stream.currentBookmarkPrefix && !this.m_aRedlineMoveIDs.includes(bookmarkName))
            this.m_aRedlineMoveIDs.push(bookmarkName);
          entry.name = stream.currentBookmarkPrefix + bookmarkName;
        } else stream.currentBookmarkName = bookmarkName;
        stream.currentBookmarkPrefix = "";
      } else this.StartOrEndBookmark(stream, text(name));
    } finally {
      name.dispose();
    }
    return true;
  }

  /** Pairs the Word marker ID and inserts the resulting native selection as a bookmark. @param stream - Active text substream. @param id - Word range ID. @returns Nothing. */
  private StartOrEndBookmark(stream: StreamState, id: string): void {
    const position = CurrentTextPosition(stream.text);
    if (!position) return;
    const opening = stream.bookmarks.get(id);
    if (!opening) {
      stream.currentBookmarkId = id;
      stream.bookmarks.set(id, {
        name: stream.currentBookmarkName,
        position,
      });
      stream.currentBookmarkName = "";
      return;
    }
    stream.bookmarks.delete(id);
    stream.currentBookmarkId = "";
    try {
      if (stream.bIsOutsideAParagraph && position.GetContentIndex() === 0) {
        const previous = stream.text.GetTextNodes().at(-2);
        if (
          previous &&
          position.GetNode().FindTableBoxStartNode() === previous.FindTableBoxStartNode()
        )
          position.Assign(previous, previous.Len());
      }
      const expanded = opening.position.compare(position) !== 0;
      const bookmark = new SwXBookmark();
      const name = unicode(opening.name);
      const selection = new SwPaM(position, expanded ? opening.position : undefined);
      const range = new SwXTextRange(selection, stream.text);
      try {
        bookmark.setName(name);
        stream.text.insertTextContent(range, bookmark, expanded);
      } finally {
        range.dispose();
        selection.Dispose();
        name.dispose();
      }
    } finally {
      opening.position.Dispose();
      position.Dispose();
    }
  }
}
