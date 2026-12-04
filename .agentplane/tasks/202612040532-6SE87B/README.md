---
id: "202612040532-6SE87B"
title: "Connect native Calc quick sort and row reordering"
result_summary: "Both original 500-row fixtures passed; 135 distinct scoped tests, 70 provenance markers and static checks passed."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "sort"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:32:25.998Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T05:50:24.637Z"
  updated_by: "CODER"
  note: "135 distinct affected scenarios across 24 suites passed across the regression run and final focused reruns. All 44 final focused cases, static checks and 70 provenance markers passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T05:50:34.205Z"
  updated_by: "EVALUATOR"
  note: "Quick-sort command and worksheet permutation meet the approved in-place row sort scope."
  evaluated_sha: "08e5a7a3dcb02b86e112f305e11fd2be6d09f04c"
  blueprint_digest: "b39035d06be81ef749a89b4b5a48a57504de5b62c0a011b9d181557d9110f1c8"
  evidence_refs:
    - ".agentplane/tasks/202612040532-6SE87B/README.md"
    - ".agentplane/tasks/202612040532-6SE87B/quality/20261204-055034205-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040532-6SE87B/quality/20261204-055034205-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040532-6SE87B/quality/20261204-055034205-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040532-6SE87B/blueprint/resolved-snapshot.json"
    - "output/calc-next/quick-sort-final-tests.log"
    - "output/calc-next/quick-sort-provenance.log"
  findings:
    - "Both original stableSorting sequences pass. The final 44-case run includes recovered inline-matrix initialization and protected, merged and matrix range admission."
commit:
  hash: "08e5a7a3dcb02b86e112f305e11fd2be6d09f04c"
  message: "✨ 6SE87B calc: connect native quick sort"
comments:
  -
    author: "CODER"
    body: "Start: connect pinned Calc quick sort actions, row order and history."
  -
    author: "CODER"
    body: "Verified: connected both native quick-sort commands with range confirmation, stable row permutation and native Undo/Redo."
events:
  -
    type: "status"
    at: "2026-12-04T05:32:26.669Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect pinned Calc quick sort actions, row order and history."
  -
    type: "verify"
    at: "2026-12-04T05:50:24.637Z"
    author: "CODER"
    state: "ok"
    note: "135 distinct affected scenarios across 24 suites passed across the regression run and final focused reruns. All 44 final focused cases, static checks and 70 provenance markers passed."
  -
    type: "status"
    at: "2026-12-04T05:53:11.887Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: connected both native quick-sort commands with range confirmation, stable row permutation and native Undo/Redo."
doc_version: 3
doc_updated_at: "2026-12-04T05:53:11.889Z"
doc_updated_by: "CODER"
description: "Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests."
sections:
  Summary: |-
    Connect native Calc quick sort and row reordering

    Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests.
  Scope: |-
    - In scope: Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests.
    - Out of scope: unrelated refactors not required for "Connect native Calc quick sort and row reordering".
  Plan: "Connect the native Sort Ascending and Sort Descending worksheet slots and their Extend Selection confirmation, reusing ScSortParam, ScDBData and native data range discovery. Port the stable typed cell comparison and original in-place row permutation with the pinned default reference policy. Keep the workbook model, attributes and history native. The multikey interactive Sort dialog and its independent advanced options follow the quick command block. Preserve and document demonstrated source issues. Run only affected Calc tests."
  Verify Steps: "Replay pinned ascending and descending stableSorting.ods scenarios, plus original Sort Warning choices. Verify named range and cursor discovery, header detection, stable typed comparison and custom collation, notes, formats, formulas and reference admission, protection, Undo and Redo. Run affected Calc database, formula and worksheet sort suites only. Check typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T05:50:24.637Z — VERIFY — ok

    By: CODER

    Note: 135 distinct affected scenarios across 24 suites passed across the regression run and final focused reruns. All 44 final focused cases, static checks and 70 provenance markers passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T05:50:23.289Z, excerpt_hash=sha256:30842148a662d920144b367a03c1815a3a2824521985d5983ba33ad6eead6ab9

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040532-6SE87B/blueprint/resolved-snapshot.json
    - old_digest: b39035d06be81ef749a89b4b5a48a57504de5b62c0a011b9d181557d9110f1c8
    - current_digest: b39035d06be81ef749a89b4b5a48a57504de5b62c0a011b9d181557d9110f1c8
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040532-6SE87B

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040532-6SE87B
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
    The original Sort Ascending and Sort Descending slots are available from Data and the standard toolbar. The active cell determines the key within the native database rectangle. The Sort Range warning presents the extended and current ranges, paints the source preview and supports all three original responses before execution.

    Native worksheet sorting uses a stable permutation of typed cell keys. The represented cell, text attribute, note and pattern stores move together. The pinned default reference policy preserves other-sheet and external formula targets while same-sheet relative references follow the moved origin. Sort history restores row order and the effective sheet selection. Rejected protected, merged and matrix ranges retain their original data.

    Both pinned 500-row stableSorting.ods scenarios and the quick-sort cases from sorting.py and tdf91305.py passed. The regression set contains 135 distinct tests across 24 affected suites. The initial run exposed an import-order regression in four inline-matrix tests. The final import ordering restores native typed block initialization. The affected matrix cases, quick-sort scenarios and structural formula cases were rerun against the revised implementation.

    TypeScript, scoped ESLint, Prettier and JSDoc, Calc resources, module boundaries, file size, whitespace and 70 provenance markers for 22 runtime modules passed. The full test suite was not run.

    CALC-1043 and CALC-1044 record the original absent-custom-list and named-header inference behavior. This block covers the source in-place row shortcuts. The general Sort dialog, non-default reference-update behavior, anchored drawings, sheet-view variants, row-height adjustment and active subtotal regeneration remain outside the reported verification.
id_source: "generated"
---
## Summary

Connect native Calc quick sort and row reordering

Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests.

## Scope

- In scope: Implement the native worksheet Sort Ascending and Sort Descending commands and extension confirmation, reusing DB range and ScSortParam ownership. Port the source in-place row sort, stable comparison, cell permutation and undo path. Run only affected Calc tests.
- Out of scope: unrelated refactors not required for "Connect native Calc quick sort and row reordering".

## Plan

Connect the native Sort Ascending and Sort Descending worksheet slots and their Extend Selection confirmation, reusing ScSortParam, ScDBData and native data range discovery. Port the stable typed cell comparison and original in-place row permutation with the pinned default reference policy. Keep the workbook model, attributes and history native. The multikey interactive Sort dialog and its independent advanced options follow the quick command block. Preserve and document demonstrated source issues. Run only affected Calc tests.

## Verify Steps

Replay pinned ascending and descending stableSorting.ods scenarios, plus original Sort Warning choices. Verify named range and cursor discovery, header detection, stable typed comparison and custom collation, notes, formats, formulas and reference admission, protection, Undo and Redo. Run affected Calc database, formula and worksheet sort suites only. Check typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T05:50:24.637Z — VERIFY — ok

By: CODER

Note: 135 distinct affected scenarios across 24 suites passed across the regression run and final focused reruns. All 44 final focused cases, static checks and 70 provenance markers passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T05:50:23.289Z, excerpt_hash=sha256:30842148a662d920144b367a03c1815a3a2824521985d5983ba33ad6eead6ab9

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040532-6SE87B/blueprint/resolved-snapshot.json
- old_digest: b39035d06be81ef749a89b4b5a48a57504de5b62c0a011b9d181557d9110f1c8
- current_digest: b39035d06be81ef749a89b4b5a48a57504de5b62c0a011b9d181557d9110f1c8
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040532-6SE87B

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040532-6SE87B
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

The original Sort Ascending and Sort Descending slots are available from Data and the standard toolbar. The active cell determines the key within the native database rectangle. The Sort Range warning presents the extended and current ranges, paints the source preview and supports all three original responses before execution.

Native worksheet sorting uses a stable permutation of typed cell keys. The represented cell, text attribute, note and pattern stores move together. The pinned default reference policy preserves other-sheet and external formula targets while same-sheet relative references follow the moved origin. Sort history restores row order and the effective sheet selection. Rejected protected, merged and matrix ranges retain their original data.

Both pinned 500-row stableSorting.ods scenarios and the quick-sort cases from sorting.py and tdf91305.py passed. The regression set contains 135 distinct tests across 24 affected suites. The initial run exposed an import-order regression in four inline-matrix tests. The final import ordering restores native typed block initialization. The affected matrix cases, quick-sort scenarios and structural formula cases were rerun against the revised implementation.

TypeScript, scoped ESLint, Prettier and JSDoc, Calc resources, module boundaries, file size, whitespace and 70 provenance markers for 22 runtime modules passed. The full test suite was not run.

CALC-1043 and CALC-1044 record the original absent-custom-list and named-header inference behavior. This block covers the source in-place row shortcuts. The general Sort dialog, non-default reference-update behavior, anchored drawings, sheet-view variants, row-height adjustment and active subtotal regeneration remain outside the reported verification.
