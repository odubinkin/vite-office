/** @fileoverview Original Writer compact text-format glyphs shared by office formatting toolbars. */
import { Bold, Italic, Underline } from "lucide-react";
/** Returns common formatting content without supplying document attribute state. @param commandUrl - Source command. @returns Existing Writer glyph or undefined for icon controls. */
export function getOfficeFormattingButtonContent(commandUrl: string): React.ReactNode {
  if (commandUrl === ".uno:Bold") return <Bold size={16} aria-hidden="true" />;
  if (commandUrl === ".uno:Italic") return <Italic size={16} aria-hidden="true" />;
  if (commandUrl === ".uno:Underline") return <Underline size={16} aria-hidden="true" />;
  return undefined;
}
