---
id: "202611290721-9MNN55"
title: "Connect Calc Define and Select Database Range dialogs"
result_summary: "Connected Define and Select Database Range with native staging, index preservation, formula rebinding and history."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T07:21:39.513Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T07:38:06.032Z"
  updated_by: "CODER"
  note: "63 tests in 11 affected Calc files passed with one worker, followed by 8 database and compiler tests on the final files. LibreOffice tdf119954, formula listeners, named DbName selection, draft and Undo/Redo, and ODS round-trip passed. Office types and scoped static, routing, inventory and provenance checks passed. No full test run."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T07:38:14.963Z"
  updated_by: "EVALUATOR"
  note: "The original Define and Select database range slots and dialogs are connected to the named collection, compiler and history."
  evaluated_sha: "2787c5443c99df2289f2a59d1dc78bd7f6e1c514"
  blueprint_digest: "3a1eda4ddccc4da3e961109c848ce1f7503cd9b7dfe34b302caa64a51f1b992c"
  evidence_refs:
    - ".agentplane/tasks/202611290721-9MNN55/README.md"
    - ".agentplane/tasks/202611290721-9MNN55/quality/20261129-073814963-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611290721-9MNN55/quality/20261129-073814963-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611290721-9MNN55/quality/20261129-073814963-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611290721-9MNN55/blueprint/resolved-snapshot.json"
    - "output/calc-next/9MNN55-final-tests.log"
    - "output/calc-next/9MNN55-repeat.log"
  findings:
    - "Two separately indexed names, ODS persistence, private drafts, range picking, named DbName dispatch and removal formula errors recover correctly through Undo/Redo. Existing outline and range name checks pass. Native AutoFilter history caveat CALC-911 is documented."
commit:
  hash: "2787c5443c99df2289f2a59d1dc78bd7f6e1c514"
  message: "🧩 9MNN55 code: connect Calc database range definition and selection"
comments:
  -
    author: "CODER"
    body: "Start: connect native named database ranges and their selection and definition dialogs."
  -
    author: "CODER"
    body: "Verified: scoped Calc database, reference, history, and ODS tests passed with the original native dialog contracts."
events:
  -
    type: "status"
    at: "2026-11-29T07:21:39.877Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native named database ranges and their selection and definition dialogs."
  -
    type: "verify"
    at: "2026-11-29T07:38:06.032Z"
    author: "CODER"
    state: "ok"
    note: "63 tests in 11 affected Calc files passed with one worker, followed by 8 database and compiler tests on the final files. LibreOffice tdf119954, formula listeners, named DbName selection, draft and Undo/Redo, and ODS round-trip passed. Office types and scoped static, routing, inventory and provenance checks passed. No full test run."
  -
    type: "status"
    at: "2026-11-29T07:40:49.332Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: scoped Calc database, reference, history, and ODS tests passed with the original native dialog contracts."
doc_version: 3
doc_updated_at: "2026-11-29T07:40:49.333Z"
doc_updated_by: "CODER"
description: "Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo."
sections:
  Summary: |-
    Connect Calc Define and Select Database Range dialogs

    Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo.
  Scope: |-
    - In scope: Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo.
    - Out of scope: unrelated refactors not required for "Connect Calc Define and Select Database Range dialogs".
  Plan: "Wire the native database range Define and Select commands. Expose the source modeless reference dialog with a private cloned collection, name and range validation, header, totals, resize, format and imported-data defaults, explicit Add/Modify/Remove, confirmation and Cancel. Commit named range snapshots and removal areas using ScDBDocFunc and ScUndoDBData, preserving native indexes, descriptor ownership and any anonymous ranges. Reuse the existing formula compiler hybrid/rebinding scope for database names and reconnect affected listeners. Project the original Select Database Range modal and typed name request through the current frame and native view marks. The scope is the represented named database range model. Imported connection providers, editing styled Excel table definitions, filter/query execution and shared-document services remain separate."
  Verify Steps: "Read pinned dbnamdlg.cxx, definedatabaserangedialog.ui, selectrange.ui, dbdocfun.cxx, undodat.cxx, cellsh2.cxx, dbfunc.cxx, preprocessing in column4.cxx and tdf119954.py. Verify both menus, defaults, range picking, draft isolation/confirmation/Cancel, case-insensitive names, re-edit and removal, formula indexes and dependency rebind, Undo/Redo, descriptor and ODS persistence, typed SelectDB and selection across sheets. Run only relevant Calc dialog, named database/formula and persistence cases with one worker. Run Office types, scoped lint/format/JSDoc, module boundaries, authored file sizes, policy routing, Calc inventory, and scoped source provenance/semantics. Do not run the full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T07:38:06.032Z — VERIFY — ok

    By: CODER

    Note: 63 tests in 11 affected Calc files passed with one worker, followed by 8 database and compiler tests on the final files. LibreOffice tdf119954, formula listeners, named DbName selection, draft and Undo/Redo, and ODS round-trip passed. Office types and scoped static, routing, inventory and provenance checks passed. No full test run.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:37:40.219Z, excerpt_hash=sha256:a981be14331cdc36f7a6919d8840611be13db683fad036ff18d51d4a6a18868f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290721-9MNN55/blueprint/resolved-snapshot.json
    - old_digest: 3a1eda4ddccc4da3e961109c848ce1f7503cd9b7dfe34b302caa64a51f1b992c
    - current_digest: 3a1eda4ddccc4da3e961109c848ce1f7503cd9b7dfe34b302caa64a51f1b992c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611290721-9MNN55

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611290721-9MNN55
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
    The Data menu now routes Define Range and Select Range to the original database owners. Define uses a modeless native reference field, a detached cloned database collection, original initial and reset options, Add/Modify and confirmed Delete. Cancel discards the draft. Select uses the original first-entry modal and typed DbName slot, then switches to and marks the owning sheet and range.

    The history action restores the full named and anonymous collection state and retains the source name indexes. Formula recompilation uses old database definitions to capture source spellings before assigning replacements. Unresolved simple names now survive as bad-name tokens and evaluate as NoName, so an undone deletion can rebind the formula without editing its text. Recreated listeners follow moved database ranges. CALC-911 records the pinned bulk-undo behavior for AutoFilter headers. The outline history action and label-range slot retain their original behavior.

    The represented functionality excludes external database providers, styled table definition editing, execution of filter or sort descriptors, native Help service and adjustment of definitions through structural sheet edits. Existing ODS persistence remains the source of stored database definitions. Only named affected tests were run with one worker.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/{calc-database-range,calc-named-ranges,calc-label-ranges,calc-outline-window,calc-clear-contents}.test.tsx src/sc/source/core/tool/{native-a1-formula,range-formula,compiler-format-type}.test.ts src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors,ods-label-ranges}.test.ts
      Result: pass. Evidence: 63 tests in 11 files, exit 0. Scope: mounted database dialogs and adjacent name, clearing, outline, formula, and ODS owners.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 18 mapped and browser runtime owners validated through provenance, 19 changed sources checked for JSDoc, and all scoped static checks passed.
id_source: "generated"
---
## Summary

Connect Calc Define and Select Database Range dialogs

Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo.

## Scope

- In scope: Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo.
- Out of scope: unrelated refactors not required for "Connect Calc Define and Select Database Range dialogs".

## Plan

Wire the native database range Define and Select commands. Expose the source modeless reference dialog with a private cloned collection, name and range validation, header, totals, resize, format and imported-data defaults, explicit Add/Modify/Remove, confirmation and Cancel. Commit named range snapshots and removal areas using ScDBDocFunc and ScUndoDBData, preserving native indexes, descriptor ownership and any anonymous ranges. Reuse the existing formula compiler hybrid/rebinding scope for database names and reconnect affected listeners. Project the original Select Database Range modal and typed name request through the current frame and native view marks. The scope is the represented named database range model. Imported connection providers, editing styled Excel table definitions, filter/query execution and shared-document services remain separate.

## Verify Steps

Read pinned dbnamdlg.cxx, definedatabaserangedialog.ui, selectrange.ui, dbdocfun.cxx, undodat.cxx, cellsh2.cxx, dbfunc.cxx, preprocessing in column4.cxx and tdf119954.py. Verify both menus, defaults, range picking, draft isolation/confirmation/Cancel, case-insensitive names, re-edit and removal, formula indexes and dependency rebind, Undo/Redo, descriptor and ODS persistence, typed SelectDB and selection across sheets. Run only relevant Calc dialog, named database/formula and persistence cases with one worker. Run Office types, scoped lint/format/JSDoc, module boundaries, authored file sizes, policy routing, Calc inventory, and scoped source provenance/semantics. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T07:38:06.032Z — VERIFY — ok

By: CODER

Note: 63 tests in 11 affected Calc files passed with one worker, followed by 8 database and compiler tests on the final files. LibreOffice tdf119954, formula listeners, named DbName selection, draft and Undo/Redo, and ODS round-trip passed. Office types and scoped static, routing, inventory and provenance checks passed. No full test run.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T07:37:40.219Z, excerpt_hash=sha256:a981be14331cdc36f7a6919d8840611be13db683fad036ff18d51d4a6a18868f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611290721-9MNN55/blueprint/resolved-snapshot.json
- old_digest: 3a1eda4ddccc4da3e961109c848ce1f7503cd9b7dfe34b302caa64a51f1b992c
- current_digest: 3a1eda4ddccc4da3e961109c848ce1f7503cd9b7dfe34b302caa64a51f1b992c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611290721-9MNN55

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611290721-9MNN55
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

The Data menu now routes Define Range and Select Range to the original database owners. Define uses a modeless native reference field, a detached cloned database collection, original initial and reset options, Add/Modify and confirmed Delete. Cancel discards the draft. Select uses the original first-entry modal and typed DbName slot, then switches to and marks the owning sheet and range.

The history action restores the full named and anonymous collection state and retains the source name indexes. Formula recompilation uses old database definitions to capture source spellings before assigning replacements. Unresolved simple names now survive as bad-name tokens and evaluate as NoName, so an undone deletion can rebind the formula without editing its text. Recreated listeners follow moved database ranges. CALC-911 records the pinned bulk-undo behavior for AutoFilter headers. The outline history action and label-range slot retain their original behavior.

The represented functionality excludes external database providers, styled table definition editing, execution of filter or sort descriptors, native Help service and adjustment of definitions through structural sheet edits. Existing ODS persistence remains the source of stored database definitions. Only named affected tests were run with one worker.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/browser/presentation/{calc-database-range,calc-named-ranges,calc-label-ranges,calc-outline-window,calc-clear-contents}.test.tsx src/sc/source/core/tool/{native-a1-formula,range-formula,compiler-format-type}.test.ts src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors,ods-label-ranges}.test.ts
  Result: pass. Evidence: 63 tests in 11 files, exit 0. Scope: mounted database dialogs and adjacent name, clearing, outline, formula, and ODS owners.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 18 mapped and browser runtime owners validated through provenance, 19 changed sources checked for JSDoc, and all scoped static checks passed.
