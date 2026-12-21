---
id: "202612211507-CREJ13"
title: "Audit Calc cursor travel during cell entry"
result_summary: "Aligned Calc Alt+Enter block input and Right arrow completion with the native input handler."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-21T15:08:00.000Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T15:16:09.455Z"
  updated_by: "CODER"
  note: "Verified 5f1f03d3f with 30 focused unit and 19 Chrome tests, build, lint, typecheck and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T15:16:09.946Z"
  updated_by: "EVALUATOR"
  note: "Calc editing follows the native selection and cursor paths for block entry and partial AutoInput."
  evaluated_sha: "5f1f03d3fab9a5963444c6be97058c542e6d87a4"
  blueprint_digest: "787c1f7d6d22b6d5585de3e5f9f724c3c3550940d8bffddbdd73998935a2b9ac"
  evidence_refs:
    - ".agentplane/tasks/202612211507-CREJ13/README.md"
    - ".agentplane/tasks/202612211507-CREJ13/quality/20261221-151609946-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211507-CREJ13/quality/20261221-151609946-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211507-CREJ13/quality/20261221-151609946-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211507-CREJ13/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/source/ui/view/paste-block.test.ts"
  findings:
    - "Failing C2 and Right scenarios now pass alongside selection, formula pointing and undo checks."
commit:
  hash: "5f1f03d3fab9a5963444c6be97058c542e6d87a4"
  message: "🐛 CREJ13 code: match Calc block input and partial completion key handling"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc edit and travel state in keyboard handlers."
  -
    author: "CODER"
    body: "Verified: Calc block entry, AutoInput and keyboard traversal passed 30 focused unit and 19 Chrome checks with lint, typecheck and build."
events:
  -
    type: "status"
    at: "2026-12-21T15:08:00.362Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc edit and travel state in keyboard handlers."
  -
    type: "verify"
    at: "2026-12-21T15:16:09.455Z"
    author: "CODER"
    state: "ok"
    note: "Verified 5f1f03d3f with 30 focused unit and 19 Chrome tests, build, lint, typecheck and whitespace."
  -
    type: "status"
    at: "2026-12-21T15:17:20.340Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc block entry, AutoInput and keyboard traversal passed 30 focused unit and 19 Chrome checks with lint, typecheck and build."
doc_version: 3
doc_updated_at: "2026-12-21T15:17:20.340Z"
doc_updated_by: "CODER"
description: "Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes."
sections:
  Summary: |-
    Audit Calc cursor travel during cell entry

    Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes.
  Scope: |-
    - In scope: Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel during cell entry".
  Plan: "Check Calc cell entry and traversal after editing against native ScInputHandler and ScTabView, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc input and cursor handlers. Run targeted Calc unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T15:16:09.455Z — VERIFY — ok

    By: CODER

    Note: Verified 5f1f03d3f with 30 focused unit and 19 Chrome tests, build, lint, typecheck and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:16:08.826Z, excerpt_hash=sha256:ef5a0e6ea357f18db23c98b39d7c280ec7b4d62582b71810862420a24eee93a3

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211507-CREJ13/blueprint/resolved-snapshot.json
    - old_digest: 787c1f7d6d22b6d5585de3e5f9f724c3c3550940d8bffddbdd73998935a2b9ac
    - current_digest: 787c1f7d6d22b6d5585de3e5f9f724c3c3550940d8bffddbdd73998935a2b9ac
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211507-CREJ13

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211507-CREJ13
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
  Findings: "Native sc/source/ui/view/tabvwsh4.cxx separates direct typing from in-place KeyInput in app/inputhdl.cxx. Typed Alt+Enter stays put while table/top block entry calls MoveCursorEnter. Restored viewfun2.cxx EnterBlock with one native clip, including strings, numbers, multiline objects and formula adjustment. Before: Alt+Enter left C2 empty in B2:C3 and Right committed the Si common prefix prematurely. After: Chrome verifies block undo/redo, relative formula results, all three entry contexts and continued typing after Right. Unhandled Ctrl+Tab reaches the existing sheet accelerator after AutoInput. Passed npm run test:calc -- paste-block.test.ts calc-autoinput.test.tsx calc-input-modification.test.ts formula-pointing.test.ts --maxWorkers=1 (30), targeted Chrome calc/cell-selection calc/formula-pointing calc/edit-text-object calc/formula-bar (19), vite build, npm run typecheck, scoped Prettier and ESLint and git diff --cached --check. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Audit Calc cursor travel during cell entry

Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes.

## Scope

- In scope: Compare mounted Calc text entry, arrow, Tab and Return behavior and selection travel with the native input handler. Correct observed differences without new UI commands, file or dialog changes.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel during cell entry".

## Plan

Check Calc cell entry and traversal after editing against native ScInputHandler and ScTabView, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc input and cursor handlers. Run targeted Calc unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T15:16:09.455Z — VERIFY — ok

By: CODER

Note: Verified 5f1f03d3f with 30 focused unit and 19 Chrome tests, build, lint, typecheck and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:16:08.826Z, excerpt_hash=sha256:ef5a0e6ea357f18db23c98b39d7c280ec7b4d62582b71810862420a24eee93a3

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211507-CREJ13/blueprint/resolved-snapshot.json
- old_digest: 787c1f7d6d22b6d5585de3e5f9f724c3c3550940d8bffddbdd73998935a2b9ac
- current_digest: 787c1f7d6d22b6d5585de3e5f9f724c3c3550940d8bffddbdd73998935a2b9ac
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211507-CREJ13

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211507-CREJ13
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

Native sc/source/ui/view/tabvwsh4.cxx separates direct typing from in-place KeyInput in app/inputhdl.cxx. Typed Alt+Enter stays put while table/top block entry calls MoveCursorEnter. Restored viewfun2.cxx EnterBlock with one native clip, including strings, numbers, multiline objects and formula adjustment. Before: Alt+Enter left C2 empty in B2:C3 and Right committed the Si common prefix prematurely. After: Chrome verifies block undo/redo, relative formula results, all three entry contexts and continued typing after Right. Unhandled Ctrl+Tab reaches the existing sheet accelerator after AutoInput. Passed npm run test:calc -- paste-block.test.ts calc-autoinput.test.tsx calc-input-modification.test.ts formula-pointing.test.ts --maxWorkers=1 (30), targeted Chrome calc/cell-selection calc/formula-pointing calc/edit-text-object calc/formula-bar (19), vite build, npm run typecheck, scoped Prettier and ESLint and git diff --cached --check. Temporary Chrome config removed.
