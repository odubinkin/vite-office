---
id: "202612040211-G5XJGB"
title: "Connect Calc whole-column commands and undo to native menus"
result_summary: "Connected original column menu slots and shared structural history."
status: "DONE"
priority: "high"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on:
  - "202612040149-N77YNC"
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T02:12:30.125Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T02:26:31.375Z"
  updated_by: "CODER"
  note: "70 focused Calc tests passed. Office typecheck, pinned Calc resource verification, scoped lint and format, JSDoc, file size, boundaries, both provenance records and diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T02:26:33.391Z"
  updated_by: "EVALUATOR"
  note: "Whole-column operations are wired to the original Calc menus and native document and history owners."
  evaluated_sha: "2c1e64556c3d29c6b343a9cbe7084aa6ae76f9a0"
  blueprint_digest: "26182aa51e517de8eb06e690d6fd9b19f4d2520c3873caa7be427e597cee00fa"
  evidence_refs:
    - ".agentplane/tasks/202612040211-G5XJGB/README.md"
    - ".agentplane/tasks/202612040211-G5XJGB/quality/20261204-022633391-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040211-G5XJGB/quality/20261204-022633391-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040211-G5XJGB/quality/20261204-022633391-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040211-G5XJGB/blueprint/resolved-snapshot.json"
    - "output/calc-next/colui-final-calc.log"
    - "output/calc-next/colui-provenance.log"
    - "output/calc-next/colui-final-resources.log"
  findings:
    - "The source Sfx slots and pinned column-header popup match the native placement and selection behavior. Whole-column edits share the row implementation and preserve previous behavior."
    - "The focused run covers 70 tests, including pinned column document regressions and the native filtered-column undo behavior."
commit:
  hash: "2c1e64556c3d29c6b343a9cbe7084aa6ae76f9a0"
  message: "✨ G5XJGB calc: connect whole-column commands and undo"
comments:
  -
    author: "CODER"
    body: "Start: connect original whole-column commands and shared structural history."
  -
    author: "CODER"
    body: "Verified: wired all native whole-column commands, shared undo, and both structural header popups. 70 focused tests passed."
events:
  -
    type: "status"
    at: "2026-12-04T02:12:30.816Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original whole-column commands and shared structural history."
  -
    type: "verify"
    at: "2026-12-04T02:26:31.375Z"
    author: "CODER"
    state: "ok"
    note: "70 focused Calc tests passed. Office typecheck, pinned Calc resource verification, scoped lint and format, JSDoc, file size, boundaries, both provenance records and diff checks passed."
  -
    type: "status"
    at: "2026-12-04T02:28:15.825Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: wired all native whole-column commands, shared undo, and both structural header popups. 70 focused tests passed."
doc_version: 3
doc_updated_at: "2026-12-04T02:28:15.826Z"
doc_updated_by: "CODER"
description: "Expose native whole-column insertion before and after and deletion through the Sheet menu and column header. Reuse the structural command pipeline and history for both axes and preserve native selection, protection, merge geometry and document references."
sections:
  Summary: |-
    Connect Calc whole-column commands and undo to native menus

    Expose native whole-column insertion before and after and deletion through the Sheet menu and column header. Reuse the structural command pipeline and history for both axes and preserve native selection, protection, merge geometry and document references.
  Scope: "Wire whole-column Sfx slots, generated Sheet and column-header menus, protection and selections, horizontal merge resizing, document mutation and scoped undo/redo/repeat. Generalize the existing whole-row pipeline where the original operation and history contracts are shared. Native partial shift dialogs and FitBlock refresh retain separate follow-on tasks."
  Plan: "Read native slots, menus, view operations and both undo owners. Extend the existing structural command and history plumbing to both axes, wire the generated column-header resource and add native column regressions. Verify the two axes in actual Calc before closing."
  Verify Steps: "1. Run focused Calc browser and model tests for both structural axes, original menus, admission, multiple sheets, reference, column metadata and history. 2. Run the pinned Calc resource check, Office typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and git diff checks. 3. Verify original placement, cursor and selection semantics and documented native quirks."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T02:26:31.375Z — VERIFY — ok

    By: CODER

    Note: 70 focused Calc tests passed. Office typecheck, pinned Calc resource verification, scoped lint and format, JSDoc, file size, boundaries, both provenance records and diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T02:26:30.395Z, excerpt_hash=sha256:4b0aa1c7266c4b93af1ebcbf31690d19062814ae1cb951942bcd4f253946a440

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040211-G5XJGB/blueprint/resolved-snapshot.json
    - old_digest: 26182aa51e517de8eb06e690d6fd9b19f4d2520c3873caa7be427e597cee00fa
    - current_digest: 26182aa51e517de8eb06e690d6fd9b19f4d2520c3873caa7be427e597cee00fa
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040211-G5XJGB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040211-G5XJGB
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
    The three source column slots now run from the Sheet menu and Calc's generated column-header popup, with protected-header admission and a preserved mark touching the header. Whole rows and columns share selection, scenario and marked-sheet ownership, merge planning, document routing and native undo/redo/repeat. The history restores deleted column cells, widths, hidden intervals, manual breaks and outlines together with sparse changed formulas and reference owners. All-column undo copies its content snapshot even when the inverse insertion fails the native capacity test.

    CALC-1010 records and preserves the distinct native behavior of hidden and filtered column intervals in the undo copy. The pinned ODS tdf124815 regression bounds a repeated empty tail. The tdf118983 regression retains the original names, cell contents and Demo sheet selection and omits the unrelated form definitions. The original XLS/XLSX and desktop drawing cases depend on importer and drawing services outside this scope.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/calc-column-edit.test.tsx src/sc/browser/presentation/calc-row-edit.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-boundary-controls.test.tsx src/sc/browser/presentation/calc-sheet-protection.test.tsx src/sc/browser/presentation/calc-merge-cells.test.tsx src/sc/source/core/data/document.columns.test.ts src/sc/source/core/data/document.rows.test.ts src/sc/source/core/data/document.reference-shift.test.ts`.
    - Result: pass.
    - Evidence: 70 tests in nine files in `output/calc-next/colui-final-calc.log`.
    - Scope: original Sheet and column-header structure, column-specific protection, grouped sheets, whole-column merges, deleted references and metadata, all-column undo, and adjacent row and cell-popup behavior.

    - Command: `cd apps/office && npm run typecheck`. From the root: `npm run check:calc-resources`, `npm run check:file-size`, `node scripts/check-module-boundaries.mjs`, `node output/calc-next/colui-jsdoc.mjs`, `./node_modules/.bin/tsx output/calc-next/colui-provenance.ts`, scoped ESLint and Prettier, and `git diff --check`.
    - Result: pass.
    - Evidence: `output/calc-next/colui-typecheck-final.log`, `colui-final-{resources,size,boundaries,jsdoc,lint,format}.log`, and `colui-provenance.log`. Eleven mapped modules and both structural command capability records resolved 77 evidence markers with zero semantic violations.
    - Scope: code and source-resourced menus, migrated row command provenance, new column command provenance and the canonical Calc issue document.

    Partial cell-shift dialogs and linked-range fitting have separate source operation routes. Only targeted suites ran.
id_source: "generated"
---
## Summary

Connect Calc whole-column commands and undo to native menus

Expose native whole-column insertion before and after and deletion through the Sheet menu and column header. Reuse the structural command pipeline and history for both axes and preserve native selection, protection, merge geometry and document references.

## Scope

Wire whole-column Sfx slots, generated Sheet and column-header menus, protection and selections, horizontal merge resizing, document mutation and scoped undo/redo/repeat. Generalize the existing whole-row pipeline where the original operation and history contracts are shared. Native partial shift dialogs and FitBlock refresh retain separate follow-on tasks.

## Plan

Read native slots, menus, view operations and both undo owners. Extend the existing structural command and history plumbing to both axes, wire the generated column-header resource and add native column regressions. Verify the two axes in actual Calc before closing.

## Verify Steps

1. Run focused Calc browser and model tests for both structural axes, original menus, admission, multiple sheets, reference, column metadata and history. 2. Run the pinned Calc resource check, Office typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and git diff checks. 3. Verify original placement, cursor and selection semantics and documented native quirks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T02:26:31.375Z — VERIFY — ok

By: CODER

Note: 70 focused Calc tests passed. Office typecheck, pinned Calc resource verification, scoped lint and format, JSDoc, file size, boundaries, both provenance records and diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T02:26:30.395Z, excerpt_hash=sha256:4b0aa1c7266c4b93af1ebcbf31690d19062814ae1cb951942bcd4f253946a440

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040211-G5XJGB/blueprint/resolved-snapshot.json
- old_digest: 26182aa51e517de8eb06e690d6fd9b19f4d2520c3873caa7be427e597cee00fa
- current_digest: 26182aa51e517de8eb06e690d6fd9b19f4d2520c3873caa7be427e597cee00fa
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040211-G5XJGB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040211-G5XJGB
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

The three source column slots now run from the Sheet menu and Calc's generated column-header popup, with protected-header admission and a preserved mark touching the header. Whole rows and columns share selection, scenario and marked-sheet ownership, merge planning, document routing and native undo/redo/repeat. The history restores deleted column cells, widths, hidden intervals, manual breaks and outlines together with sparse changed formulas and reference owners. All-column undo copies its content snapshot even when the inverse insertion fails the native capacity test.

CALC-1010 records and preserves the distinct native behavior of hidden and filtered column intervals in the undo copy. The pinned ODS tdf124815 regression bounds a repeated empty tail. The tdf118983 regression retains the original names, cell contents and Demo sheet selection and omits the unrelated form definitions. The original XLS/XLSX and desktop drawing cases depend on importer and drawing services outside this scope.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/calc-column-edit.test.tsx src/sc/browser/presentation/calc-row-edit.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-boundary-controls.test.tsx src/sc/browser/presentation/calc-sheet-protection.test.tsx src/sc/browser/presentation/calc-merge-cells.test.tsx src/sc/source/core/data/document.columns.test.ts src/sc/source/core/data/document.rows.test.ts src/sc/source/core/data/document.reference-shift.test.ts`.
- Result: pass.
- Evidence: 70 tests in nine files in `output/calc-next/colui-final-calc.log`.
- Scope: original Sheet and column-header structure, column-specific protection, grouped sheets, whole-column merges, deleted references and metadata, all-column undo, and adjacent row and cell-popup behavior.

- Command: `cd apps/office && npm run typecheck`. From the root: `npm run check:calc-resources`, `npm run check:file-size`, `node scripts/check-module-boundaries.mjs`, `node output/calc-next/colui-jsdoc.mjs`, `./node_modules/.bin/tsx output/calc-next/colui-provenance.ts`, scoped ESLint and Prettier, and `git diff --check`.
- Result: pass.
- Evidence: `output/calc-next/colui-typecheck-final.log`, `colui-final-{resources,size,boundaries,jsdoc,lint,format}.log`, and `colui-provenance.log`. Eleven mapped modules and both structural command capability records resolved 77 evidence markers with zero semantic violations.
- Scope: code and source-resourced menus, migrated row command provenance, new column command provenance and the canonical Calc issue document.

Partial cell-shift dialogs and linked-range fitting have separate source operation routes. Only targeted suites ran.
