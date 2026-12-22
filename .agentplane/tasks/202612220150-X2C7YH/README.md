---
id: "202612220150-X2C7YH"
title: "Audit Calc reference and page break drag tracking"
result_summary: "Restored Calc formula reference and print boundary drag tracking, scrolling and release."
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
  updated_at: "2026-12-22T01:50:52.665Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T01:58:24.280Z"
  updated_by: "CODER"
  note: "Verified a1ba35565 with 20 focused tests and 13 Chrome scenarios, typecheck, build, ESLint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T01:58:24.780Z"
  updated_by: "EVALUATOR"
  note: "Restored gesture capture alongside comment dismissal and measured the reference and page break after scrolling."
  evaluated_sha: "a1ba35565f4672f95a87a7912397d78a95a9b7c1"
  blueprint_digest: "a1d9b67ca60ffb5b8dd198fb3243b513da5b299528a4208a09bce3556d42b3ed"
  evidence_refs:
    - ".agentplane/tasks/202612220150-X2C7YH/README.md"
    - ".agentplane/tasks/202612220150-X2C7YH/quality/20261222-015824780-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220150-X2C7YH/quality/20261222-015824780-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220150-X2C7YH/quality/20261222-015824780-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220150-X2C7YH/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/formula-pointing.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-break-drag.test.tsx"
    - "apps/office/src/sc/browser/presentation/calc-range-finder.test.tsx"
  findings:
    - "The shared sampler advances on outside release. Return commits the tracked print boundary and Escape cancels it."
commit:
  hash: "a1ba35565f4672f95a87a7912397d78a95a9b7c1"
  message: "🐛 X2C7YH code: restore Calc reference and page break dragging and snap after scrolling"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc formula reference and page break drag scrolling, pane transitions and release."
  -
    author: "CODER"
    body: "Verified: Verified 20 focused Calc tests, 13 Chrome cases, build, typecheck, scoped lint and whitespace."
events:
  -
    type: "status"
    at: "2026-12-22T01:50:53.024Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc formula reference and page break drag scrolling, pane transitions and release."
  -
    type: "verify"
    at: "2026-12-22T01:58:24.280Z"
    author: "CODER"
    state: "ok"
    note: "Verified a1ba35565 with 20 focused tests and 13 Chrome scenarios, typecheck, build, ESLint and whitespace."
  -
    type: "status"
    at: "2026-12-22T01:59:33.334Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 20 focused Calc tests, 13 Chrome cases, build, typecheck, scoped lint and whitespace."
doc_version: 3
doc_updated_at: "2026-12-22T01:59:33.334Z"
doc_updated_by: "CODER"
description: "Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior."
sections:
  Summary: |-
    Audit Calc reference and page break drag tracking

    Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior.
  Scope: |-
    - In scope: Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc reference and page break drag tracking".
  Plan: "Check Calc formula reference and page break drag scrolling, pane transitions and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScGridWindow range finder and page break handlers. Run targeted Calc unit and Chrome drag checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T01:58:24.280Z — VERIFY — ok

    By: CODER

    Note: Verified a1ba35565 with 20 focused tests and 13 Chrome scenarios, typecheck, build, ESLint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:58:23.630Z, excerpt_hash=sha256:f7aab9273b3e7711a5a64477979546b9e2f8b6de68358146de0dce5085f08bd1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220150-X2C7YH/blueprint/resolved-snapshot.json
    - old_digest: a1d9b67ca60ffb5b8dd198fb3243b513da5b299528a4208a09bce3556d42b3ed
    - current_digest: a1d9b67ca60ffb5b8dd198fb3243b513da5b299528a4208a09bce3556d42b3ed
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220150-X2C7YH

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220150-X2C7YH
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
  Findings: "ScGridWindow::RFMouseMove (gridwin.cxx) and PagebreakMove (gridwin2.cxx) scroll first including release. tabview5.cxx sets the repeat to 10 ms. VCL winproc.cxx accepts Return and ScGridWindow::Tracking forwards the final point. Note dismissal overwrote the capture handler, breaking four existing tests and both new edge tests. Restoring capture alone left B30 instead of B31 and a misplaced manual break. Both handlers now share post-scroll sampling. Checked frozen pane promotion, tracking cancellation and Return. The live pointing test holds the button until the selection timer scrolls and verifies the editor after release. Ran npm run test:calc -- calc-page-break-drag.test calc-range-finder.test calc-options.test --maxWorkers=1 (20 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Installed Chrome via temporary config (removed) ran formula-pointing.spec xlsx-split-grid.spec comment-overlay.spec --workers=1 (13 passed)."
id_source: "generated"
---
## Summary

Audit Calc reference and page break drag tracking

Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior.

## Scope

- In scope: Compare the existing reference and page break drag gestures, scrolling across panes and release with Calc upstream. Preserve file and dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Calc reference and page break drag tracking".

## Plan

Check Calc formula reference and page break drag scrolling, pane transitions and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScGridWindow range finder and page break handlers. Run targeted Calc unit and Chrome drag checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T01:58:24.280Z — VERIFY — ok

By: CODER

Note: Verified a1ba35565 with 20 focused tests and 13 Chrome scenarios, typecheck, build, ESLint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T01:58:23.630Z, excerpt_hash=sha256:f7aab9273b3e7711a5a64477979546b9e2f8b6de68358146de0dce5085f08bd1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220150-X2C7YH/blueprint/resolved-snapshot.json
- old_digest: a1d9b67ca60ffb5b8dd198fb3243b513da5b299528a4208a09bce3556d42b3ed
- current_digest: a1d9b67ca60ffb5b8dd198fb3243b513da5b299528a4208a09bce3556d42b3ed
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220150-X2C7YH

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220150-X2C7YH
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

ScGridWindow::RFMouseMove (gridwin.cxx) and PagebreakMove (gridwin2.cxx) scroll first including release. tabview5.cxx sets the repeat to 10 ms. VCL winproc.cxx accepts Return and ScGridWindow::Tracking forwards the final point. Note dismissal overwrote the capture handler, breaking four existing tests and both new edge tests. Restoring capture alone left B30 instead of B31 and a misplaced manual break. Both handlers now share post-scroll sampling. Checked frozen pane promotion, tracking cancellation and Return. The live pointing test holds the button until the selection timer scrolls and verifies the editor after release. Ran npm run test:calc -- calc-page-break-drag.test calc-range-finder.test calc-options.test --maxWorkers=1 (20 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Installed Chrome via temporary config (removed) ran formula-pointing.spec xlsx-split-grid.spec comment-overlay.spec --workers=1 (13 passed).
