---
id: "202612040228-JG9075"
title: "Connect native Calc Insert Cells and Delete Cells dialogs"
result_summary: "connected native Calc Insert Cells and Delete Cells dialogs and bounded structural history"
status: "DONE"
priority: "high"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on:
  - "202612040211-G5XJGB"
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T02:29:12.736Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T02:44:03.562Z"
  updated_by: "CODER"
  note: "80 targeted Calc tests passed across 10 suites, including eight new dialog and shift tests. Typecheck, pinned resource, module boundary, file size, scoped lint, Prettier, JSDoc, provenance and diff checks passed. Implementation be013596e."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T02:44:14.757Z"
  updated_by: "EVALUATOR"
  note: "Original Calc Insert Cells and Delete Cells dispatch, controls, bounded document movement and history verified."
  evaluated_sha: "be013596e429e90c6631eecfdc392aa85a3bbf7e"
  blueprint_digest: "fba8e744e75b33be2c3a40baf23a9891f166754eaccc42c12f05de8ba2fa108a"
  evidence_refs:
    - ".agentplane/tasks/202612040228-JG9075/README.md"
    - ".agentplane/tasks/202612040228-JG9075/quality/20261204-024414757-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040228-JG9075/quality/20261204-024414757-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040228-JG9075/quality/20261204-024414757-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040228-JG9075/blueprint/resolved-snapshot.json"
    - "output/calc-next/cellshift-final-calc.log"
    - "output/calc-next/cellshift-provenance.log"
  findings:
    - "The new source UI ports exercise both dialogs, count and radio state, direct and typed dispatch, merge boundaries, exact selected strips and undo/redo. Targeted checks covered adjacent clipboard import, focus and structural operations."
commit:
  hash: "be013596e429e90c6631eecfdc392aa85a3bbf7e"
  message: "✨ JG9075 calc: connect native cell shift dialogs and history"
comments:
  -
    author: "CODER"
    body: "Start: connect native structural shift dialogs and typed commands."
  -
    author: "CODER"
    body: "Verified: native Insert and Delete Cells dialogs, direct UNO shifts, bounded updates, merged spans and undo/redo. 80 targeted tests and repository checks passed."
events:
  -
    type: "status"
    at: "2026-12-04T02:29:13.395Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native structural shift dialogs and typed commands."
  -
    type: "verify"
    at: "2026-12-04T02:44:03.562Z"
    author: "CODER"
    state: "ok"
    note: "80 targeted Calc tests passed across 10 suites, including eight new dialog and shift tests. Typecheck, pinned resource, module boundary, file size, scoped lint, Prettier, JSDoc, provenance and diff checks passed. Implementation be013596e."
  -
    type: "status"
    at: "2026-12-04T02:45:55.843Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: native Insert and Delete Cells dialogs, direct UNO shifts, bounded updates, merged spans and undo/redo. 80 targeted tests and repository checks passed."
doc_version: 3
doc_updated_at: "2026-12-04T02:45:55.844Z"
doc_updated_by: "CODER"
description: "Expose original Insert Cell and Delete Cell menu routes, typed Flags arguments and native direction and count controls. Connect bounded shifts through the existing structural document and history owners and preserve row, column and named reference behavior."
sections:
  Summary: |-
    Connect native Calc Insert Cells and Delete Cells dialogs

    Expose original Insert Cell and Delete Cell menu routes, typed Flags arguments and native direction and count controls. Connect bounded shifts through the existing structural document and history owners and preserve row, column and named reference behavior.
  Scope: "Implement source Insert Cells and Delete Cells radio dialogs and typed Flags routes including direct down/right commands and whole row/column shortcuts. Bind partial movement admission, merges, source row/column stores, and scoped reference and contents undo through existing structural operation owners. Keep drawing-layer services and linked-range resize as separate follow-ons."
  Plan: "Map native InsertCells and DeleteCells dialog sources, slots, command dispatch, merge rules and model history. Add the source dialog state and browser presentation. Generalize structural operations to bounded perpendicular strips with original admission, merge and undo rules. Run focused native regression ports and the declared static checks."
  Verify Steps: "1. Run targeted Calc browser and model tests for original dialogs, choice and count behavior, Flags dispatch, partial cell shifts, merges, reference updates, undo and redo. 2. Verify pinned resources, Office typecheck, scoped lint, Prettier, JSDoc, file size, boundaries, provenance and diff checks. 3. Compare original command and dialog structure, default selection, validation and effect scopes with the pinned sources."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T02:44:03.562Z — VERIFY — ok

    By: CODER

    Note: 80 targeted Calc tests passed across 10 suites, including eight new dialog and shift tests. Typecheck, pinned resource, module boundary, file size, scoped lint, Prettier, JSDoc, provenance and diff checks passed. Implementation be013596e.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T02:44:02.868Z, excerpt_hash=sha256:ec24edb8e66e52a12d4248ff96ae91e2ae8c0b50f848d2a3d0561ff9ee302c4d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040228-JG9075/blueprint/resolved-snapshot.json
    - old_digest: fba8e744e75b33be2c3a40baf23a9891f166754eaccc42c12f05de8ba2fa108a
    - current_digest: fba8e744e75b33be2c3a40baf23a9891f166754eaccc42c12f05de8ba2fa108a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040228-JG9075

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040228-JG9075
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    Calc dispatches Insert Cells, Delete Cells, Insert Cells Down and Insert Cells Right from their original Sfx slots. The generated Sheet menu and cell popup expose the native dialog routes. The retained selection and typed Flags reach the document through ScDocFunc. The dialog presenter uses original radio order, defaults, count widgets and responses. Text to Columns now lives with its existing clipboard dialogs and import workflow to keep the sheet shell within the repository's size limit.

    Bounded changes use native document row and column movement with an exact perpendicular strip, original protection and merge admission, and the selected sheets. Structural history restores deleted cells, changed formulas and references, and merged extents. CALC-1011 through CALC-1013 record original count sensitivity, row admission for counted column insertion, and the Delete Cells dialog request slot.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-cell-shift-dialog calc-column-edit calc-row-edit calc-modal-focus calc-workbench calc-merge-cells calc-text-to-columns document.columns document.rows document.reference-shift`.
    - Result: pass.
    - Evidence: 80 tests in ten affected files in `output/calc-next/cellshift-final-calc.log`. Eight cover this task, including both original dialog open/cancel paths from the pinned Calc UI tests.
    - Scope: dialog layout, count, typed/direct dispatch, multi-mark constraints, shift geometry, merges and undo/redo, adjacent whole-axis, focus and text import behavior.

    - Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, the JSDoc check on edited files, scoped runtime and source provenance, and `git diff --check`.
    - Result: pass.
    - Evidence: `output/calc-next/cellshift-{typecheck,resources,boundaries,size,lint,format-final,provenance}.log`. Fourteen runtime records and three structural capabilities resolved 119 evidence markers with zero semantic violations.
    - Scope: affected TypeScript and registry records, pinned resources and source markers, and repository boundaries.

    Pivot table guards, drawing-object history, tiled SheetView sync, live Change Tracking, and linked-area FitBlock depend on their native owners. Only targeted suites ran.
id_source: "generated"
---
## Summary

Connect native Calc Insert Cells and Delete Cells dialogs

Expose original Insert Cell and Delete Cell menu routes, typed Flags arguments and native direction and count controls. Connect bounded shifts through the existing structural document and history owners and preserve row, column and named reference behavior.

## Scope

Implement source Insert Cells and Delete Cells radio dialogs and typed Flags routes including direct down/right commands and whole row/column shortcuts. Bind partial movement admission, merges, source row/column stores, and scoped reference and contents undo through existing structural operation owners. Keep drawing-layer services and linked-range resize as separate follow-ons.

## Plan

Map native InsertCells and DeleteCells dialog sources, slots, command dispatch, merge rules and model history. Add the source dialog state and browser presentation. Generalize structural operations to bounded perpendicular strips with original admission, merge and undo rules. Run focused native regression ports and the declared static checks.

## Verify Steps

1. Run targeted Calc browser and model tests for original dialogs, choice and count behavior, Flags dispatch, partial cell shifts, merges, reference updates, undo and redo. 2. Verify pinned resources, Office typecheck, scoped lint, Prettier, JSDoc, file size, boundaries, provenance and diff checks. 3. Compare original command and dialog structure, default selection, validation and effect scopes with the pinned sources.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T02:44:03.562Z — VERIFY — ok

By: CODER

Note: 80 targeted Calc tests passed across 10 suites, including eight new dialog and shift tests. Typecheck, pinned resource, module boundary, file size, scoped lint, Prettier, JSDoc, provenance and diff checks passed. Implementation be013596e.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T02:44:02.868Z, excerpt_hash=sha256:ec24edb8e66e52a12d4248ff96ae91e2ae8c0b50f848d2a3d0561ff9ee302c4d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040228-JG9075/blueprint/resolved-snapshot.json
- old_digest: fba8e744e75b33be2c3a40baf23a9891f166754eaccc42c12f05de8ba2fa108a
- current_digest: fba8e744e75b33be2c3a40baf23a9891f166754eaccc42c12f05de8ba2fa108a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040228-JG9075

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040228-JG9075
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

Calc dispatches Insert Cells, Delete Cells, Insert Cells Down and Insert Cells Right from their original Sfx slots. The generated Sheet menu and cell popup expose the native dialog routes. The retained selection and typed Flags reach the document through ScDocFunc. The dialog presenter uses original radio order, defaults, count widgets and responses. Text to Columns now lives with its existing clipboard dialogs and import workflow to keep the sheet shell within the repository's size limit.

Bounded changes use native document row and column movement with an exact perpendicular strip, original protection and merge admission, and the selected sheets. Structural history restores deleted cells, changed formulas and references, and merged extents. CALC-1011 through CALC-1013 record original count sensitivity, row admission for counted column insertion, and the Delete Cells dialog request slot.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-cell-shift-dialog calc-column-edit calc-row-edit calc-modal-focus calc-workbench calc-merge-cells calc-text-to-columns document.columns document.rows document.reference-shift`.
- Result: pass.
- Evidence: 80 tests in ten affected files in `output/calc-next/cellshift-final-calc.log`. Eight cover this task, including both original dialog open/cancel paths from the pinned Calc UI tests.
- Scope: dialog layout, count, typed/direct dispatch, multi-mark constraints, shift geometry, merges and undo/redo, adjacent whole-axis, focus and text import behavior.

- Command: `npm run typecheck`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, scoped ESLint, Prettier, the JSDoc check on edited files, scoped runtime and source provenance, and `git diff --check`.
- Result: pass.
- Evidence: `output/calc-next/cellshift-{typecheck,resources,boundaries,size,lint,format-final,provenance}.log`. Fourteen runtime records and three structural capabilities resolved 119 evidence markers with zero semantic violations.
- Scope: affected TypeScript and registry records, pinned resources and source markers, and repository boundaries.

Pivot table guards, drawing-object history, tiled SheetView sync, live Change Tracking, and linked-area FitBlock depend on their native owners. Only targeted suites ran.
