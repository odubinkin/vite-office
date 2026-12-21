---
id: "202612212115-54X5VV"
title: "Align Calc sheet wheel scrolling with upstream"
result_summary: "Aligned Calc wheel distances and protected frozen axes."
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
  updated_at: "2026-12-21T21:15:15.946Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T21:21:20.228Z"
  updated_by: "CODER"
  note: "Verified e5e026d50 with 6 focused Vitest and 5 Chrome cases including frozen and split sheets, typecheck and scoped lint."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T21:21:20.714Z"
  updated_by: "EVALUATOR"
  note: "Worksheet wheel distances verified across zoom and pane modes."
  evaluated_sha: "e5e026d50795adf48939f89fca82c7d07863b6dd"
  blueprint_digest: "ef8ef89d02feb0017119152f947c7d183246a57b6cea009172fd73ee6f8bb7a5"
  evidence_refs:
    - ".agentplane/tasks/202612212115-54X5VV/README.md"
    - ".agentplane/tasks/202612212115-54X5VV/quality/20261221-212120714-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212115-54X5VV/quality/20261221-212120714-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212115-54X5VV/quality/20261221-212120714-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212115-54X5VV/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/grid-wheel.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
  findings:
    - "Direct DOM scroll magnified small deltas on compressed sheet tracks."
commit:
  hash: "e5e026d50795adf48939f89fca82c7d07863b6dd"
  message: "🐛 54X5VV code: scroll Calc panes in worksheet units and respect frozen axes"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc wheel scrolling and cursor stability in normal, frozen and split grids."
  -
    author: "CODER"
    body: "Verified: Six focused unit checks and five Chrome cases passed across zoom levels, split and frozen panes."
events:
  -
    type: "status"
    at: "2026-12-21T21:15:16.303Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc wheel scrolling and cursor stability in normal, frozen and split grids."
  -
    type: "verify"
    at: "2026-12-21T21:21:20.228Z"
    author: "CODER"
    state: "ok"
    note: "Verified e5e026d50 with 6 focused Vitest and 5 Chrome cases including frozen and split sheets, typecheck and scoped lint."
  -
    type: "status"
    at: "2026-12-21T21:22:28.920Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Six focused unit checks and five Chrome cases passed across zoom levels, split and frozen panes."
doc_version: 3
doc_updated_at: "2026-12-21T21:22:28.921Z"
doc_updated_by: "CODER"
description: "Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks."
sections:
  Summary: |-
    Align Calc sheet wheel scrolling with upstream

    Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks.
  Scope: |-
    - In scope: Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks.
    - Out of scope: unrelated refactors not required for "Align Calc sheet wheel scrolling with upstream".
  Plan: "Check Calc wheel scrolling and cursor stability in normal, frozen and split grids against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc wheel event routing and physical to logical viewport mapping. Run targeted Calc viewport unit and Chrome grid wheel tests. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T21:21:20.228Z — VERIFY — ok

    By: CODER

    Note: Verified e5e026d50 with 6 focused Vitest and 5 Chrome cases including frozen and split sheets, typecheck and scoped lint.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:21:19.590Z, excerpt_hash=sha256:ea9da09e4715a65845f8658c0d5317e0abdd3a58333d592e514803e8f77a557d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212115-54X5VV/blueprint/resolved-snapshot.json
    - old_digest: ef8ef89d02feb0017119152f947c7d183246a57b6cea009172fd73ee6f8bb7a5
    - current_digest: ef8ef89d02feb0017119152f947c7d183246a57b6cea009172fd73ee6f8bb7a5
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212115-54X5VV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212115-54X5VV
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
  Findings: "ScGridWindow::Command and ScTabView::ScrollCommand in gridwin.cxx and tabview.cxx route wheels by pane and dismiss notes. VCL window2.cxx HandleScrollCommand accumulates line fractions. Direct browser scrolling of compressed tracks caused all three new Chrome cases to fail before e5e026d50. Applied logical pixel offsets and measured cell distances. Passed focused Vitest calc-page-cursor, calc-zoom and calc-view-controller checks and Playwright grid-wheel, xlsx-frozen-grid, xlsx-split-grid and comment-overlay wheel cases with temporary Chrome config removed. Scoped lint, diff check and office typecheck clean."
id_source: "generated"
---
## Summary

Align Calc sheet wheel scrolling with upstream

Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks.

## Scope

- In scope: Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks.
- Out of scope: unrelated refactors not required for "Align Calc sheet wheel scrolling with upstream".

## Plan

Check Calc wheel scrolling and cursor stability in normal, frozen and split grids against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc wheel event routing and physical to logical viewport mapping. Run targeted Calc viewport unit and Chrome grid wheel tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T21:21:20.228Z — VERIFY — ok

By: CODER

Note: Verified e5e026d50 with 6 focused Vitest and 5 Chrome cases including frozen and split sheets, typecheck and scoped lint.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:21:19.590Z, excerpt_hash=sha256:ea9da09e4715a65845f8658c0d5317e0abdd3a58333d592e514803e8f77a557d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212115-54X5VV/blueprint/resolved-snapshot.json
- old_digest: ef8ef89d02feb0017119152f947c7d183246a57b6cea009172fd73ee6f8bb7a5
- current_digest: ef8ef89d02feb0017119152f947c7d183246a57b6cea009172fd73ee6f8bb7a5
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212115-54X5VV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212115-54X5VV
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

ScGridWindow::Command and ScTabView::ScrollCommand in gridwin.cxx and tabview.cxx route wheels by pane and dismiss notes. VCL window2.cxx HandleScrollCommand accumulates line fractions. Direct browser scrolling of compressed tracks caused all three new Chrome cases to fail before e5e026d50. Applied logical pixel offsets and measured cell distances. Passed focused Vitest calc-page-cursor, calc-zoom and calc-view-controller checks and Playwright grid-wheel, xlsx-frozen-grid, xlsx-split-grid and comment-overlay wheel cases with temporary Chrome config removed. Scoped lint, diff check and office typecheck clean.
