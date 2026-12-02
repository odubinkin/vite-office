/** @fileoverview Browser activation of native Calc URL field destinations. */
import { text } from "../../../i18nlangtag/source/isolang/isolang.tables";
import type { SvxURLFieldConstReference } from "../../../editeng/source/items/flditem";
import { GetNameInputType } from "../../source/ui/app/inputwin.poswnd";
import type { CalcViewController } from "./calc-view-controller";

/** Hyperlink dialog data projected from a native URL field. */
export interface CalcHyperlink {
  readonly url: string;
  readonly name: string;
  readonly target: string;
}

/** Reads the original Calc hyperlink name, URL and frame. @param field - Borrowed URL field. @returns Independent dialog data. */
export function ReadCalcHyperlink(field: SvxURLFieldConstReference): CalcHyperlink {
  return {
    url: text(field.GetURL()),
    name: text(field.GetRepresentation()),
    target: text(field.GetTargetFrame()),
  };
}

/** Runs an internal document jump or hands an external URL to the browser. @param controller - Active Calc view. @param link - Original hyperlink destination. @returns Whether activation was dispatched. */
export function OpenCalcHyperlink(
  controller: CalcViewController,
  link: Pick<CalcHyperlink, "url" | "target">,
): boolean {
  if (link.url.startsWith("#")) {
    const destination = link.url.slice(1);
    const action = GetNameInputType(controller.viewData, destination);
    if (
      action.kind === "cell" ||
      action.kind === "range" ||
      action.kind === "sheet" ||
      action.kind === "name" ||
      action.kind === "database" ||
      action.kind === "row"
    ) {
      controller.ChangeAddress(destination);
      return controller.GoToAddress();
    }
    return false;
  }

  try {
    const url = new URL(link.url);
    if (!["http:", "https:", "ftp:", "mailto:"].includes(url.protocol)) return false;
    globalThis.window.open(url.href, link.target || "_blank", "noopener,noreferrer");
    return true;
  } catch {
    return false;
  }
}
