/** @fileoverview Native Writer and Writer/Web Table/Input preferences from SwTableConfig. */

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
