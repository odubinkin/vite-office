---
id: "202612040123-GM1T3K"
title: "Connect Calc whole-row commands and undo to native menus"
result_summary: "Connected original row slots, row-header selection and whole-row history."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on:
  - "202612040109-0YX5RV"
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T01:23:46.713Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T01:47:03.459Z"
  updated_by: "CODER"
  note: "105 focused Calc tests and 12 focused shared compiler tests passed. TypeScript, generated resources, source provenance, JSDoc, scoped lint and formatting, module boundaries, file size and diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T01:47:24.257Z"
  updated_by: "EVALUATOR"
  note: "Whole-row menu slots, native row metadata and history verified on the Calc branch."
  evaluated_sha: "38c9769eacbc29c57d85d099fd04f34bd20421ae"
  blueprint_digest: "d3f1199a7ad124334f2bd5ba54f5a810146405939123916dcdb34cb3698bfc1a"
  evidence_refs:
    - ".agentplane/tasks/202612040123-GM1T3K/README.md"
    - ".agentplane/tasks/202612040123-GM1T3K/quality/20261204-014724257-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040123-GM1T3K/quality/20261204-014724257-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040123-GM1T3K/quality/20261204-014724257-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040123-GM1T3K/blueprint/resolved-snapshot.json"
    - "output/calc-next/rowui-verified-calc.log"
    - "output/calc-next/rowui-final-shared.log"
    - "output/calc-next/rowui-final-provenance.log"
    - "output/calc-next/rowui-final-resources.log"
  findings:
    - "Sheet insertion submenu and row-header popup dispatch the original three Sfx slots. Protected header selection, contiguous grouped-sheet and active-sheet multirow editing, merges, and sparse undo and redo are routed to the document."
    - "105 Calc and 12 shared compiler tests pass, along with the declared code and resource checks."
commit:
  hash: "38c9769eacbc29c57d85d099fd04f34bd20421ae"
  message: "✨ GM1T3K calc: connect whole-row commands and undo"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: exposed whole-row insertion and deletion through native Calc menus, with sparse undo and row metadata. 117 focused tests passed."
events:
  -
    type: "status"
    at: "2026-12-04T01:24:06.230Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-04T01:47:03.459Z"
    author: "CODER"
    state: "ok"
    note: "105 focused Calc tests and 12 focused shared compiler tests passed. TypeScript, generated resources, source provenance, JSDoc, scoped lint and formatting, module boundaries, file size and diff checks passed."
  -
    type: "status"
    at: "2026-12-04T01:48:54.165Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: exposed whole-row insertion and deletion through native Calc menus, with sparse undo and row metadata. 117 focused tests passed."
doc_version: 3
doc_updated_at: "2026-12-04T01:48:54.166Z"
doc_updated_by: "CODER"
description: "Expose Insert Rows Above, Insert Rows Below and Delete Rows through the native Calc menu and row-header popup. Preserve selected sheet admission, merge handling, sparse formula/reference and deleted-row undo, and command state."
sections:
  Summary: |-
    Connect Calc whole-row commands and undo to native menus

    Expose Insert Rows Above, Insert Rows Below and Delete Rows through the native Calc menu and row-header popup. Preserve selected sheet admission, merge handling, sparse formula/reference and deleted-row undo, and command state.
  Scope: "Bind native whole-row insertion above/below and deletion to ScDocFunc and the existing Sfx browser dispatcher. Use upstream Sheet menu and row-header popup resources. Integrate original selection and sheet ownership, vertical merge resizing and sparse undo documents with actual contents and reference metadata. Leave horizontal and partial-cell shift dialogs to their separate owner."
  Plan: "Implement whole-row operation, selection paths and inverse undo with sparse source references and deleted rows. Wire native slots and source-generated surfaces. Verify activated menu and popup, selection, merged rows, reference and content restoration, undo and redo."
  Verify Steps: |-
    1. Run focused Calc browser and core tests for row insertion, deletion, merge handling, undo, redo, menu placement and reference preservation.
    2. Check the pinned generated Calc UI resources and run typecheck, scoped lint and format, JSDoc, file-size, boundaries, source provenance and diff checks.
    3. Verify command scope and original undo and popup contracts in the actual implementation.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T01:47:03.459Z — VERIFY — ok

    By: CODER

    Note: 105 focused Calc tests and 12 focused shared compiler tests passed. TypeScript, generated resources, source provenance, JSDoc, scoped lint and formatting, module boundaries, file size and diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T01:47:02.806Z, excerpt_hash=sha256:cb9eadb2af7384b1803f87ae628dd61f842162a6ac4160bfec39431956c7d0b7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040123-GM1T3K/blueprint/resolved-snapshot.json
    - old_digest: d3f1199a7ad124334f2bd5ba54f5a810146405939123916dcdb34cb3698bfc1a
    - current_digest: d3f1199a7ad124334f2bd5ba54f5a810146405939123916dcdb34cb3698bfc1a
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040123-GM1T3K

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040123-GM1T3K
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
    Whole-row insertion above and below and whole-row deletion now use the original Sfx slot IDs from the Sheet menu and the generated row-header popup. The router retains selected sheets for contiguous operations and uses the active sheet for disjoint or filtered deletes. The command checks both protected-header selection and the document operation permissions. The row operation adjusts crossing merges and uses the existing worksheet document, print and reference owners. Undo restores sparse formulas, removed row contents and metadata, outline state and area-link order. Redo reuses the original strip geometry, and Repeat uses the current selection.

    The pinned tdf83901 regression found missing compiler recalc flags for ROW and COLUMN. The shared FormulaCompiler now sets the original recalc-on-reference-move mode. The tdf143940 fixture keeps its affected worksheet cells and a shortened empty repeated tail. The tdf140027 fixture retains the worksheet and database state and omits the unsupported data-pilot metadata. The tdf138710 and tdf90694 regressions recreate the document state and assertions using the live model. The original XLSX and desktop drawing tests require additional importer and drawing owners.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/calc-row-edit.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-autofilter.test.tsx src/sc/browser/presentation/calc-sheet-protection.test.tsx src/sc/browser/presentation/calc-merge-cells.test.tsx src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/browser/presentation/calc-sheet-outline.test.tsx src/sc/source/core/data/document.rows.test.ts src/sc/source/core/data/document.reference-shift.test.ts src/sc/source/core/data/merge-cells.test.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/tool/numeric-formula.test.ts`.
    - Result: pass.
    - Evidence: 105 tests in 12 files in `output/calc-next/rowui-verified-calc.log`.
    - Scope: row-edit Sfx dispatch, original popup and Sheet placements, sheet protection and selection, merge geometry, sparse history, copied cells and reference updates.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config vitest.shared.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/formula/source/core/api/compiler-arithmetic.test.ts src/formula/source/core/api/compiler-output.test.ts src/formula/inc/tokenarray.test.ts`.
    - Result: pass.
    - Evidence: 12 tests in three files in `output/calc-next/rowui-final-shared.log`.
    - Scope: shared compiler RPN and recalc lifecycle.

    - Command: `cd apps/office && npm run typecheck`. From the repository root, `npm run check:calc-resources`, `npm run check:file-size`, `node scripts/check-module-boundaries.mjs`, `node output/calc-next/rowui-jsdoc.mjs`, `./node_modules/.bin/tsx output/calc-next/rowui-provenance.ts` and `git diff --check`. Scoped ESLint used the TypeScript paths listed in `output/calc-next/rowui-paths.txt`. Scoped Prettier checked those paths, the generated resource and the corresponding registry writes.
    - Result: pass.
    - Evidence: `output/calc-next/rowui-final-{typecheck,resources,size,boundaries,jsdoc,provenance,lint,format}.log`. The provenance comparison checked 12 modules, zero semantic violations and 39 resolved evidence markers.
    - Scope: affected Calc and Formula surfaces, generated pinned resources, boundaries and canonical provenance.

    The represented commands operate on whole rows. The remaining horizontal strip and partial-cell shift dialogs, live change tracking extensions and the desktop-specific drawing layer have separate native owners. Only targeted suites ran.
id_source: "generated"
---
## Summary

Connect Calc whole-row commands and undo to native menus

Expose Insert Rows Above, Insert Rows Below and Delete Rows through the native Calc menu and row-header popup. Preserve selected sheet admission, merge handling, sparse formula/reference and deleted-row undo, and command state.

## Scope

Bind native whole-row insertion above/below and deletion to ScDocFunc and the existing Sfx browser dispatcher. Use upstream Sheet menu and row-header popup resources. Integrate original selection and sheet ownership, vertical merge resizing and sparse undo documents with actual contents and reference metadata. Leave horizontal and partial-cell shift dialogs to their separate owner.

## Plan

Implement whole-row operation, selection paths and inverse undo with sparse source references and deleted rows. Wire native slots and source-generated surfaces. Verify activated menu and popup, selection, merged rows, reference and content restoration, undo and redo.

## Verify Steps

1. Run focused Calc browser and core tests for row insertion, deletion, merge handling, undo, redo, menu placement and reference preservation.
2. Check the pinned generated Calc UI resources and run typecheck, scoped lint and format, JSDoc, file-size, boundaries, source provenance and diff checks.
3. Verify command scope and original undo and popup contracts in the actual implementation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T01:47:03.459Z — VERIFY — ok

By: CODER

Note: 105 focused Calc tests and 12 focused shared compiler tests passed. TypeScript, generated resources, source provenance, JSDoc, scoped lint and formatting, module boundaries, file size and diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T01:47:02.806Z, excerpt_hash=sha256:cb9eadb2af7384b1803f87ae628dd61f842162a6ac4160bfec39431956c7d0b7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040123-GM1T3K/blueprint/resolved-snapshot.json
- old_digest: d3f1199a7ad124334f2bd5ba54f5a810146405939123916dcdb34cb3698bfc1a
- current_digest: d3f1199a7ad124334f2bd5ba54f5a810146405939123916dcdb34cb3698bfc1a
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040123-GM1T3K

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040123-GM1T3K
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

Whole-row insertion above and below and whole-row deletion now use the original Sfx slot IDs from the Sheet menu and the generated row-header popup. The router retains selected sheets for contiguous operations and uses the active sheet for disjoint or filtered deletes. The command checks both protected-header selection and the document operation permissions. The row operation adjusts crossing merges and uses the existing worksheet document, print and reference owners. Undo restores sparse formulas, removed row contents and metadata, outline state and area-link order. Redo reuses the original strip geometry, and Repeat uses the current selection.

The pinned tdf83901 regression found missing compiler recalc flags for ROW and COLUMN. The shared FormulaCompiler now sets the original recalc-on-reference-move mode. The tdf143940 fixture keeps its affected worksheet cells and a shortened empty repeated tail. The tdf140027 fixture retains the worksheet and database state and omits the unsupported data-pilot metadata. The tdf138710 and tdf90694 regressions recreate the document state and assertions using the live model. The original XLSX and desktop drawing tests require additional importer and drawing owners.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/calc-row-edit.test.tsx src/sc/browser/presentation/calc-workbench.test.tsx src/sc/browser/presentation/calc-autofilter.test.tsx src/sc/browser/presentation/calc-sheet-protection.test.tsx src/sc/browser/presentation/calc-merge-cells.test.tsx src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/browser/presentation/calc-sheet-outline.test.tsx src/sc/source/core/data/document.rows.test.ts src/sc/source/core/data/document.reference-shift.test.ts src/sc/source/core/data/merge-cells.test.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/tool/numeric-formula.test.ts`.
- Result: pass.
- Evidence: 105 tests in 12 files in `output/calc-next/rowui-verified-calc.log`.
- Scope: row-edit Sfx dispatch, original popup and Sheet placements, sheet protection and selection, merge geometry, sparse history, copied cells and reference updates.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config vitest.shared.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/formula/source/core/api/compiler-arithmetic.test.ts src/formula/source/core/api/compiler-output.test.ts src/formula/inc/tokenarray.test.ts`.
- Result: pass.
- Evidence: 12 tests in three files in `output/calc-next/rowui-final-shared.log`.
- Scope: shared compiler RPN and recalc lifecycle.

- Command: `cd apps/office && npm run typecheck`. From the repository root, `npm run check:calc-resources`, `npm run check:file-size`, `node scripts/check-module-boundaries.mjs`, `node output/calc-next/rowui-jsdoc.mjs`, `./node_modules/.bin/tsx output/calc-next/rowui-provenance.ts` and `git diff --check`. Scoped ESLint used the TypeScript paths listed in `output/calc-next/rowui-paths.txt`. Scoped Prettier checked those paths, the generated resource and the corresponding registry writes.
- Result: pass.
- Evidence: `output/calc-next/rowui-final-{typecheck,resources,size,boundaries,jsdoc,provenance,lint,format}.log`. The provenance comparison checked 12 modules, zero semantic violations and 39 resolved evidence markers.
- Scope: affected Calc and Formula surfaces, generated pinned resources, boundaries and canonical provenance.

The represented commands operate on whole rows. The remaining horizontal strip and partial-cell shift dialogs, live change tracking extensions and the desktop-specific drawing layer have separate native owners. Only targeted suites ran.
