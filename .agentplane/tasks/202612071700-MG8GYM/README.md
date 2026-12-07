---
id: "202612071700-MG8GYM"
title: "Connect Calc native Multiple Operations dialog and table formulas"
result_summary: "Connected native Multiple Operations dialog, persistent table formulas, live reference substitution and undo."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T17:00:21.031Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T17:31:25.798Z"
  updated_by: "CODER"
  note: "Passed 194 targeted scenarios in 33 Calc and shared formula suites, with one worker. Pinned direct and indirect document case, both source UI cases, history, protection, row and two-input geometry, live ODS reload, source quirks and regressions passed. Typecheck, ESLint, Prettier, JSDoc, resources, module boundaries, source layout, file-size, whitespace and scoped provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T17:31:54.079Z"
  updated_by: "EVALUATOR"
  note: "The native Multiple Operations Data dialog, typed slot, persistence and scoped formula dependency behavior match the verified source scenarios."
  evaluated_sha: "1593d5033cd88522bbb9035963bbea738f19b1b3"
  blueprint_digest: "503479809bcf960f909da64583602a40b2e19368689d171bd81b653a538cca38"
  evidence_refs:
    - ".agentplane/tasks/202612071700-MG8GYM/README.md"
    - ".agentplane/tasks/202612071700-MG8GYM/quality/20261207-173154079-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071700-MG8GYM/quality/20261207-173154079-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071700-MG8GYM/quality/20261207-173154079-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071700-MG8GYM/blueprint/resolved-snapshot.json"
    - "apps/office/src/sc/browser/presentation/calc-table-op.test.tsx"
    - "apps/office/src/sc/source/core/data/documen4.table-op.test.ts"
    - "163 Calc scenarios in 26 suites and 31 shared formula scenarios in 7 suites passed with one worker."
    - "Static gates and 35-module provenance passed."
  findings:
    - "The workbench exercises both original UI cases, protected selection admission, reference pointing, and native worksheet history."
    - "The live document uses native reference substitution, normal result restoration and dynamically recalculated ODS table formulas."
commit:
  hash: "1593d5033cd88522bbb9035963bbea738f19b1b3"
  message: "✨ MG8GYM calc: connect native Multiple Operations"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 194 targeted scenarios in 33 Calc and shared formula suites, static checks and scoped provenance passed."
events:
  -
    type: "status"
    at: "2026-12-07T17:01:29.730Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-07T17:31:25.798Z"
    author: "CODER"
    state: "ok"
    note: "Passed 194 targeted scenarios in 33 Calc and shared formula suites, with one worker. Pinned direct and indirect document case, both source UI cases, history, protection, row and two-input geometry, live ODS reload, source quirks and regressions passed. Typecheck, ESLint, Prettier, JSDoc, resources, module boundaries, source layout, file-size, whitespace and scoped provenance passed."
  -
    type: "status"
    at: "2026-12-07T17:33:51.384Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 194 targeted scenarios in 33 Calc and shared formula suites, static checks and scoped provenance passed."
doc_version: 3
doc_updated_at: "2026-12-07T17:33:51.385Z"
doc_updated_by: "CODER"
description: "Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo."
sections:
  Summary: |-
    Connect Calc native Multiple Operations dialog and table formulas

    Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo.
  Scope: |-
    - In scope: Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo.
    - Out of scope: unrelated refactors not required for "Connect Calc native Multiple Operations dialog and table formulas".
  Plan: "Connect original Data > Multiple Operations across the native modeless reference dialog, typed Sfx slots, document operation and formula evaluation. Implement the necessary source ScRefAddress/ScTabOpParam values, original relative and absolute table-operation formula generation, native temporary reference substitution, dependency invalidation and restoration over the actual spreadsheet formula model, and grouped operation history. Preserve source column, row and two-input placement and formula-range validation. Keep existing browser-native dialog and document lifecycle policy. Port both pinned multipleOperations.py UI cases, testMultipleOperations direct and indirect reference cases, and cover native two-input geometry, protection and undo, persistent formula calculation and ODS round trip with focused checks on one Vitest worker."
  Verify Steps: |-
    1. Compare the original three and five reference token shapes, row/column source offsets, source range limits, temporary reference interception, dependency collection/restoration, error handling and retained data against the pinned source. Port the pinned direct and indirect testMultipleOperations cases.
    2. Verify the mounted Data slot, original range and cell inputs, source validation messages and worksheet ref picking, both pinned UI fixtures, one- and two-input result cells, original source inputs, before/after recalculation, protection, Undo/Redo and ODS formula round trip.
    3. Run affected formula/interpreter, document, reference, history, ODS and mounted dialog tests with one worker. Run typecheck, ESLint, Prettier, docs, resources, boundaries, source tree, file-size, provenance and whitespace checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T17:31:25.798Z — VERIFY — ok

    By: CODER

    Note: Passed 194 targeted scenarios in 33 Calc and shared formula suites, with one worker. Pinned direct and indirect document case, both source UI cases, history, protection, row and two-input geometry, live ODS reload, source quirks and regressions passed. Typecheck, ESLint, Prettier, JSDoc, resources, module boundaries, source layout, file-size, whitespace and scoped provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T17:31:04.219Z, excerpt_hash=sha256:685b27a369a593cbc21e4fb99bc1f60dc50677fab0548b9edaeb3ceb50746644

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071700-MG8GYM/blueprint/resolved-snapshot.json
    - old_digest: 503479809bcf960f909da64583602a40b2e19368689d171bd81b653a538cca38
    - current_digest: 503479809bcf960f909da64583602a40b2e19368689d171bd81b653a538cca38
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071700-MG8GYM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071700-MG8GYM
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
    Implemented the upstream Multiple Operations child window and the typed TableOperation request over ScDocFunc, MultipleOpsOperation, and ScUndoTabOp. The pinned direct and indirect C++ case and both pinned one-variable UI cases passed. The workbook reopens native MULTIPLE.OPERATIONS formulas in ODS and keeps the original input and formula values while table outputs recalculate.

    Preserved and documented the original single-axis output bound, default A1 secondary reference, empty input notification, two-input validation and selected-sheet snapshot interactions (CALC-1089–CALC-1093). The scoped core tests reproduce the first three. Scope is the Calc and ODS formula path, including the source opcode and spelling across supported grammars.

    Targeted verification passed with one Vitest worker. Calc passed 163 scenarios across 26 suites and shared formula passed 31 scenarios across 7 suites. Typecheck, ESLint, Prettier, JSDoc, Calc resources, dependencies, source layout, file-size and whitespace checks passed. Scoped provenance verified 35 runtime modules and 94 resolved evidence markers with zero semantic violations.
id_source: "generated"
---
## Summary

Connect Calc native Multiple Operations dialog and table formulas

Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo.

## Scope

- In scope: Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo.
- Out of scope: unrelated refactors not required for "Connect Calc native Multiple Operations dialog and table formulas".

## Plan

Connect original Data > Multiple Operations across the native modeless reference dialog, typed Sfx slots, document operation and formula evaluation. Implement the necessary source ScRefAddress/ScTabOpParam values, original relative and absolute table-operation formula generation, native temporary reference substitution, dependency invalidation and restoration over the actual spreadsheet formula model, and grouped operation history. Preserve source column, row and two-input placement and formula-range validation. Keep existing browser-native dialog and document lifecycle policy. Port both pinned multipleOperations.py UI cases, testMultipleOperations direct and indirect reference cases, and cover native two-input geometry, protection and undo, persistent formula calculation and ODS round trip with focused checks on one Vitest worker.

## Verify Steps

1. Compare the original three and five reference token shapes, row/column source offsets, source range limits, temporary reference interception, dependency collection/restoration, error handling and retained data against the pinned source. Port the pinned direct and indirect testMultipleOperations cases.
2. Verify the mounted Data slot, original range and cell inputs, source validation messages and worksheet ref picking, both pinned UI fixtures, one- and two-input result cells, original source inputs, before/after recalculation, protection, Undo/Redo and ODS formula round trip.
3. Run affected formula/interpreter, document, reference, history, ODS and mounted dialog tests with one worker. Run typecheck, ESLint, Prettier, docs, resources, boundaries, source tree, file-size, provenance and whitespace checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T17:31:25.798Z — VERIFY — ok

By: CODER

Note: Passed 194 targeted scenarios in 33 Calc and shared formula suites, with one worker. Pinned direct and indirect document case, both source UI cases, history, protection, row and two-input geometry, live ODS reload, source quirks and regressions passed. Typecheck, ESLint, Prettier, JSDoc, resources, module boundaries, source layout, file-size, whitespace and scoped provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T17:31:04.219Z, excerpt_hash=sha256:685b27a369a593cbc21e4fb99bc1f60dc50677fab0548b9edaeb3ceb50746644

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071700-MG8GYM/blueprint/resolved-snapshot.json
- old_digest: 503479809bcf960f909da64583602a40b2e19368689d171bd81b653a538cca38
- current_digest: 503479809bcf960f909da64583602a40b2e19368689d171bd81b653a538cca38
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071700-MG8GYM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071700-MG8GYM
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

Implemented the upstream Multiple Operations child window and the typed TableOperation request over ScDocFunc, MultipleOpsOperation, and ScUndoTabOp. The pinned direct and indirect C++ case and both pinned one-variable UI cases passed. The workbook reopens native MULTIPLE.OPERATIONS formulas in ODS and keeps the original input and formula values while table outputs recalculate.

Preserved and documented the original single-axis output bound, default A1 secondary reference, empty input notification, two-input validation and selected-sheet snapshot interactions (CALC-1089–CALC-1093). The scoped core tests reproduce the first three. Scope is the Calc and ODS formula path, including the source opcode and spelling across supported grammars.

Targeted verification passed with one Vitest worker. Calc passed 163 scenarios across 26 suites and shared formula passed 31 scenarios across 7 suites. Typecheck, ESLint, Prettier, JSDoc, Calc resources, dependencies, source layout, file-size and whitespace checks passed. Scoped provenance verified 35 runtime modules and 94 resolved evidence markers with zero semantic violations.
