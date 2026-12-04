/** @fileoverview Source Calc Descriptive Statistics modeless child layout. */
import { descriptiveStatisticsTitle } from "../../../source/ui/StatisticsDialogs/DescriptiveStatisticsDialog";
import {
  ScStatisticsInputOutputDialog,
  type StatisticsInputOutputDialogProps,
} from "./ScStatisticsInputOutputDialog";

/** Binds the original descriptive statistics document to its shared dialog layout. @param props - Modeless child bindings. @returns Descriptive Statistics child. */
export function ScDescriptiveStatisticsDialog(
  props: Omit<StatisticsInputOutputDialogProps, "title">,
): React.JSX.Element {
  return <ScStatisticsInputOutputDialog {...props} title={descriptiveStatisticsTitle} />;
}
