/** @fileoverview Presents the original Edit Sections tree and transactional properties. */
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { ChevronDown, ChevronRight, EyeOff, LockKeyhole } from "lucide-react";
import { useBrowserLocalization } from "../../../framework/browser/localization/browser-localization-context";
import type { FieldUnit } from "../../../tools/inc/fldunit";
import type { SectionLayoutOptions } from "../../source/core/docnode/ndsect-update";
import type { EditSectionResult, EditSectionRow } from "../../source/uibase/dialog/regionsw";
import { WriterDialogHeader } from "./WriterDialogHeader";
import { WriterSectionOptionsDialog } from "./WriterSectionOptionsDialog";

/** Projects retained section rows after a staged removal or a collapsed ancestor. */
interface SectionTreeRow {
  readonly section: EditSectionRow;
  readonly level: number;
  readonly parent?: number;
}

/** Reparents children in the draft tree when their section wrapper is staged for removal. @param sections - Original and edited rows. @param removed - Staged removals. @returns Current visible hierarchy before disclosure filtering. */
function sectionTree(
  sections: readonly EditSectionRow[],
  removed: ReadonlySet<number>,
): SectionTreeRow[] {
  const byId = new Map(
    sections.map(
      /** Indexes the native row owners. @param section - Section properties. @returns Identity and section. */
      (section) => [section.id, section],
    ),
  );
  const levels = new Map<number, number>();
  const result: SectionTreeRow[] = [];
  for (const section of sections) {
    if (removed.has(section.id)) continue;
    let parent = section.parent;
    while (parent !== undefined && removed.has(parent)) parent = byId.get(parent)?.parent;
    const level = parent === undefined ? 1 : (levels.get(parent) ?? 0) + 1;
    levels.set(section.id, level);
    result.push({ section, level, ...(parent === undefined ? {} : { parent }) });
  }
  return result;
}

/** Reads the native common check state across a row selection. @param rows - Selected draft rows. @param key - Represented check field. @returns Common value, or undefined for mixed selection. */
function commonFlag(
  rows: readonly EditSectionRow[],
  key: "hidden" | "protected" | "hasPassword",
): boolean | undefined {
  const value = rows[0]?.[key];
  // UpdateFromSelection assigns the hidden and protected comparisons for every row.
  if (key !== "hasPassword") return rows.at(-1)?.[key] === value ? value : undefined;
  return rows.every(
    /** Compares each selected original property. @param row - Selected entry. @returns Whether the flag is shared. */
    (row) => row[key] === value,
  )
    ? value
    : undefined;
}

/** Projects a native property checkbox including its mixed-selection state. @param props - Label and checkbox state. @returns Native browser checkbox. */
function SectionCheck({
  label,
  value,
  disabled,
  change,
}: Readonly<{
  label: string;
  value: boolean | undefined;
  disabled: boolean;
  change?: (checked: boolean) => void;
}>): React.JSX.Element {
  return (
    <label className="flex items-center gap-2">
      <input
        type="checkbox"
        checked={value === true}
        disabled={disabled}
        ref={
          /** Syncs the browser checkbox's out-of-band mixed flag. @param input - Mounted check. @returns Nothing. */
          (input) => {
            if (input) input.indeterminate = value === undefined && !disabled;
          }
        }
        onChange={
          /** Updates the authored section property. @param event - Native input event. @returns Nothing. */
          (event) => change?.(event.currentTarget.checked)
        }
      />
      {label}
    </label>
  );
}

/** Edits one transaction of named section properties. @param props - Section snapshot and original dialog completion callbacks. @returns Mounted Edit Sections dialog. */
export function WriterEditSectionDialog({
  sections,
  selected,
  unit,
  pageWidth,
  onCancel,
  onSubmit,
}: Readonly<{
  sections: readonly EditSectionRow[];
  selected: number;
  unit: FieldUnit;
  pageWidth: number;
  onCancel: () => void;
  onSubmit: (result: EditSectionResult) => void;
}>): React.JSX.Element {
  const localization = useBrowserLocalization();
  const [draft, setDraft] = useState(sections);
  const [showOptions, setShowOptions] = useState(false);
  const optionsButton = useRef<HTMLButtonElement>(null);
  const [selection, setSelection] = useState<readonly number[]>([selected]);
  const [removed, setRemoved] = useState<ReadonlySet<number>>(new Set());
  const [collapsed, setCollapsed] = useState<ReadonlySet<number>>(new Set());
  const rowRefs = useRef(new Map<number, HTMLButtonElement>());
  const anchor = useRef(selected);
  const [focused, setFocused] = useState(selected);
  const selectedIds = new Set(selection);
  const tree = sectionTree(draft, removed);
  const parents = new Set(
    tree.map(
      /** Collects section parents with visible disclosure targets. @param row - Draft row. @returns Parent identity. */
      (row) => row.parent,
    ),
  );
  const hiddenBranches = new Set(collapsed);
  const visible = tree.filter(
    /** Applies each collapsed ancestor to its descendants. @param row - Logical tree row. @returns Whether to render the row. */
    (row) => {
      if (row.parent === undefined || !hiddenBranches.has(row.parent)) return true;
      hiddenBranches.add(row.section.id);
      return false;
    },
  );
  const tabStop = visible.some(
    /** Retains the roving tab stop when its row remains visible. @param row - Visible section. @returns Whether it has focus. */
    (row) => row.section.id === focused,
  )
    ? focused
    : visible[0]?.section.id;
  const chosen = draft.filter(
    /** Resolves the selected original section drafts. @param section - Draft row. @returns Whether selected. */
    (section) => selectedIds.has(section.id) && !removed.has(section.id),
  );
  const only = chosen.length === 1 ? chosen[0] : undefined;
  const locked =
    chosen.length === 0 ||
    chosen.some(
      /** Applies the source password admission to property edits and removal. @param section - Selected section. @returns Whether password validation is required. */
      (section) => section.hasPassword,
    );
  const hide = commonFlag(chosen, "hidden");
  const protect = commonFlag(chosen, "protected");
  const condition = chosen[0]?.condition ?? "";
  const commonCondition = chosen.every(
    /** The source keeps any mismatch across the entire selection. @param row - Selected section. @returns Whether its expression matches the first row. */
    (row) => row.condition === condition,
  );

  useEffect(
    /** Gives keyboard focus to the source's initially selected section. @returns Nothing. */
    () => rowRefs.current.get(selected)?.focus(),
    [selected],
  );

  /** Applies the same authored property delta to the selected rows. @param values - Changed section properties. @returns Nothing. */
  function update(
    values: Partial<Pick<EditSectionRow, "name" | "hidden" | "protected" | "condition" | "layout">>,
  ): void {
    setDraft(
      /** Preserves other snapshots. @param previous - Current drafts. @returns Updated drafts. */
      (previous) =>
        previous.map(
          /** Applies this edit to the current selection. @param row - Draft properties. @returns Updated row. */
          (row) => (selectedIds.has(row.id) ? { ...row, ...values } : row),
        ),
    );
  }

  /** Selects native rows using the tree's ordinary extending and toggling modifiers. @param id - Active section. @param extend - Shift selection. @param toggle - Primary modifier selection. @returns Nothing. */
  function select(id: number, extend: boolean, toggle: boolean): void {
    if (extend) {
      const left = visible.findIndex(
        /** Finds the stable range anchor. @param row - Visible row. @returns Whether it is the anchor. */
        (row) => row.section.id === anchor.current,
      );
      const right = visible.findIndex(
        /** Finds the new moving endpoint. @param row - Visible row. @returns Whether it is the endpoint. */
        (row) => row.section.id === id,
      );
      if (left >= 0 && right >= 0) {
        setSelection(
          visible.slice(Math.min(left, right), Math.max(left, right) + 1).map(
            /** Collects range members in document order. @param row - Visible row. @returns Row identity. */
            (row) => row.section.id,
          ),
        );
        return;
      }
    }
    anchor.current = id;
    setSelection(
      !toggle
        ? [id]
        : selectedIds.has(id)
          ? selection.filter(
              /** Removes this row from the selection. @param item - Selected identity. @returns Whether retained. */
              (item) => item !== id,
            )
          : [...selection, id],
    );
  }

  /** Changes the visible expansion of one native section row. @param id - Group row. @returns Nothing. */
  function toggle(id: number): void {
    const next = new Set(collapsed);
    if (!next.delete(id)) next.add(id);
    setCollapsed(next);
  }

  /** Implements keyboard movement and the original tree disclosure commands. @param event - Native row keyboard event. @param index - Visible row index. @returns Nothing. */
  function onTreeKey(event: KeyboardEvent<HTMLButtonElement>, index: number): void {
    const row = visible[index];
    if (!row) return;
    const id = row.section.id;
    const primary = event.ctrlKey || event.metaKey;
    let target: number | undefined;
    if (event.key === "ArrowDown") target = visible[index + 1]?.section.id;
    else if (event.key === "ArrowUp") target = visible[index - 1]?.section.id;
    else if (event.key === "Home") target = visible[0]?.section.id;
    else if (event.key === "End") target = visible.at(-1)?.section.id;
    else if (event.key === "ArrowRight" && collapsed.has(id)) toggle(id);
    else if (event.key === "ArrowRight" && visible[index + 1]?.parent === id)
      target = visible[index + 1]?.section.id;
    else if (event.key === "ArrowLeft" && visible[index + 1]?.parent === id) toggle(id);
    else if (event.key === "ArrowLeft") target = row.parent;
    else if (event.key === " ") select(id, event.shiftKey, primary);
    else if (event.key !== "Enter") return;
    event.preventDefault();
    if (target !== undefined) {
      if (!primary || event.shiftKey) select(target, event.shiftKey, false);
      rowRefs.current.get(target)?.focus();
    }
  }

  /** Stages removals and keeps the section children in the tree. @returns Nothing. */
  function remove(): void {
    setRemoved(new Set([...removed, ...selection]));
    setSelection([]);
  }

  /** Closes the nested notebook and restores keyboard focus to its opener. @returns Nothing. */
  function closeOptions(): void {
    setShowOptions(false);
    requestAnimationFrame(
      /** Returns focus after the outer dialog is active again. @returns Nothing. */
      () => optionsButton.current?.focus(),
    );
  }

  /** Retains accepted Options values only in the outer draft. @param layout - Nested dialog values. @returns Nothing. */
  function acceptOptions(layout: SectionLayoutOptions): void {
    update({ layout });
    closeOptions();
  }

  /** Sends only actual changes to the native dialog command. @returns Nothing. */
  function submit(): void {
    const changes: EditSectionResult["changes"][number][] = [];
    for (const [index, row] of draft.entries()) {
      const original = sections[index];
      if (!original || original.hasPassword) continue;
      const layout = {
        ...(row.layout.before === original.layout.before &&
        row.layout.after === original.layout.after
          ? {}
          : { indents: { before: row.layout.before, after: row.layout.after } }),
        ...(row.layout.background === original.layout.background
          ? {}
          : { background: row.layout.background }),
      };
      const changedLayout = Object.keys(layout).length !== 0;
      if (removed.has(row.id)) {
        changes.push({ id: row.id, remove: true });
      } else if (
        row.name !== original.name ||
        row.hidden !== original.hidden ||
        row.condition !== original.condition ||
        row.protected !== original.protected ||
        changedLayout
      ) {
        changes.push({
          id: row.id,
          ...(changedLayout ? { layout } : {}),
          ...(row.name === original.name ? {} : { name: row.name }),
          ...(row.hidden === original.hidden ? {} : { hidden: row.hidden }),
          ...(row.condition === original.condition ? {} : { condition: row.condition }),
          ...(row.protected === original.protected ? {} : { protected: row.protected }),
        });
      }
    }
    onSubmit({ changes });
  }

  const title = localization.GetText("writer.sections.title", "Edit Sections");
  const sectionLabel = localization.GetText("writer.sections.section", "Section");
  const invalid = draft.some(
    /** Checks native nonempty name admission. @param section - Draft values. @returns Whether the name is missing. */
    (section) => !removed.has(section.id) && section.name === "",
  );
  const editor = (
    <div
      role="dialog"
      inert={showOptions}
      aria-hidden={showOptions || undefined}
      aria-modal="true"
      aria-label={title}
      data-writer-modal="true"
      className="fixed inset-0 z-50 grid place-items-center bg-slate-950/40 p-4"
      onKeyDown={
        /** Cancels the entire section transaction for Escape. @param event - Native key event. @returns Nothing. */
        (event) => {
          if (event.key !== "Escape") return;
          event.stopPropagation();
          onCancel();
        }
      }
    >
      <form
        data-writer-modal-panel="true"
        className="w-full max-w-3xl bg-white"
        onSubmit={
          /** Commits the dialog transaction. @param event - Native submit. @returns Nothing. */
          (event) => {
            event.preventDefault();
            if (!invalid) submit();
          }
        }
      >
        <WriterDialogHeader title={title} onClose={onCancel} />
        <div className="writer-dialog-content grid gap-4 sm:grid-cols-2">
          <fieldset className="min-w-0 rounded border border-slate-200 p-3">
            <legend className="px-1">{sectionLabel}</legend>
            <input
              aria-label={localization.GetText("writer.sections.name", "Section name")}
              value={only?.name ?? ""}
              disabled={!only || locked}
              className="w-full rounded border border-slate-300 px-2 py-1"
              onChange={
                /** Edits the selected row name. @param event - Native input event. @returns Nothing. */
                (event) => update({ name: event.currentTarget.value })
              }
            />
            <div
              role="tree"
              aria-label={sectionLabel}
              aria-multiselectable="true"
              className="mt-2 h-64 overflow-auto rounded border border-slate-200 p-1"
            >
              {visible.map(
                /** Projects one depth-aware native tree row. @param row - Current section row. @param index - Visible position. @returns Accessible tree item. */
                ({ section, level }, index) => {
                  const id = section.id;
                  const children = parents.has(id);
                  const expanded = !collapsed.has(id);
                  return (
                    <div
                      key={id}
                      className="flex items-center"
                      style={{ paddingInlineStart: (level - 1) * 12 }}
                    >
                      {children ? (
                        <button
                          type="button"
                          tabIndex={-1}
                          aria-label={expanded ? "Collapse" : "Expand"}
                          onClick={
                            /** Changes disclosure state. @returns Nothing. */ () => toggle(id)
                          }
                        >
                          {expanded ? <ChevronDown size={14} /> : <ChevronRight size={14} />}
                        </button>
                      ) : (
                        <span className="w-3.5 shrink-0" />
                      )}
                      <button
                        type="button"
                        role="treeitem"
                        aria-level={level}
                        aria-selected={selectedIds.has(id)}
                        aria-expanded={children ? expanded : undefined}
                        tabIndex={id === tabStop ? 0 : -1}
                        onFocus={
                          /** Tracks keyboard focus separately from the selection anchor. @returns Nothing. */ () =>
                            setFocused(id)
                        }
                        className="flex min-w-0 flex-1 items-center gap-1 truncate px-1 text-left aria-selected:bg-indigo-100"
                        ref={
                          /** Retains the button for keyboard focus. @param button - Mounted row. @returns Nothing. */
                          (button) => {
                            if (button) rowRefs.current.set(id, button);
                            else rowRefs.current.delete(id);
                          }
                        }
                        onClick={
                          /** Applies original row selection modifiers. @param event - Row click. @returns Nothing. */
                          (event) => select(id, event.shiftKey, event.ctrlKey || event.metaKey)
                        }
                        onKeyDown={
                          /** Moves or extends the tree selection. @param event - Row key event. @returns Nothing. */
                          (event) => onTreeKey(event, index)
                        }
                      >
                        {section.hidden && <EyeOff aria-hidden="true" size={13} />}
                        {section.protected && <LockKeyhole aria-hidden="true" size={13} />}
                        <span className="truncate">{section.name}</span>
                      </button>
                    </div>
                  );
                },
              )}
            </div>
          </fieldset>
          <div className="grid content-start gap-3">
            <fieldset disabled className="grid gap-1 rounded border border-slate-200 p-3">
              <legend className="px-1">
                {localization.GetText("writer.sections.link", "Link")}
              </legend>
              <SectionCheck
                label={localization.GetText("writer.sections.link", "Link")}
                value={!!only?.link}
                disabled
              />
              <label className="grid gap-1">
                {localization.GetText("writer.sections.file-name", "File name")}
                <input
                  value={only?.link?.url ?? ""}
                  className="w-full rounded border px-2 py-1"
                  readOnly
                />
              </label>
              <label className="grid gap-1">
                {sectionLabel}
                <input
                  value={only?.link?.region ?? ""}
                  className="w-full rounded border px-2 py-1"
                  readOnly
                />
              </label>
            </fieldset>
            <fieldset className="grid gap-1 rounded border border-slate-200 p-3">
              <legend className="px-1">
                {localization.GetText("writer.sections.write-protection", "Write Protection")}
              </legend>
              <SectionCheck
                label={localization.GetText("writer.sections.protect", "Protect")}
                value={protect}
                disabled={locked}
                change={
                  /** Updates native section protection. @param value - New check value. @returns Nothing. */ (
                    value,
                  ) => update({ protected: value })
                }
              />
              <SectionCheck
                label={localization.GetText("writer.sections.with-password", "With password")}
                value={commonFlag(chosen, "hasPassword")}
                disabled
              />
            </fieldset>
            <fieldset className="grid gap-1 rounded border border-slate-200 p-3">
              <legend className="px-1">
                {localization.GetText("writer.sections.hide", "Hide")}
              </legend>
              <SectionCheck
                label={localization.GetText("writer.sections.hide", "Hide")}
                value={hide}
                disabled={locked}
                change={
                  /** Updates native section visibility. @param value - New check value. @returns Nothing. */ (
                    value,
                  ) => update({ hidden: value })
                }
              />
              <label className="grid gap-1">
                {localization.GetText("writer.sections.condition", "With Condition")}
                <input
                  className="w-full rounded border border-slate-300 px-2 py-1"
                  value={commonCondition ? condition : ""}
                  disabled={locked || hide !== true || !commonCondition}
                  onChange={
                    /** Retains the native source expression. @param event - Input update. @returns Nothing. */
                    (event) => update({ condition: event.currentTarget.value })
                  }
                />
              </label>
            </fieldset>
          </div>
        </div>
        <div className="writer-dialog-footer">
          <button
            ref={optionsButton}
            type="button"
            className="writer-dialog-secondary"
            disabled={!only || locked}
            onClick={
              /** Opens the format notebook for the single selected section. @returns Nothing. */
              () => setShowOptions(true)
            }
          >
            {localization.GetText("writer.sections.open-options", "Options…")}
          </button>
          <button
            type="button"
            className="writer-dialog-secondary mr-auto"
            onClick={remove}
            disabled={locked}
          >
            {localization.GetText("writer.sections.remove", "Remove")}
          </button>
          <button type="button" className="writer-dialog-secondary" onClick={onCancel}>
            {localization.GetText("writer.common.cancel", "Cancel")}
          </button>
          <button type="submit" className="writer-dialog-primary" disabled={invalid}>
            {localization.GetText("writer.common.ok", "OK")}
          </button>
        </div>
      </form>
    </div>
  );
  return (
    <>
      {editor}
      {showOptions && only && (
        <WriterSectionOptionsDialog
          options={only.layout}
          unit={unit}
          pageWidth={pageWidth}
          onCancel={closeOptions}
          onSubmit={acceptOptions}
        />
      )}
    </>
  );
}
