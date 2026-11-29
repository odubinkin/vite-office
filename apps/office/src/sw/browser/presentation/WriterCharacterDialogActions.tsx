/** @fileoverview Original Character properties and template dialog actions. */
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";

/** Presents actions from the Character properties or named template controller. @param props - Available actions and native bindings. @returns Dialog footer. */
export function WriterCharacterDialogActions({
  named,
  canInherit,
  onReset,
  onCancel,
  onInherit,
  onApply,
}: Readonly<{
  named: boolean;
  canInherit: boolean;
  onReset: () => void;
  onCancel: () => void;
  onInherit: () => void;
  onApply: () => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  return (
    <div className="writer-dialog-actions">
      {named && (
        <button type="button" onClick={onInherit} disabled={!canInherit}>
          {localization.GetText("writer.style.reset-to-parent", "Reset to Parent")}
        </button>
      )}
      <button type="button" className="mr-auto" onClick={onReset}>
        {localization.GetText("writer.character.reset", "Reset")}
      </button>
      <button type="button" onClick={onCancel}>
        {localization.GetText("writer.character.cancel", "Cancel")}
      </button>
      {named && (
        <button type="button" onClick={onApply}>
          {localization.GetText("writer.style.apply", "Apply")}
        </button>
      )}
      <button type="submit" className="writer-dialog-primary" value="ok">
        {localization.GetText("writer.character.ok", "OK")}
      </button>
    </div>
  );
}
