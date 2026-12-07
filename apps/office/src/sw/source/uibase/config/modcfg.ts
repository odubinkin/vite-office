/** @fileoverview Native Writer table input and automatic caption preferences from modcfg.cxx. */
import {
  CreateCaptionOption,
  WRITER_CAPTION_OBJECTS,
  type InsCaptionOpt,
  type SwCapObjType,
} from "./caption";

/** Platform configuration for the consumed Office.Writer and Office.WriterWeb table properties. */
export interface SwTableConfiguration {
  readonly Get: (name: string, fallback: boolean) => boolean;
  readonly Put: (name: string, value: boolean) => void;
}

/** Native table input settings, scoped independently to Writer or Writer/Web. */
export class SwTableConfig {
  private readonly prefix: string;
  private numberRecognition: boolean;
  private numberFormatRecognition: boolean;
  private alignment = false;
  private splitVerticalByDefault = false;

  /** Loads the pinned schema defaults and any stored values. @param web - Writer/Web mode. @param configuration - Optional platform configuration. @returns Table preferences. */
  public constructor(
    web: boolean,
    private configuration?: SwTableConfiguration,
  ) {
    this.prefix = `Office.${web ? "WriterWeb" : "Writer"}/Table/Input/`;
    this.numberRecognition = web;
    this.numberFormatRecognition = web;
    if (configuration) this.Load(configuration);
  }

  /** Binds browser preference storage and loads the original properties. @param configuration - Platform provider. @returns Nothing. */
  public Load(configuration: SwTableConfiguration): void {
    this.configuration = configuration;
    this.numberRecognition = configuration.Get(
      this.prefix + "NumberRecognition",
      this.numberRecognition,
    );
    this.numberFormatRecognition = configuration.Get(
      this.prefix + "NumberFormatRecognition",
      this.numberFormatRecognition,
    );
    this.alignment = configuration.Get(this.prefix + "Alignment", this.alignment);
    this.splitVerticalByDefault = configuration.Get(
      this.prefix + "SplitVerticalByDefault",
      this.splitVerticalByDefault,
    );
  }

  /** Reads the original Writer or Writer/Web split direction preference. @returns Whether to default to the vertical split. */
  public IsSplitVerticalByDefault(): boolean {
    return this.splitVerticalByDefault;
  }

  /** Persists the last confirmed split direction in the original application preference. @param value - Vertical split direction. @returns Nothing. */
  public SetSplitVerticalByDefault(value: boolean): void {
    this.splitVerticalByDefault = value;
    this.configuration?.Put(this.prefix + "SplitVerticalByDefault", value);
  }

  /** Reads whether input into a cell is recognized as numeric. @returns Number recognition state. */
  public IsInsTableFormatNum(): boolean {
    return this.numberRecognition;
  }

  /** Writes the original module-level NumberRecognition setting. @param value - Whether recognition is enabled. @returns Nothing. */
  public SetInsTableFormatNum(value: boolean): void {
    this.numberRecognition = value;
    this.configuration?.Put(this.prefix + "NumberRecognition", value);
  }

  /** Reads whether recognized types override a cell's explicit format. @returns Format recognition state. */
  public IsInsTableChangeNumFormat(): boolean {
    return this.numberFormatRecognition;
  }

  /** Writes the original format recognition preference. @param value - Whether recognized formats override the old format. @returns Nothing. */
  public SetInsTableChangeNumFormat(value: boolean): void {
    this.numberFormatRecognition = value;
    this.configuration?.Put(this.prefix + "NumberFormatRecognition", value);
  }

  /** Reads whether numeric paragraphs and boxes are automatically aligned. @returns Alignment preference. */
  public IsInsTableAlignNum(): boolean {
    return this.alignment;
  }

  /** Writes the original table input alignment preference. @param value - Whether numbers should be aligned. @returns Nothing. */
  public SetInsTableAlignNum(value: boolean): void {
    this.alignment = value;
    this.configuration?.Put(this.prefix + "Alignment", value);
  }
}

/** Primitive platform properties read by the native Insert/Caption configuration owner. */
export interface SwInsertConfiguration {
  Get<T extends string | boolean | number>(name: string, fallback: T): T;
  Put(name: string, value: string | boolean | number): void;
}

const captionPath = "Office.Writer/Insert/Caption/";
const captionProperties = {
  category: "Category",
  numbering: "Numbering",
  numberSeparator: "NumberingSeparator",
  caption: "CaptionText",
  delimiter: "Delimiter",
  level: "Level",
  position: "Position",
  characterStyle: "CharacterStyle",
  copyAttributes: "ApplyAttributes",
} as const;

const captionKeys = Object.keys(captionProperties) as (keyof typeof captionProperties)[];

/** Owns native Writer insertion preferences for the caption dialog and insertion commands. */
export class SwInsertConfig {
  private readonly options = new Map<SwCapObjType, InsCaptionOpt>();
  private automatic = false;
  private numberingFirst = false;
  private configuration: SwInsertConfiguration | undefined;

  /** Loads native caption properties from the existing platform storage. @param configuration - Browser preference provider. @returns Nothing. */
  public Load(configuration: SwInsertConfiguration): void {
    if (this.configuration) return;
    this.configuration = configuration;
    this.automatic = configuration.Get(captionPath + "Automatic", this.automatic);
    this.numberingFirst = configuration.Get(
      captionPath + "CaptionOrderNumberingFirst",
      this.numberingFirst,
    );
    for (const type of WRITER_CAPTION_OBJECTS) {
      const path = captionPath + "WriterObject/" + type + "/";
      const current = this.options.get(type) ?? { ...CreateCaptionOption(), delimiter: "." };
      this.options.set(type, {
        enabled: configuration.Get(path + "Enable", current.enabled),
        category: configuration.Get(path + "Settings/Category", current.category),
        numbering: configuration.Get(path + "Settings/Numbering", current.numbering),
        numberSeparator: configuration.Get(
          path + "Settings/NumberingSeparator",
          current.numberSeparator,
        ),
        caption: configuration.Get(path + "Settings/CaptionText", current.caption),
        delimiter: configuration.Get(path + "Settings/Delimiter", current.delimiter),
        level: configuration.Get(path + "Settings/Level", current.level),
        position: configuration.Get(path + "Settings/Position", current.position),
        characterStyle: configuration.Get(path + "Settings/CharacterStyle", current.characterStyle),
        copyAttributes:
          type === "Graphic"
            ? configuration.Get(path + "Settings/ApplyAttributes", current.copyAttributes)
            : false,
      });
    }
  }

  /** Reads automatic caption admission for the actual Writer view mode. @param web - Writer/Web mode. @returns Whether caption insertion is enabled. */
  public IsInsWithCaption(web: boolean): boolean {
    return !web && this.automatic;
  }

  /** Stores the original automatic insertion gate. @param automatic - Whether at least one row is enabled. @returns Nothing. */
  public SetInsWithCaption(automatic: boolean): void {
    this.automatic = automatic;
    this.configuration?.Put(captionPath + "Automatic", automatic);
  }

  /** Reads the profile's caption order used by both dialogs. @returns Whether numbering precedes category. */
  public IsCaptionOrderNumberingFirst(): boolean {
    return this.numberingFirst;
  }

  /** Stores the shared Caption Order property. @param numberingFirst - Whether numbering precedes category. @returns Nothing. */
  public SetCaptionOrderNumberingFirst(numberingFirst: boolean): void {
    this.numberingFirst = numberingFirst;
    this.configuration?.Put(captionPath + "CaptionOrderNumberingFirst", numberingFirst);
  }

  /** Reads the native object-specific caption preferences. @param type - Writer object kind. @returns Current caption record. */
  public GetCapOption(type: SwCapObjType): InsCaptionOpt {
    return this.options.get(type) ?? CreateCaptionOption();
  }

  /** Commits the original object-specific settings. @param type - Writer object kind. @param options - Accepted record. @returns Nothing. */
  public SetCapOption(type: SwCapObjType, options: InsCaptionOpt): void {
    this.options.set(type, { ...options });
    const configuration = this.configuration;
    if (!configuration) return;
    const path = captionPath + "WriterObject/" + type + "/";
    configuration.Put(path + "Enable", options.enabled);
    for (const key of captionKeys)
      if (key !== "copyAttributes" || type === "Graphic")
        configuration.Put(path + "Settings/" + captionProperties[key], options[key]);
  }
}
