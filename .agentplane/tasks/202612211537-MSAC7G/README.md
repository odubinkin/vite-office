---
id: "202612211537-MSAC7G"
title: "Review connected Calc keyboard column and row sizing"
result_summary: "Aligned Calc keyboard sizing with cursor geometry and input state."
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
  updated_at: "2026-12-21T15:38:02.295Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T15:43:18.041Z"
  updated_by: "CODER"
  note: "Verified 28e28c2be with 38 focused Calc unit tests, 7 Chrome checks, lint, build, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T15:43:18.524Z"
  updated_by: "EVALUATOR"
  note: "Alt arrows resize Calc cursor axes and retain pending input."
  evaluated_sha: "28e28c2be456457aafe34dde45345a03760ec982"
  blueprint_digest: "fcdb773b1654371ca59085d2d8d089ab3b5a560c33413b9894b14b0c22c299cf"
  evidence_refs:
    - ".agentplane/tasks/202612211537-MSAC7G/README.md"
    - ".agentplane/tasks/202612211537-MSAC7G/quality/20261221-154318524-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211537-MSAC7G/quality/20261221-154318524-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211537-MSAC7G/quality/20261221-154318524-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211537-MSAC7G/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/header-gestures.spec.ts"
    - "apps/office/src/sc/source/ui/view/column-width.test.ts"
  findings:
    - "Verified narrow and long values in one column and existing mouse gestures."
commit:
  hash: "28e28c2be456457aafe34dde45345a03760ec982"
  message: "🐛 MSAC7G code: align Calc Alt arrow sizing with cursor and input geometry"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc grid sizing, selection and undo behavior."
  -
    author: "CODER"
    body: "Verified: 38 Calc unit and 7 targeted browser checks passed with typecheck, build and lint."
events:
  -
    type: "status"
    at: "2026-12-21T15:38:02.654Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc grid sizing, selection and undo behavior."
  -
    type: "verify"
    at: "2026-12-21T15:43:18.041Z"
    author: "CODER"
    state: "ok"
    note: "Verified 28e28c2be with 38 focused Calc unit tests, 7 Chrome checks, lint, build, types and whitespace."
  -
    type: "status"
    at: "2026-12-21T15:44:23.259Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 38 Calc unit and 7 targeted browser checks passed with typecheck, build and lint."
doc_version: 3
doc_updated_at: "2026-12-21T15:44:23.259Z"
doc_updated_by: "CODER"
description: "Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows."
sections:
  Summary: |-
    Review connected Calc keyboard column and row sizing

    Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows.
  Scope: |-
    - In scope: Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Review connected Calc keyboard column and row sizing".
  Plan: "Check Calc keyboard sizing and optimal sizes against native grid handling, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc sizing and keyboard handlers. Run targeted Calc unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T15:43:18.041Z — VERIFY — ok

    By: CODER

    Note: Verified 28e28c2be with 38 focused Calc unit tests, 7 Chrome checks, lint, build, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:43:17.414Z, excerpt_hash=sha256:b5f46fcf6eface984ab55959a7998ed50cb4bf2eeaa9c90fb12d5695bcf6e220

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211537-MSAC7G/blueprint/resolved-snapshot.json
    - old_digest: fcdb773b1654371ca59085d2d8d089ab3b5a560c33413b9894b14b0c22c299cf
    - current_digest: fcdb773b1654371ca59085d2d8d089ab3b5a560c33413b9894b14b0c22c299cf
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211537-MSAC7G

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211537-MSAC7G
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
  Findings: "Traced TabKeyInput in tabvwsh4.cxx and ModifyCellSize in viewfunc.cxx. Before correction Alt+Right left the header at 85 pixels. Verified geometry changes, undo, protected axes and selection retention. Shift sizing measures the single cell without whole-column padding, or measures pending input without accepting it. npm run test:calc -- column-width.test.ts colrowba.test.ts calc-input-traversal.test.tsx calc-pointer-selection.test.tsx --maxWorkers=1 passed 38. Chrome header-gestures passed 7. Vite build, npm run typecheck, scoped eslint and git diff --check passed. Removed temporary browser config."
id_source: "generated"
---
## Summary

Review connected Calc keyboard column and row sizing

Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows.

## Scope

- In scope: Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows.
- Out of scope: unrelated refactors not required for "Review connected Calc keyboard column and row sizing".

## Plan

Check Calc keyboard sizing and optimal sizes against native grid handling, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc sizing and keyboard handlers. Run targeted Calc unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T15:43:18.041Z — VERIFY — ok

By: CODER

Note: Verified 28e28c2be with 38 focused Calc unit tests, 7 Chrome checks, lint, build, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T15:43:17.414Z, excerpt_hash=sha256:b5f46fcf6eface984ab55959a7998ed50cb4bf2eeaa9c90fb12d5695bcf6e220

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211537-MSAC7G/blueprint/resolved-snapshot.json
- old_digest: fcdb773b1654371ca59085d2d8d089ab3b5a560c33413b9894b14b0c22c299cf
- current_digest: fcdb773b1654371ca59085d2d8d089ab3b5a560c33413b9894b14b0c22c299cf
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211537-MSAC7G

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211537-MSAC7G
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

Traced TabKeyInput in tabvwsh4.cxx and ModifyCellSize in viewfunc.cxx. Before correction Alt+Right left the header at 85 pixels. Verified geometry changes, undo, protected axes and selection retention. Shift sizing measures the single cell without whole-column padding, or measures pending input without accepting it. npm run test:calc -- column-width.test.ts colrowba.test.ts calc-input-traversal.test.tsx calc-pointer-selection.test.tsx --maxWorkers=1 passed 38. Chrome header-gestures passed 7. Vite build, npm run typecheck, scoped eslint and git diff --check passed. Removed temporary browser config.
