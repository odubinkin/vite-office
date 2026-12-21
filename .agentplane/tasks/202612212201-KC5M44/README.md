---
id: "202612212201-KC5M44"
title: "Align Calc cursor follow with visible pane boundaries"
result_summary: "Aligned Calc arrow and screen-end navigation with pane visibility after wheel travel."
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
  updated_at: "2026-12-21T22:01:53.157Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T22:06:20.256Z"
  updated_by: "CODER"
  note: "Verified d539778d2 with 5 targeted mounted tests and 5 Chrome checks, build, typecheck, lint and whitespace validation."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T22:06:20.743Z"
  updated_by: "EVALUATOR"
  note: "Calc follows visible pane edges after wheel scrolling."
  evaluated_sha: "d539778d2109710ea4348226f39fdcd12bcb70c2"
  blueprint_digest: "fd13e3307c5225fa6ef3d45163578e3188e0d43af1f6df59bd23233f7ba0ec8e"
  evidence_refs:
    - ".agentplane/tasks/202612212201-KC5M44/README.md"
    - ".agentplane/tasks/202612212201-KC5M44/quality/20261221-220620743-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212201-KC5M44/quality/20261221-220620743-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212201-KC5M44/quality/20261221-220620743-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212201-KC5M44/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/grid-wheel.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
  findings:
    - "Current displacement counts only for visible endpoint checks and screen end, preserving real page steps."
commit:
  hash: "d539778d2109710ea4348226f39fdcd12bcb70c2"
  message: "🐛 KC5M44 code: keep visible Calc cursor targets stationary after pixel scrolling"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc pane cursor follow after pixel scrolling including trailing edges and large cells."
  -
    author: "CODER"
    body: "Verified: Five focused Calc tests and five Chrome pane checks passed alongside build, typecheck, scoped lint and diff validation."
events:
  -
    type: "status"
    at: "2026-12-21T22:01:53.516Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc pane cursor follow after pixel scrolling including trailing edges and large cells."
  -
    type: "verify"
    at: "2026-12-21T22:06:20.256Z"
    author: "CODER"
    state: "ok"
    note: "Verified d539778d2 with 5 targeted mounted tests and 5 Chrome checks, build, typecheck, lint and whitespace validation."
  -
    type: "status"
    at: "2026-12-21T22:07:32.670Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Five focused Calc tests and five Chrome pane checks passed alongside build, typecheck, scoped lint and diff validation."
doc_version: 3
doc_updated_at: "2026-12-21T22:07:32.671Z"
doc_updated_by: "CODER"
description: "Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests."
sections:
  Summary: |-
    Align Calc cursor follow with visible pane boundaries

    Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests.
  Scope: |-
    - In scope: Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests.
    - Out of scope: unrelated refactors not required for "Align Calc cursor follow with visible pane boundaries".
  Plan: "Check Calc pane cursor follow after pixel scrolling including trailing edges and large cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScTabView::AlignToCursor, visible cell counts and pane geometry. Run targeted Calc viewport and browser pane navigation checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T22:06:20.256Z — VERIFY — ok

    By: CODER

    Note: Verified d539778d2 with 5 targeted mounted tests and 5 Chrome checks, build, typecheck, lint and whitespace validation.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:06:19.621Z, excerpt_hash=sha256:8ef72c6e7881787f1787b0cb8a6f36c770ca9c14767a03af94a651c29ec05f25

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212201-KC5M44/blueprint/resolved-snapshot.json
    - old_digest: fd13e3307c5225fa6ef3d45163578e3188e0d43af1f6df59bd23233f7ba0ec8e
    - current_digest: fd13e3307c5225fa6ef3d45163578e3188e0d43af1f6df59bd23233f7ba0ec8e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212201-KC5M44

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212201-KC5M44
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
  Findings: "ScTabView::AlignToCursor and MoveCursorScreen in sc/source/ui/view/tabview3.cxx use active pane visible counts. Before the patch, arrow entry into visible E6 discarded 54px and 14px of wheel displacement, and Chrome measured an unintended 1px shift on both axes. Include clipping in current visibility only, keeping aligned page sizes for subsequent origins. npm run test:calc -- calc-page-cursor.test -t 'trailing row|blocked Shift edge|active normal or frozen|repaints the new page' --maxWorkers=1 passed 5 tests including oversized cells. Vite build and Playwright calc/grid-wheel calc/xlsx-frozen-grid calc/xlsx-split-grid -g 'grid wheel|wheel moves only|scrolls both pairs' passed 5 checks using Chrome via temporary config, removed. Office typecheck, scoped Prettier, ESLint and diff check passed."
id_source: "generated"
---
## Summary

Align Calc cursor follow with visible pane boundaries

Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests.

## Scope

- In scope: Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests.
- Out of scope: unrelated refactors not required for "Align Calc cursor follow with visible pane boundaries".

## Plan

Check Calc pane cursor follow after pixel scrolling including trailing edges and large cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScTabView::AlignToCursor, visible cell counts and pane geometry. Run targeted Calc viewport and browser pane navigation checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T22:06:20.256Z — VERIFY — ok

By: CODER

Note: Verified d539778d2 with 5 targeted mounted tests and 5 Chrome checks, build, typecheck, lint and whitespace validation.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:06:19.621Z, excerpt_hash=sha256:8ef72c6e7881787f1787b0cb8a6f36c770ca9c14767a03af94a651c29ec05f25

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212201-KC5M44/blueprint/resolved-snapshot.json
- old_digest: fd13e3307c5225fa6ef3d45163578e3188e0d43af1f6df59bd23233f7ba0ec8e
- current_digest: fd13e3307c5225fa6ef3d45163578e3188e0d43af1f6df59bd23233f7ba0ec8e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212201-KC5M44

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212201-KC5M44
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

ScTabView::AlignToCursor and MoveCursorScreen in sc/source/ui/view/tabview3.cxx use active pane visible counts. Before the patch, arrow entry into visible E6 discarded 54px and 14px of wheel displacement, and Chrome measured an unintended 1px shift on both axes. Include clipping in current visibility only, keeping aligned page sizes for subsequent origins. npm run test:calc -- calc-page-cursor.test -t 'trailing row|blocked Shift edge|active normal or frozen|repaints the new page' --maxWorkers=1 passed 5 tests including oversized cells. Vite build and Playwright calc/grid-wheel calc/xlsx-frozen-grid calc/xlsx-split-grid -g 'grid wheel|wheel moves only|scrolls both pairs' passed 5 checks using Chrome via temporary config, removed. Office typecheck, scoped Prettier, ESLint and diff check passed.
