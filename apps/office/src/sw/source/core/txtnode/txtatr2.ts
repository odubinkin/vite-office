/** @fileoverview Implements the native internet text-attribute construction boundary from pinned sw/source/core/txtnode/txtatr2.cxx. */
import {
  UpdateAttrHint,
  SwUpdateAttr,
  type SwFormatChangeHint,
  type AttrSetChangeHint,
  type ObjectDyingHint,
} from "../../../inc/hints";
import { SwClient, type SwModify, type LegacyModifyHint } from "../../../inc/calbck";
import type { SwModelHint } from "../../../inc/hints";
import { IsPoolUserFormat, SwPoolFormatId } from "../../../inc/poolfmt";
import {
  RES_UPDATEATTR_FMT_CHG,
  RES_UPDATEATTR_ATTRSET_CHG,
  RES_UPDATEATTR_OBJECTDYING,
} from "../../../inc/hintids";
import type { SwCharFormat } from "../../../inc/charfmt";
import type { SwTextNode } from "./ndtxt";
import { SwFormatCharFormat, SwFormatINetFormat, SwFormatRuby } from "./fmtatr2";
import { SwTextAttrEnd, SwTextAttrNesting } from "./txatbase";

/** Concrete native internet attribute with locked nesting defaults and an item backlink. */
export class SwTextINetFormat extends SwTextAttrNesting<SwFormatINetFormat> {
  private m_pTextNode: SwTextNode | undefined;
  private readonly client = new TextNestingClient(this);
  private m_bVisited = false;
  private m_bVisitedValid = false;
  /** Original cache flag; it is not a persistent document property. @returns Visited cache. */
  public IsVisited(): boolean {
    return this.m_bVisited;
  }
  /** Original cache assignment. @param value - Cache. @returns Nothing. */
  public SetVisited(value: boolean): void {
    this.m_bVisited = value;
  }
  /** Original cache validity. @returns Whether cache was resolved. */
  public IsVisitedValid(): boolean {
    return this.m_bVisitedValid;
  }
  /** Original cache-validity assignment. @param value - Validity. @returns Nothing. */
  public SetVisitedValid(value: boolean): void {
    this.m_bVisitedValid = value;
  }
  /** Original insertion-time node/normal-pool-style initialization. @param node - Actual node. @returns Nothing. */
  public InitINetFormat(node: SwTextNode): void {
    this.ChgTextNode(node);
    const format = node.GetDoc().GetCharFormatFromPool(SwPoolFormatId.CHR_INET_NORMAL);
    if (format === undefined) throw new Error("Missing native internet pool format.");
    format.Add(this.client);
  }
  /** Borrowed SwClient base query, represented by composition because JS has one class base. @returns Original style registration. */
  public GetRegisteredIn(): SwModify | undefined {
    return this.client.GetRegisteredIn();
  }
  /** Original SwClient base destruction/detach binding. @returns Nothing. */
  public EndListeningAll(): void {
    this.client.EndListeningAll();
  }
  /** Original represented SwClientNotify dispatch, with no invented URL-history provider. @param source - Actual registered source. @param hint - Actual source hint. @returns Nothing. */
  public SwClientNotify(source: SwModify, hint: SwModelHint): void {
    void source;
    let which: number;
    switch (hint.kind) {
      case "format-change":
        which = RES_UPDATEATTR_FMT_CHG;
        break;
      case "attr-set-change":
        which = RES_UPDATEATTR_ATTRSET_CHG;
        break;
      case "object-dying":
        which = RES_UPDATEATTR_OBJECTDYING;
        break;
      case "legacy-modify":
        which = hint.GetWhich();
        break;
      default:
        return;
    }
    if (this.m_pTextNode === undefined) return;
    const update = new SwUpdateAttr(this.GetStart(), this.GetEnd(), which);
    this.m_pTextNode.TriggerNodeUpdate(new UpdateAttrHint(update, update));
  }

  /** Returns the optional owning text node. @returns Native nullable node backlink. */
  public GetpTextNode(): SwTextNode | undefined {
    return this.m_pTextNode;
  }

  /** Requires the bound text node, matching the native assertion contract. @returns Owning text node. */
  public GetTextNode(): SwTextNode {
    if (this.m_pTextNode === undefined) throw new Error("Internet attribute has no text node.");
    return this.m_pTextNode;
  }

  /** Changes the native node backlink. @param node - New owner or detached state. @returns Nothing. */
  public ChgTextNode(node: SwTextNode | undefined): void {
    this.m_pTextNode = node;
  }

  /** Initializes one native internet range. @param format - Owned internet item. @param start - Start offset. @param end - End offset. @returns Nothing. */
  public constructor(format: SwFormatINetFormat, start: number, end: number) {
    super(format, start, end);
    format.mpTextAttr = this;
    this.SetCharFormatAttr(true);
  }

  /** Retains concrete identity and an independent backlink in portable snapshots. @param format - Independent item. @param start - Start. @param end - End. @returns Detached snapshot. */
  protected override createRangeClone(
    format: SwFormatINetFormat,
    start: number,
    end: number,
  ): SwTextINetFormat {
    return new SwTextINetFormat(format, start, end);
  }
}

/** Native character-style text attribute, distinct from automatic formatting and nesting links. */
export class SwTextCharFormat extends SwTextAttrEnd<SwFormatCharFormat> {
  private m_pTextNode: SwTextNode | undefined;
  private m_nSortNumber = 0;
  /** Creates native source flags and backlink. @param format - Owned item. @param start - Inclusive offset. @param end - Exclusive offset. @returns Attribute. */
  constructor(format: SwFormatCharFormat, start: number, end: number) {
    super(format, start, end);
    format.m_pTextAttribute = this;
    this.SetCharFormatAttr(true);
  }
  /** Changes the owning text-node backlink. @param node - Owner or detached state. @returns Nothing. */
  ChgTextNode(node: SwTextNode | undefined): void {
    this.m_pTextNode = node;
  }
  /** Returns the nullable original node. @returns Owner if bound. */
  GetpTextNode(): SwTextNode | undefined {
    return this.m_pTextNode;
  }
  /** Returns the original order among same-boundary character formats. @returns Unsigned16 sort number. */
  GetSortNumber(): number {
    return this.m_nSortNumber;
  }
  /** Writes the native unsigned16 sort number. @param value - New order. @returns Nothing. */
  SetSortNumber(value: number): void {
    this.m_nSortNumber = value & 0xffff;
  }
  /** Converts the source style notification into the original range-update value. @param hint - Original represented format hint. @returns Nothing. */
  TriggerNodeUpdate(
    hint: SwFormatChangeHint | AttrSetChangeHint | ObjectDyingHint | LegacyModifyHint,
  ): void {
    if (this.m_pTextNode === undefined) return;
    const which =
      hint.kind === "format-change"
        ? RES_UPDATEATTR_FMT_CHG
        : hint.kind === "attr-set-change"
          ? RES_UPDATEATTR_ATTRSET_CHG
          : hint.kind === "object-dying"
            ? RES_UPDATEATTR_OBJECTDYING
            : hint.GetWhich();
    const update = new SwUpdateAttr(this.GetStart(), this.GetEnd(), which);
    this.m_pTextNode.TriggerNodeUpdate(new UpdateAttrHint(update, update));
  }
  /** Retains concrete identity and sort number for the existing snapshot boundary. @param format - Copied item. @param start - Start. @param end - End. @returns Detached attribute. */
  protected override createRangeClone(
    format: SwFormatCharFormat,
    start: number,
    end: number,
  ): SwTextCharFormat {
    const clone = new SwTextCharFormat(format, start, end);
    clone.SetSortNumber(this.GetSortNumber());
    return clone;
  }
}

/** JS binding of the nesting attribute's independent SwClient base; the callback borrows the actual attribute. */
class TextNestingClient extends SwClient {
  private readonly owner: WeakRef<SwTextINetFormat | SwTextRuby>;
  /** Binds native multiple inheritance without a second document/style graph. @param owner - Actual attribute. @returns Client base. */
  public constructor(owner: SwTextINetFormat | SwTextRuby) {
    super();
    this.owner = new WeakRef(owner);
    internetFormatFinalizers.register(owner, new WeakRef(this));
  }
  /** Original virtual dispatch; source SwTextINetFormat does not call the SwClient default handler. @param source - Original owner. @param hint - Original hint. @returns Nothing. */
  protected override SwClientNotify(source: SwModify, hint: SwModelHint): void {
    void source;
    const owner = this.owner.deref();
    if (owner === undefined) this.EndListeningAll();
    else if (hint.kind === "model-transaction") {
      // Existing browser batches are unpacked before the original native virtual filter.
      for (const nested of hint.hints) owner.SwClientNotify(source, nested);
    } else owner.SwClientNotify(source, hint);
  }
}
/** Actual JS collection binds destruction of the borrowed native SwClient base; no refcount/provider is emulated. */
const internetFormatFinalizers = new FinalizationRegistry<WeakRef<SwClient>>(
  /** Releases the registered native base when its text attribute is unreachable. @param client - Borrowed native base. @returns Nothing. */
  (client) => client.deref()?.Dispose(),
);

/** Concrete native Writer ruby node with locked nesting and independent reading styles. */
export class SwTextRuby extends SwTextAttrNesting<SwFormatRuby> {
  private node: SwTextNode | undefined;
  private readonly client = new TextNestingClient(this);

  /** Attaches the non-shareable item to the native range. @param format - Owned ruby item. @param start - Inclusive offset. @param end - Exclusive offset. @returns Range. */
  constructor(format: SwFormatRuby, start: number, end: number) {
    super(format, start, end);
    format.m_pTextAttr = this;
  }

  /** Connects the original default Ruby Text style at insertion. @param node - Actual text owner. @returns Nothing. */
  InitRuby(node: SwTextNode): void {
    this.ChgTextNode(node);
    this.EndListeningAll();
    node.GetDoc().GetCharFormatFromPool(SwPoolFormatId.CHR_RUBYTEXT)?.Add(this.client);
  }

  /** Sets the native node backlink. @param node - Owning paragraph, if attached. @returns Nothing. */
  ChgTextNode(node: SwTextNode | undefined): void {
    if (node !== this.node) this.EndListeningAll();
    this.node = node;
  }

  /** Removes the attribute's style listener. @returns Nothing. */
  EndListeningAll(): void {
    this.client.EndListeningAll();
  }

  /** Returns the character style currently registered by the live ruby range. @returns Registered style owner. */
  GetRegisteredIn(): SwModify | undefined {
    return this.client.GetRegisteredIn();
  }

  /** Resolves the original ruby character style independently of the base text. @returns Native style if the field has a reading. */
  GetCharFormat(): SwCharFormat | undefined {
    this.EndListeningAll();
    if (!this.node || this.format.GetText().getLength() === 0) return undefined;
    const doc = this.node.GetDoc();
    const name = this.format.GetCharFormatName();
    const id = name ? this.format.GetCharFormatId() : SwPoolFormatId.CHR_RUBYTEXT;
    const style = IsPoolUserFormat(id)
      ? doc.FindCharFormatByName(name)
      : doc.GetCharFormatFromPool(id);
    style?.Add(this.client);
    return style;
  }

  /** Emits the original range updates when the reading style changes. @param _source - Style owner. @param hint - Native notification. @returns Nothing. */
  SwClientNotify(_source: SwModify, hint: SwModelHint): void {
    const which =
      hint.kind === "format-change"
        ? RES_UPDATEATTR_FMT_CHG
        : hint.kind === "attr-set-change"
          ? RES_UPDATEATTR_ATTRSET_CHG
          : hint.kind === "object-dying"
            ? RES_UPDATEATTR_OBJECTDYING
            : hint.kind === "legacy-modify"
              ? hint.GetWhich()
              : 0;
    if (which && this.node) {
      const update = new SwUpdateAttr(this.GetStart(), this.GetEnd(), which);
      this.node.TriggerNodeUpdate(new UpdateAttrHint(update, update));
    }
  }

  /** Clones a ruby range independently of the currently bound node. @param format - Detached format. @param start - Inclusive offset. @param end - Exclusive offset. @returns Native ruby text attribute. */
  protected override createRangeClone(
    format: SwFormatRuby,
    start: number,
    end: number,
  ): SwTextRuby {
    return new SwTextRuby(format, start, end);
  }
}
