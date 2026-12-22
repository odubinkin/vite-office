---
id: "202612220143-2TQ1MT"
title: "Audit Calc fill handle scrolling and release"
result_summary: "Aligned AutoFill scrolling, fixed pane activation and release with Calc selection tracking."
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
  updated_at: "2026-12-22T01:43:07.447Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T01:49:18.219Z"
  updated_by: "CODER"
  note: "Verified d032a16e0 with 23 targeted Calc tests, 14 Chrome cases, typecheck, build, ESLint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T01:49:18.710Z"
  updated_by: "EVALUATOR"
  note: "AutoFill uses VCL selection timing and commits the displayed range."
  evaluated_sha: "d032a16e02c3186d710c1f17337a66e4f298a39a"
  blueprint_digest: "7fabc282b2ab823c7a89c2cdc1d2257ca195793cf1cd0ba5d3bd78bc19e83256"
  evidence_refs:
    - ".agentplane/tasks/202612220143-2TQ1MT/README.md"
    - ".agentplane/tasks/202612220143-2TQ1MT/quality/20261222-014918710-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220143-2TQ1MT/quality/20261222-014918710-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220143-2TQ1MT/quality/20261222-014918710-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220143-2TQ1MT/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/auto-fill.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-auto-fill.test.tsx"
  findings:
    - "Mouse jitter and modifier replay no longer advance outside the timer. Frozen pane activation defers scrolling."
commit:
  hash: "d032a16e02c3186d710c1f17337a66e4f298a39a"
  message: "🐛 2TQ1MT code: sample Calc fill drags on the selection timer and keep the preview endpoint"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc fill handle scrolling, modifier replay and release."
  -
    author: "CODER"
    body: "Verified: Verified 23 targeted Calc tests, 14 Chrome checks, build, typecheck, scoped lint and whitespace."
events:
  -
    type: "status"
    at: "2026-12-22T01:43:07.807Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc fill handle scrolling, modifier replay and release."
  -
    type: "verify"
    at: "2026-12-22T01:49:18.219Z"
    author: "CODER"
    state: "ok"
    note: "Verified d032a16e0 with 23 targeted Calc tests, 14 Chrome cases, typecheck, build, ESLint and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T01:50:27.371Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 23 targeted Calc tests, 14 Chrome checks, build, typecheck, scoped lint and whitespace."
doc_version: 3
doc_updated_at: "2026-12-22T01:50:27.372Z"
doc_updated_by: "CODER"
description: "Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged."
sections:
  Summary: |-
    Audit Calc fill handle scrolling and release

    Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged.
  Scope: |-
    - In scope: Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged.
    - Out of scope: unrelated refactors not required for "Audit Calc fill handle scrolling and release".
  Plan: "Check Calc fill handle scrolling, modifier replay and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScViewFunctionSet, ScGridWindow and VCL SelectionEngine. Run targeted Calc autofill tests and Chrome drag checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T01:49:18.219Z — VERIFY — ok

    By: CODER

    Note: Verified d032a16e0 with 23 targeted Calc tests, 14 Chrome cases, typecheck, build, ESLint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:49:17.574Z, excerpt_hash=sha256:3d4021c57166768edc2c1ed3d6e0f40775e627206fb214ca622c19835fea4a6d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220143-2TQ1MT/blueprint/resolved-snapshot.json
    - old_digest: 7fabc282b2ab823c7a89c2cdc1d2257ca195793cf1cd0ba5d3bd78bc19e83256
    - current_digest: 7fabc282b2ab823c7a89c2cdc1d2257ca195793cf1cd0ba5d3bd78bc19e83256
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220143-2TQ1MT

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220143-2TQ1MT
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
  Findings: "SelectionEngine::SelMouseMove in seleng.cxx retains the last outside event until the timer expires. ScViewFunctionSet::SetCursorAtPoint in select.cxx suppresses scrolling while switching out of a fixed pane. ScGridWindow::MouseButtonUp in gridwin.cxx reads the release modifier and commits the existing endpoint. Before changes, three unit cases failed and Chrome measured scrollTop 3 instead of 1 on motion and Ctrl before the next tick. Shared the gesture timer, skipped the first pan on pane switch and kept the displayed endpoint. Ran npm run test:calc -- calc-pointer-selection.test calc-formula-pointing.test calc-auto-fill.test --maxWorkers=1 (23 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Chrome via temporary local config (removed) ran auto-fill.spec (8 passed) and cell-selection.spec header-gestures.spec -g 'drag scrolling|drags a header|extends and toggles|row and column selection' (6 passed)."
id_source: "generated"
---
## Summary

Audit Calc fill handle scrolling and release

Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged.

## Scope

- In scope: Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged.
- Out of scope: unrelated refactors not required for "Audit Calc fill handle scrolling and release".

## Plan

Check Calc fill handle scrolling, modifier replay and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScViewFunctionSet, ScGridWindow and VCL SelectionEngine. Run targeted Calc autofill tests and Chrome drag checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T01:49:18.219Z — VERIFY — ok

By: CODER

Note: Verified d032a16e0 with 23 targeted Calc tests, 14 Chrome cases, typecheck, build, ESLint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:49:17.574Z, excerpt_hash=sha256:3d4021c57166768edc2c1ed3d6e0f40775e627206fb214ca622c19835fea4a6d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220143-2TQ1MT/blueprint/resolved-snapshot.json
- old_digest: 7fabc282b2ab823c7a89c2cdc1d2257ca195793cf1cd0ba5d3bd78bc19e83256
- current_digest: 7fabc282b2ab823c7a89c2cdc1d2257ca195793cf1cd0ba5d3bd78bc19e83256
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220143-2TQ1MT

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220143-2TQ1MT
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

SelectionEngine::SelMouseMove in seleng.cxx retains the last outside event until the timer expires. ScViewFunctionSet::SetCursorAtPoint in select.cxx suppresses scrolling while switching out of a fixed pane. ScGridWindow::MouseButtonUp in gridwin.cxx reads the release modifier and commits the existing endpoint. Before changes, three unit cases failed and Chrome measured scrollTop 3 instead of 1 on motion and Ctrl before the next tick. Shared the gesture timer, skipped the first pan on pane switch and kept the displayed endpoint. Ran npm run test:calc -- calc-pointer-selection.test calc-formula-pointing.test calc-auto-fill.test --maxWorkers=1 (23 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Chrome via temporary local config (removed) ran auto-fill.spec (8 passed) and cell-selection.spec header-gestures.spec -g 'drag scrolling|drags a header|extends and toggles|row and column selection' (6 passed).
