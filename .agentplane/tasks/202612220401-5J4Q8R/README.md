---
id: "202612220401-5J4Q8R"
title: "Align Calc single-click selection transitions with VCL"
result_summary: "Aligned Calc grid double-click caret positioning with the native edit view and verified Ctrl and Shift selection transitions."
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
  updated_at: "2026-12-22T04:01:31.867Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T04:06:47.417Z"
  updated_by: "CODER"
  note: "Verified 46cbe6e0e in 34 focused unit checks, nine Chrome scenarios, typecheck, production build, lint and staged whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T04:06:47.920Z"
  updated_by: "EVALUATOR"
  note: "Calc double click now matches the insertion point of a physical single click in the open editor."
  evaluated_sha: "46cbe6e0e21e55a0eb1a30b1af6201e49f471bad"
  blueprint_digest: "09fee5b6408244002a82795d4c9595d890e7d1281657921d34685c6dbc757552"
  evidence_refs:
    - ".agentplane/tasks/202612220401-5J4Q8R/README.md"
    - ".agentplane/tasks/202612220401-5J4Q8R/quality/20261222-040647920-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220401-5J4Q8R/quality/20261222-040647920-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220401-5J4Q8R/quality/20261222-040647920-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220401-5J4Q8R/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/cell-input-selection.ts"
  findings:
    - "Preserved F2 and reference entry, checked Ctrl selection, Shift and arrows."
commit:
  hash: "46cbe6e0e21e55a0eb1a30b1af6201e49f471bad"
  message: "🐛 5J4Q8R code: place the Calc edit caret at the grid double click"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc single-click selection and keyboard transitions."
  -
    author: "CODER"
    body: "Verified: Both original failures and long cell text now match live clicks. All 34 targeted unit and 9 Chrome checks, lint, build and typecheck passed."
events:
  -
    type: "status"
    at: "2026-12-22T04:01:32.224Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc single-click selection and keyboard transitions."
  -
    type: "verify"
    at: "2026-12-22T04:06:47.417Z"
    author: "CODER"
    state: "ok"
    note: "Verified 46cbe6e0e in 34 focused unit checks, nine Chrome scenarios, typecheck, production build, lint and staged whitespace checks."
  -
    type: "status"
    at: "2026-12-22T04:07:57.236Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Both original failures and long cell text now match live clicks. All 34 targeted unit and 9 Chrome checks, lint, build and typecheck passed."
doc_version: 3
doc_updated_at: "2026-12-22T04:07:57.237Z"
doc_updated_by: "CODER"
description: "Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands."
sections:
  Summary: |-
    Align Calc single-click selection transitions with VCL

    Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands.
  Scope: |-
    - In scope: Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands.
    - Out of scope: unrelated refactors not required for "Align Calc single-click selection transitions with VCL".
  Plan: "Check Calc single-click selection and keyboard transitions against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL SelectionEngine, ScGridWindow and ScViewFunctionSet selection paths. Run targeted Calc unit and browser checks for mouse and keyboard selection. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T04:06:47.417Z — VERIFY — ok

    By: CODER

    Note: Verified 46cbe6e0e in 34 focused unit checks, nine Chrome scenarios, typecheck, production build, lint and staged whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:06:46.761Z, excerpt_hash=sha256:1757e0d83cdb11271114fce316c5aca3d9c39014e604c9364f637250695951cc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220401-5J4Q8R/blueprint/resolved-snapshot.json
    - old_digest: 09fee5b6408244002a82795d4c9595d890e7d1281657921d34685c6dbc757552
    - current_digest: 09fee5b6408244002a82795d4c9595d890e7d1281657921d34685c6dbc757552
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220401-5J4Q8R

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220401-5J4Q8R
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
  Findings: "Traced VCL seleng.cxx, Calc tabview3.cxx and select.cxx i3875. Single Ctrl click with Shift extension, arrow reversal and repeat toggle already matched. ScGridWindow::MouseButtonUp in gridwin.cxx lines 2632-2705 sends a single click to the EditView on double click. Before the fix Chrome reported insertion offsets 8 vs 2 and 9 vs 1 for text and formula. The new code resolves the point on the rendered edit control. Checked inserted text, a long scrolled draft and F2 placement. npm run test:calc -- calc-presenters.test calc-input-mode.test calc-pointer-selection.test calc-selection-mode.test pointer-selection.test --maxWorkers=1 passed 34 checks. Nine selected Chrome cases from cell-selection.spec and formula-pointing.spec passed. Temporary channel config removed. Vite build, npm run typecheck, scoped ESLint and git diff --cached --check passed."
id_source: "generated"
---
## Summary

Align Calc single-click selection transitions with VCL

Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands.

## Scope

- In scope: Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands.
- Out of scope: unrelated refactors not required for "Align Calc single-click selection transitions with VCL".

## Plan

Check Calc single-click selection and keyboard transitions against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL SelectionEngine, ScGridWindow and ScViewFunctionSet selection paths. Run targeted Calc unit and browser checks for mouse and keyboard selection. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T04:06:47.417Z — VERIFY — ok

By: CODER

Note: Verified 46cbe6e0e in 34 focused unit checks, nine Chrome scenarios, typecheck, production build, lint and staged whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T04:06:46.761Z, excerpt_hash=sha256:1757e0d83cdb11271114fce316c5aca3d9c39014e604c9364f637250695951cc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220401-5J4Q8R/blueprint/resolved-snapshot.json
- old_digest: 09fee5b6408244002a82795d4c9595d890e7d1281657921d34685c6dbc757552
- current_digest: 09fee5b6408244002a82795d4c9595d890e7d1281657921d34685c6dbc757552
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220401-5J4Q8R

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220401-5J4Q8R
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

Traced VCL seleng.cxx, Calc tabview3.cxx and select.cxx i3875. Single Ctrl click with Shift extension, arrow reversal and repeat toggle already matched. ScGridWindow::MouseButtonUp in gridwin.cxx lines 2632-2705 sends a single click to the EditView on double click. Before the fix Chrome reported insertion offsets 8 vs 2 and 9 vs 1 for text and formula. The new code resolves the point on the rendered edit control. Checked inserted text, a long scrolled draft and F2 placement. npm run test:calc -- calc-presenters.test calc-input-mode.test calc-pointer-selection.test calc-selection-mode.test pointer-selection.test --maxWorkers=1 passed 34 checks. Nine selected Chrome cases from cell-selection.spec and formula-pointing.spec passed. Temporary channel config removed. Vite build, npm run typecheck, scoped ESLint and git diff --cached --check passed.
