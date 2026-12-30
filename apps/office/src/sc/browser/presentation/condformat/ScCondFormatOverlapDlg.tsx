/** @fileoverview Browser response for the native conditional-format overlap question. */
import { ScSheetQuestionDlg } from "../ScSheetQuestionDlg";

/** Presents the original Yes and No choice, with Yes selected by default. @param props - Response callback. @returns Conditional-format question. */
export function ScCondFormatOverlapDlg({
  onResponse,
}: {
  readonly onResponse: (edit: boolean) => void;
}): React.JSX.Element {
  return (
    <ScSheetQuestionDlg
      title="Conditional Formatting"
      message={
        "The selected cell already contains conditional formatting. You can either edit the existing conditional format or you define a new overlapping conditional format.\n\nDo you want to edit the existing conditional format?"
      }
      onAccept={/** Edits the existing format. @returns Nothing. */ () => onResponse(true)}
      onCancel={
        /** Every non-Yes response creates an overlapping format. @returns Nothing. */ () =>
          onResponse(false)
      }
    />
  );
}
