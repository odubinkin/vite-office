---
id: "202612211553-J5BQAV"
title: "Audit connected Writer and Calc toolbar button projections"
result_summary: "Aligned formula toolbar images and function menu behavior across Writer and Calc."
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
  updated_at: "2026-12-21T15:53:56.867Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T16:02:00.127Z"
  updated_by: "CODER"
  note: "Verified 9949b9cd8 with 24 focused unit tests and 20 Chrome cases across Writer and Calc, lint, build, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T16:02:00.610Z"
  updated_by: "EVALUATOR"
  note: "Formula toolbar command images and function dropdown behavior match pinned resources and preserve current editing state."
  evaluated_sha: "9949b9cd8a66dcfb9da5c5592521040bc9e46dfb"
  blueprint_digest: "80f4abb9f65829217b1755f616553b25974fad09cd44681e81b91ad8518cf0b9"
  evidence_refs:
    - ".agentplane/tasks/202612211553-J5BQAV/README.md"
    - ".agentplane/tasks/202612211553-J5BQAV/quality/20261221-160200610-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211553-J5BQAV/quality/20261221-160200610-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211553-J5BQAV/quality/20261221-160200610-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211553-J5BQAV/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/e2e/calc/formula-bar.spec.ts"
    - "apps/office/e2e/shared/toolbar-navigation.spec.ts"
  findings:
    - "Validated draft retention, selection replacement, focus, stable layout, small toolbar command images and input modes."
commit:
  hash: "9949b9cd8a66dcfb9da5c5592521040bc9e46dfb"
  message: "🐛 J5BQAV code: use native formula toolbar images and preserve draft on menu dismissal"
comments:
  -
    author: "CODER"
    body: "Start: inspect connected toolbar image coverage and button presentation."
  -
    author: "CODER"
    body: "Verified: 24 focused unit tests and 20 Chrome checks passed with lint, build and types."
events:
  -
    type: "status"
    at: "2026-12-21T15:53:57.227Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect connected toolbar image coverage and button presentation."
  -
    type: "verify"
    at: "2026-12-21T16:02:00.127Z"
    author: "CODER"
    state: "ok"
    note: "Verified 9949b9cd8 with 24 focused unit tests and 20 Chrome cases across Writer and Calc, lint, build, types and whitespace."
  -
    type: "status"
    at: "2026-12-21T16:03:05.306Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 24 focused unit tests and 20 Chrome checks passed with lint, build and types."
doc_version: 3
doc_updated_at: "2026-12-21T16:03:05.307Z"
doc_updated_by: "CODER"
description: "Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar button projections

    Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows.
  Scope: |-
    - In scope: Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar button projections".
  Plan: "Check mounted toolbar buttons and labels in Writer and Calc against native toolbar definitions, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace toolbar image and label handling. Run targeted presentation and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T16:02:00.127Z — VERIFY — ok

    By: CODER

    Note: Verified 9949b9cd8 with 24 focused unit tests and 20 Chrome cases across Writer and Calc, lint, build, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T16:01:59.492Z, excerpt_hash=sha256:66748b07e7ace138891453da8e0fa1b6155231bec175f84f2acffbf900c23622

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211553-J5BQAV/blueprint/resolved-snapshot.json
    - old_digest: 80f4abb9f65829217b1755f616553b25974fad09cd44681e81b91ad8518cf0b9
    - current_digest: 80f4abb9f65829217b1755f616553b25974fad09cd44681e81b91ad8518cf0b9
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211553-J5BQAV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211553-J5BQAV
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
  Findings: "Matched Writer and Calc inputwin.cxx image IDs through bitmaps.hlst and colibre/links.txt. Five SVG files match pinned files byte for byte. Writer inputwinmenu.ui groups, separators and tokens use the shared popup. Before correction Escape removed the formula field with its draft and Calc showed no Colibre images in idle controls. Verified popup dismissal and nested selection, stable input bounds after removing a 4px shift, and ToolBox::KeyInput dropdown keys. npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx --maxWorkers=1 passed 9. npm run test:calc -- calc-autosum-menu.test.tsx calc-input-mode.test.tsx calc-formula-pointing.test.tsx calc-presenters.test.tsx --maxWorkers=1 passed 15. Chrome writer-table-navigation and calc/formula-bar passed 18, shared/toolbar-navigation toolbar cycles passed 2. Rechecked both formula toolbar cases after final geometry adjustment. Vite build, npm run typecheck, scoped eslint and git diff --check passed. Removed temporary browser config."
id_source: "generated"
---
## Summary

Audit connected Writer and Calc toolbar button projections

Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows.

## Scope

- In scope: Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar button projections".

## Plan

Check mounted toolbar buttons and labels in Writer and Calc against native toolbar definitions, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace toolbar image and label handling. Run targeted presentation and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T16:02:00.127Z — VERIFY — ok

By: CODER

Note: Verified 9949b9cd8 with 24 focused unit tests and 20 Chrome cases across Writer and Calc, lint, build, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T16:01:59.492Z, excerpt_hash=sha256:66748b07e7ace138891453da8e0fa1b6155231bec175f84f2acffbf900c23622

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211553-J5BQAV/blueprint/resolved-snapshot.json
- old_digest: 80f4abb9f65829217b1755f616553b25974fad09cd44681e81b91ad8518cf0b9
- current_digest: 80f4abb9f65829217b1755f616553b25974fad09cd44681e81b91ad8518cf0b9
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211553-J5BQAV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211553-J5BQAV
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

Matched Writer and Calc inputwin.cxx image IDs through bitmaps.hlst and colibre/links.txt. Five SVG files match pinned files byte for byte. Writer inputwinmenu.ui groups, separators and tokens use the shared popup. Before correction Escape removed the formula field with its draft and Calc showed no Colibre images in idle controls. Verified popup dismissal and nested selection, stable input bounds after removing a 4px shift, and ToolBox::KeyInput dropdown keys. npm run test:writer -- WriterFormulaToolbar.test.tsx WriterAutoSum.test.tsx --maxWorkers=1 passed 9. npm run test:calc -- calc-autosum-menu.test.tsx calc-input-mode.test.tsx calc-formula-pointing.test.tsx calc-presenters.test.tsx --maxWorkers=1 passed 15. Chrome writer-table-navigation and calc/formula-bar passed 18, shared/toolbar-navigation toolbar cycles passed 2. Rechecked both formula toolbar cases after final geometry adjustment. Vite build, npm run typecheck, scoped eslint and git diff --check passed. Removed temporary browser config.
