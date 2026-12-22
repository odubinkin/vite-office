---
id: "202612220002-Q85P1R"
title: "Match Writer text selection beyond viewport edges"
result_summary: "Aligned Writer text selection outside the viewport and shared the native drag timer with tables."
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
  updated_at: "2026-12-22T00:02:24.005Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T00:11:07.997Z"
  updated_by: "CODER"
  note: "Verified e64d87989 with 75 focused unit tests, 19 Chrome scenarios, lint, typecheck and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T00:11:08.493Z"
  updated_by: "EVALUATOR"
  note: "Existing Writer text gestures continue outside the canvas and release cleanly."
  evaluated_sha: "e64d87989ba08a00e3e5293444e1e82c54a91f12"
  blueprint_digest: "a7c8c7d3b348bb7fc667869aa45893795b56023c9d28d210cf67e801d37dec15"
  evidence_refs:
    - ".agentplane/tasks/202612220002-Q85P1R/README.md"
    - ".agentplane/tasks/202612220002-Q85P1R/quality/20261222-001108493-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220002-Q85P1R/quality/20261222-001108493-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220002-Q85P1R/quality/20261222-001108493-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220002-Q85P1R/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-repeated-click.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-selection-drag.test.ts"
  findings:
    - "Shared selection timer preserves table behavior and follows the active text range in both directions."
commit:
  hash: "e64d87989ba08a00e3e5293444e1e82c54a91f12"
  message: "🐛 Q85P1R code: continue Writer text selection outside the viewport"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer character and repeated click selection beyond viewport edges."
  -
    author: "CODER"
    body: "Verified: Verified stationary drag, reversal and capture release in 75 focused tests and 19 Chrome cases, typecheck and lint."
events:
  -
    type: "status"
    at: "2026-12-22T00:02:24.363Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer character and repeated click selection beyond viewport edges."
  -
    type: "verify"
    at: "2026-12-22T00:11:07.997Z"
    author: "CODER"
    state: "ok"
    note: "Verified e64d87989 with 75 focused unit tests, 19 Chrome scenarios, lint, typecheck and whitespace checks."
  -
    type: "status"
    at: "2026-12-22T00:12:17.061Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified stationary drag, reversal and capture release in 75 focused tests and 19 Chrome cases, typecheck and lint."
doc_version: 3
doc_updated_at: "2026-12-22T00:12:17.062Z"
doc_updated_by: "CODER"
description: "Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries."
sections:
  Summary: |-
    Match Writer text selection beyond viewport edges

    Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries.
  Scope: |-
    - In scope: Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries.
    - Out of scope: unrelated refactors not required for "Match Writer text selection beyond viewport edges".
  Plan: "Check Writer character and repeated click selection beyond viewport edges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwEditWin timer handling and viewport scrolling. Run targeted Writer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T00:11:07.997Z — VERIFY — ok

    By: CODER

    Note: Verified e64d87989 with 75 focused unit tests, 19 Chrome scenarios, lint, typecheck and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:11:07.308Z, excerpt_hash=sha256:fdb911a70b6290a220776799f738d26bb46b9366519d1f2bd4e0d2e350f7c35a

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220002-Q85P1R/blueprint/resolved-snapshot.json
    - old_digest: a7c8c7d3b348bb7fc667869aa45893795b56023c9d28d210cf67e801d37dec15
    - current_digest: a7c8c7d3b348bb7fc667869aa45893795b56023c9d28d210cf67e801d37dec15
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220002-Q85P1R

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220002-Q85P1R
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
  Findings: "SwEditWin::MouseMove, LeaveArea, TimerHandler and JustifyAreaTimer in sw/source/uibase/docvw/edtwin.cxx project text hits one twentieth of the viewport beyond its edge. SwView::CalcPt in uibase/uiview/viewport.cxx uses caret overflow and interval dependent margins. Before correction all three Chrome drags remained at scrollTop 0 for 2500 ms. Now stationary character, word and sentence drags extend, reverse and stop on release outside. Fake timers verify 150 percent zoom, five initial 800 ms ticks, a 50 ms accelerated tick, reversal and reentry. npm run test:writer -- writer-selection-drag.test writer-geometry.test native-table-mouse.test native-table-frame-reuse.test native-table-frame-lifetime.test writer-selection.test --maxWorkers=1 passed 75 checks. Vite build and Playwright writer-repeated-click.spec writer-document-selection.spec and seven drag scenarios in writer-table-travel.spec passed 19 cases in Chrome. Temporary config removed. Scoped Prettier, ESLint, npm run typecheck and git diff --cached --check passed."
id_source: "generated"
---
## Summary

Match Writer text selection beyond viewport edges

Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries.

## Scope

- In scope: Compare existing pointer drag for character and repeated clicks to SwEditWin and correct selection and scrolling across viewport boundaries.
- Out of scope: unrelated refactors not required for "Match Writer text selection beyond viewport edges".

## Plan

Check Writer character and repeated click selection beyond viewport edges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwEditWin timer handling and viewport scrolling. Run targeted Writer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T00:11:07.997Z — VERIFY — ok

By: CODER

Note: Verified e64d87989 with 75 focused unit tests, 19 Chrome scenarios, lint, typecheck and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T00:11:07.308Z, excerpt_hash=sha256:fdb911a70b6290a220776799f738d26bb46b9366519d1f2bd4e0d2e350f7c35a

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220002-Q85P1R/blueprint/resolved-snapshot.json
- old_digest: a7c8c7d3b348bb7fc667869aa45893795b56023c9d28d210cf67e801d37dec15
- current_digest: a7c8c7d3b348bb7fc667869aa45893795b56023c9d28d210cf67e801d37dec15
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220002-Q85P1R

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220002-Q85P1R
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

SwEditWin::MouseMove, LeaveArea, TimerHandler and JustifyAreaTimer in sw/source/uibase/docvw/edtwin.cxx project text hits one twentieth of the viewport beyond its edge. SwView::CalcPt in uibase/uiview/viewport.cxx uses caret overflow and interval dependent margins. Before correction all three Chrome drags remained at scrollTop 0 for 2500 ms. Now stationary character, word and sentence drags extend, reverse and stop on release outside. Fake timers verify 150 percent zoom, five initial 800 ms ticks, a 50 ms accelerated tick, reversal and reentry. npm run test:writer -- writer-selection-drag.test writer-geometry.test native-table-mouse.test native-table-frame-reuse.test native-table-frame-lifetime.test writer-selection.test --maxWorkers=1 passed 75 checks. Vite build and Playwright writer-repeated-click.spec writer-document-selection.spec and seven drag scenarios in writer-table-travel.spec passed 19 cases in Chrome. Temporary config removed. Scoped Prettier, ESLint, npm run typecheck and git diff --cached --check passed.
