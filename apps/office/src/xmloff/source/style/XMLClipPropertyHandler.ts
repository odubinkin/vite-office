/** @fileoverview Native XMLClipPropertyHandler for ODF graphic crop. */
import { GraphicCrop } from "../../../offapi/com/sun/star/text/GraphicCrop";
import { SvXMLUnitConverter } from "../core/xmluconv";

const converter = new SvXMLUnitConverter("mm100");

/** Reads the four native ODF crop edges, including ODF 1.1 and auto. @param value - Original fo:clip. @returns Crop in 1/100 mm. */
export function importGraphicClip(value: string | null): GraphicCrop | undefined {
  const match = value?.match(/^rect\((.*)\)$/u);
  if (!match) return undefined;
  const body = match[1] ?? "";
  const sides = body.includes(",") ? body.split(",") : body.trim().split(/ +/u);
  if (sides.length !== 4) return undefined;
  const result: number[] = [];
  for (const side of sides) {
    const token = side.trim();
    const length = token === "auto" ? 0 : converter.convertMeasureToCore(token);
    if (length === null) return undefined;
    result.push(Math.abs(length) > 400000 ? 0 : length);
  }
  return new GraphicCrop(result[0], result[2], result[3], result[1]);
}

/** Writes the original fo:clip order. @param value - Crop in 1/100 mm. @returns ODF clip or absence. */
export function exportGraphicClip(value: GraphicCrop | undefined): string | undefined {
  if (!value) return undefined;
  const { Top, Right, Bottom, Left } = value;
  return `rect(${converter.convertMeasureToXML(Top)}, ${converter.convertMeasureToXML(Right)}, ${converter.convertMeasureToXML(Bottom)}, ${converter.convertMeasureToXML(Left)})`;
}
