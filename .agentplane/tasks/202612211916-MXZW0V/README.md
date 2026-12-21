---
id: "202612211916-MXZW0V"
title: "Audit keyboard travel in Writer and Calc formatting palettes"
result_summary: "Aligned Writer and Calc color and border keyboard paging with native controls."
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
  updated_at: "2026-12-21T19:16:12.895Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T19:21:17.406Z"
  updated_by: "CODER"
  note: "Verified 05cf88b17 with 13 component and 28 targeted Chrome cases, build, typecheck and scoped lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T19:21:17.895Z"
  updated_by: "EVALUATOR"
  note: "Keyboard paging matches the two connected grid types."
  evaluated_sha: "05cf88b179b58ee5b2bbbd0c7b1a15935cac9d89"
  blueprint_digest: "d6e4bc48e8131c8f1442bce08653b01c93d1069401695c439d18470bc4482364"
  evidence_refs:
    - ".agentplane/tasks/202612211916-MXZW0V/README.md"
    - ".agentplane/tasks/202612211916-MXZW0V/quality/20261221-192117895-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211916-MXZW0V/quality/20261221-192117895-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211916-MXZW0V/quality/20261221-192117895-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211916-MXZW0V/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/shared/toolbar-popup-focus.spec.ts"
    - "apps/office/src/svx/browser/tbxctrls/border-popup.test.tsx"
  findings:
    - "Chrome reproduced missing page travel before the change and passed for both editors afterward."
commit:
  hash: "05cf88b179b58ee5b2bbbd0c7b1a15935cac9d89"
  message: "🐛 MXZW0V code: distinguish IconView and ValueSet paging in formatting popups"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer and Calc color and border popup keyboard travel."
  -
    author: "CODER"
    body: "Verified: Shared palette checks passed in 13 unit tests and 28 Chrome scenarios including both new regressions."
events:
  -
    type: "status"
    at: "2026-12-21T19:16:13.256Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc color and border popup keyboard travel."
  -
    type: "verify"
    at: "2026-12-21T19:21:17.406Z"
    author: "CODER"
    state: "ok"
    note: "Verified 05cf88b17 with 13 component and 28 targeted Chrome cases, build, typecheck and scoped lint."
  -
    type: "status"
    at: "2026-12-21T19:22:31.621Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Shared palette checks passed in 13 unit tests and 28 Chrome scenarios including both new regressions."
doc_version: 3
doc_updated_at: "2026-12-21T19:22:31.622Z"
doc_updated_by: "CODER"
description: "Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks."
sections:
  Summary: |-
    Audit keyboard travel in Writer and Calc formatting palettes

    Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks.
  Scope: |-
    - In scope: Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks.
    - Out of scope: unrelated refactors not required for "Audit keyboard travel in Writer and Calc formatting palettes".
  Plan: "Check Writer and Calc color and border popup keyboard travel against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SVX palette and border controls and VCL ValueSet key handling. Run targeted shared popup unit and browser checks for both applications. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T19:21:17.406Z — VERIFY — ok

    By: CODER

    Note: Verified 05cf88b17 with 13 component and 28 targeted Chrome cases, build, typecheck and scoped lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:21:16.772Z, excerpt_hash=sha256:959ff026e5a977a09bd2518cf6018b5fb78badf00ec27f69e52b54d4bc018d00

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211916-MXZW0V/blueprint/resolved-snapshot.json
    - old_digest: d6e4bc48e8131c8f1442bce08653b01c93d1069401695c439d18470bc4482364
    - current_digest: d6e4bc48e8131c8f1442bce08653b01c93d1069401695c439d18470bc4482364
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211916-MXZW0V

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211916-MXZW0V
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
  Findings: "svx/source/tbxctrls/tbcontrl.cxx binds colors to IconView and borders to ValueSet. vcl/source/treelist/iconviewimpl.cxx clamps the row then column and accepts Shift paging. svtools/source/control/valueset.cxx clamps downward to the final item and skips modified paging. Both Chrome palette travel tests failed before the patch on PageDown. Commit 05cf88b17 passed npm run test:shared -- CommandToolbar.test.tsx ColorControl.test.tsx border-popup.test.tsx --maxWorkers=1 (13), npm run typecheck, scoped ESLint, git diff --check, vite build and Playwright shared/toolbar-popup-focus shared/toolbar-navigation calc/borders calc/colors calc/formatting-toolbar with toolbar, color, popup, border and focus filters (28). Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit keyboard travel in Writer and Calc formatting palettes

Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks.

## Scope

- In scope: Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks.
- Out of scope: unrelated refactors not required for "Audit keyboard travel in Writer and Calc formatting palettes".

## Plan

Check Writer and Calc color and border popup keyboard travel against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SVX palette and border controls and VCL ValueSet key handling. Run targeted shared popup unit and browser checks for both applications. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T19:21:17.406Z — VERIFY — ok

By: CODER

Note: Verified 05cf88b17 with 13 component and 28 targeted Chrome cases, build, typecheck and scoped lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T19:21:16.772Z, excerpt_hash=sha256:959ff026e5a977a09bd2518cf6018b5fb78badf00ec27f69e52b54d4bc018d00

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211916-MXZW0V/blueprint/resolved-snapshot.json
- old_digest: d6e4bc48e8131c8f1442bce08653b01c93d1069401695c439d18470bc4482364
- current_digest: d6e4bc48e8131c8f1442bce08653b01c93d1069401695c439d18470bc4482364
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211916-MXZW0V

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211916-MXZW0V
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

svx/source/tbxctrls/tbcontrl.cxx binds colors to IconView and borders to ValueSet. vcl/source/treelist/iconviewimpl.cxx clamps the row then column and accepts Shift paging. svtools/source/control/valueset.cxx clamps downward to the final item and skips modified paging. Both Chrome palette travel tests failed before the patch on PageDown. Commit 05cf88b17 passed npm run test:shared -- CommandToolbar.test.tsx ColorControl.test.tsx border-popup.test.tsx --maxWorkers=1 (13), npm run typecheck, scoped ESLint, git diff --check, vite build and Playwright shared/toolbar-popup-focus shared/toolbar-navigation calc/borders calc/colors calc/formatting-toolbar with toolbar, color, popup, border and focus filters (28). Temporary Chrome configuration removed.
