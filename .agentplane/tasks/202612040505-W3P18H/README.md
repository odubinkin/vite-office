---
id: "202612040505-W3P18H"
title: "Connect Calc Data Form worksheet record editing"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "data-form"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:05:17.781Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: connect the original Calc Data Form UI to native worksheet record access and history."
events:
  -
    type: "status"
    at: "2026-12-04T05:05:19.201Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Calc Data Form UI to native worksheet record access and history."
doc_version: 3
doc_updated_at: "2026-12-04T05:14:18.495Z"
doc_updated_by: "CODER"
description: "Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites."
sections:
  Summary: |-
    Connect Calc Data Form worksheet record editing

    Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.
  Scope: |-
    - In scope: Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.
    - Out of scope: unrelated refactors not required for "Connect Calc Data Form worksheet record editing".
  Plan: "Port the native ScDataFormDlg and SID_DATA_FORM lifecycle. Use the original worksheet string getter, range detection and row mutation owners, preserve the source scroll, record editing, deletion and history state transitions, and expose native browser controls in the existing Calc modal host. Document verified suspected upstream issues and preserve their behavior. Reuse the shared scalar getter in existing consolidation and merge paths."
  Verify Steps: "Port the pinned blank-sheet A1:A10 Data Form dialog UI test. Verify explicit and cursor-discovered ranges, hidden columns, field editing, record scrolling, New, Previous, Next, Restore, Delete, and native Undo and Redo outcomes. Run affected Calc suites for Data Form, scalar input, row deletion, consolidation, worksheet dialogs and clipboard undo. Verify typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    The original Data Form command opens from the Calc Data menu. It reads marked ranges or infers the data region from the cursor using the native limits and header rules. Browser inputs expose the source field grid, record caption, scrollbar and New, Delete, Restore, Previous Record, Next Record and Close actions. Hidden worksheet columns stay outside the edit controls.

    The original record write path uses Calc's native string admission and numeric value snapshots. Delete shifts cells in the form's source columns and clears native history. Undo and Redo restore the source value-only state. Repeat retains the original eligibility and no-op behavior. CALC-1036 through CALC-1039 document the preserved limitations. The browser form uses the shared disabled Help control.

    The original ScDocument getter now provides formatted display strings for form fields, merge and consolidation. Both scalar write overloads share the same core module. Calc history reconciliation restores the Consolidate result tab after either direction and the Data Form tab after Undo, using the original view operations.

    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-data-form calc-consolidation document.scalar document.rows calc-merge-cells merge-refresh cell-merge-history calc-sheet-commands calc-cell-clipboard calc-filtered-clipboard clipboard-undo-copy clipboard-undo-init calc-fill-series`. Result pass. 102 tests in 13 suites, including the pinned A1:A10 scenario and five new form cases. Evidence in `output/calc-next/dataform-final-tests.log`.
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-data-form calc-consolidation document.scalar calc-merge-cells calc-cell-clipboard document-string-input`. Result pass. 48 tests in 6 suites recheck the final scalar setter projection and consuming views. Evidence in `output/calc-next/dataform-final-scalar-tests.log`.
    - Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
    - Command `tsx output/calc-next/dataform-provenance.ts`. Result pass. One capability record, 43 resolved markers and 14 runtime modules with no semantic violations.
id_source: "generated"
---
## Summary

Connect Calc Data Form worksheet record editing

Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.

## Scope

- In scope: Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.
- Out of scope: unrelated refactors not required for "Connect Calc Data Form worksheet record editing".

## Plan

Port the native ScDataFormDlg and SID_DATA_FORM lifecycle. Use the original worksheet string getter, range detection and row mutation owners, preserve the source scroll, record editing, deletion and history state transitions, and expose native browser controls in the existing Calc modal host. Document verified suspected upstream issues and preserve their behavior. Reuse the shared scalar getter in existing consolidation and merge paths.

## Verify Steps

Port the pinned blank-sheet A1:A10 Data Form dialog UI test. Verify explicit and cursor-discovered ranges, hidden columns, field editing, record scrolling, New, Previous, Next, Restore, Delete, and native Undo and Redo outcomes. Run affected Calc suites for Data Form, scalar input, row deletion, consolidation, worksheet dialogs and clipboard undo. Verify typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

The original Data Form command opens from the Calc Data menu. It reads marked ranges or infers the data region from the cursor using the native limits and header rules. Browser inputs expose the source field grid, record caption, scrollbar and New, Delete, Restore, Previous Record, Next Record and Close actions. Hidden worksheet columns stay outside the edit controls.

The original record write path uses Calc's native string admission and numeric value snapshots. Delete shifts cells in the form's source columns and clears native history. Undo and Redo restore the source value-only state. Repeat retains the original eligibility and no-op behavior. CALC-1036 through CALC-1039 document the preserved limitations. The browser form uses the shared disabled Help control.

The original ScDocument getter now provides formatted display strings for form fields, merge and consolidation. Both scalar write overloads share the same core module. Calc history reconciliation restores the Consolidate result tab after either direction and the Data Form tab after Undo, using the original view operations.

- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-data-form calc-consolidation document.scalar document.rows calc-merge-cells merge-refresh cell-merge-history calc-sheet-commands calc-cell-clipboard calc-filtered-clipboard clipboard-undo-copy clipboard-undo-init calc-fill-series`. Result pass. 102 tests in 13 suites, including the pinned A1:A10 scenario and five new form cases. Evidence in `output/calc-next/dataform-final-tests.log`.
- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-data-form calc-consolidation document.scalar calc-merge-cells calc-cell-clipboard document-string-input`. Result pass. 48 tests in 6 suites recheck the final scalar setter projection and consuming views. Evidence in `output/calc-next/dataform-final-scalar-tests.log`.
- Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
- Command `tsx output/calc-next/dataform-provenance.ts`. Result pass. One capability record, 43 resolved markers and 14 runtime modules with no semantic violations.
