---
id: "202612212353-M1A5KM"
title: "Audit Writer tall table row autoscroll and direction reversal"
result_summary: "Aligned tall Writer row scrolling and reset drag acceleration on pointer movement."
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
  updated_at: "2026-12-21T23:53:39.663Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T23:59:16.914Z"
  updated_by: "CODER"
  note: "Verified dfeae0970 with 113 targeted tests, 7 Chrome cases, scoped lint, whitespace, typecheck and production build."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T23:59:17.408Z"
  updated_by: "EVALUATOR"
  note: "Oversized Writer table frame alignment and captured drag reversal verified."
  evaluated_sha: "dfeae0970826f2be5060f0e34e8651a7210155ad"
  blueprint_digest: "ef48273daf56d7737597d3c12de6dada0cd45ad11647ff1fa98bae156314c3c6"
  evidence_refs:
    - ".agentplane/tasks/202612212353-M1A5KM/README.md"
    - ".agentplane/tasks/202612212353-M1A5KM/quality/20261221-235917408-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212353-M1A5KM/quality/20261221-235917408-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212353-M1A5KM/quality/20261221-235917408-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212353-M1A5KM/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/native-table-mouse.test.tsx"
  findings:
    - "Retained table selection across a row taller than two viewports and verified timer acceleration with device time."
commit:
  hash: "dfeae0970826f2be5060f0e34e8651a7210155ad"
  message: "🐛 M1A5KM code: align oversized Writer rows and reset drag acceleration on movement"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer tall table row drag scroll steps, timing and direction reversal."
  -
    author: "CODER"
    body: "Verified: Verified oversized table alignment, timer acceleration and reversal in 113 focused tests and 7 Chrome cases, typecheck and lint."
events:
  -
    type: "status"
    at: "2026-12-21T23:53:40.024Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer tall table row drag scroll steps, timing and direction reversal."
  -
    type: "verify"
    at: "2026-12-21T23:59:16.914Z"
    author: "CODER"
    state: "ok"
    note: "Verified dfeae0970 with 113 targeted tests, 7 Chrome cases, scoped lint, whitespace, typecheck and production build."
  -
    type: "status"
    at: "2026-12-22T00:01:59.136Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified oversized table alignment, timer acceleration and reversal in 113 focused tests and 7 Chrome cases, typecheck and lint."
doc_version: 3
doc_updated_at: "2026-12-22T00:01:59.137Z"
doc_updated_by: "CODER"
description: "Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only."
sections:
  Summary: |-
    Audit Writer tall table row autoscroll and direction reversal

    Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only.
  Scope: |-
    - In scope: Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only.
    - Out of scope: unrelated refactors not required for "Audit Writer tall table row autoscroll and direction reversal".
  Plan: "Check Writer tall table row drag scroll steps, timing and direction reversal against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer TimerHandler, MakeSelVisible and CalcPt in upstream. Run targeted Writer table tracking unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T23:59:16.914Z — VERIFY — ok

    By: CODER

    Note: Verified dfeae0970 with 113 targeted tests, 7 Chrome cases, scoped lint, whitespace, typecheck and production build.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:59:16.271Z, excerpt_hash=sha256:6a1c51ff063226d3e0aa10bce4194acb34b74f8fd8f57432e42bc0e04f8231d3

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212353-M1A5KM/blueprint/resolved-snapshot.json
    - old_digest: ef48273daf56d7737597d3c12de6dada0cd45ad11647ff1fa98bae156314c3c6
    - current_digest: ef48273daf56d7737597d3c12de6dada0cd45ad11647ff1fa98bae156314c3c6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212353-M1A5KM

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212353-M1A5KM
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
  Findings: "SwCursorShell::UpdateCursor uses MakeVisible on the cell frame in table mode. sw/source/uibase/uiview/viewport.cxx Scroll and CalcPt clip oversized frames and align the top, with 30 percent margins for regular cells. Matched edtwin.cxx TimerHandler and JustifyAreaTimer reset, acceleration and progress past a stationary tall frame. Chrome originally placed the tall cell top 569.89 px above the clip after one tick. The corrected step aligns within 3 px and the next step reveals the following row. Verified reversal, last-cell overshoot and 800 ms through five ticks followed by 500 ms at 300 twips. npm run test:writer -- native-table-mouse.test native-table-frame-reuse.test native-table-row-drag.test native-table-column-drag.test native-headline-selection.test --maxWorkers=1 passed 113 checks. Vite build and Playwright writer-table-travel.spec -g 'oversized row|captured row|stationary row|table edges|drag back' passed 7 Chrome cases with temporary configuration removed. Scoped Prettier, ESLint, npm run typecheck and git diff --cached --check passed."
id_source: "generated"
---
## Summary

Audit Writer tall table row autoscroll and direction reversal

Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only.

## Scope

- In scope: Trace Writer selection scroll behavior for oversized table cells and reversed out-of-window drags. Correct tracking and verify time and geometry with focused checks only.
- Out of scope: unrelated refactors not required for "Audit Writer tall table row autoscroll and direction reversal".

## Plan

Check Writer tall table row drag scroll steps, timing and direction reversal against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer TimerHandler, MakeSelVisible and CalcPt in upstream. Run targeted Writer table tracking unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T23:59:16.914Z — VERIFY — ok

By: CODER

Note: Verified dfeae0970 with 113 targeted tests, 7 Chrome cases, scoped lint, whitespace, typecheck and production build.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:59:16.271Z, excerpt_hash=sha256:6a1c51ff063226d3e0aa10bce4194acb34b74f8fd8f57432e42bc0e04f8231d3

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212353-M1A5KM/blueprint/resolved-snapshot.json
- old_digest: ef48273daf56d7737597d3c12de6dada0cd45ad11647ff1fa98bae156314c3c6
- current_digest: ef48273daf56d7737597d3c12de6dada0cd45ad11647ff1fa98bae156314c3c6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212353-M1A5KM

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212353-M1A5KM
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

SwCursorShell::UpdateCursor uses MakeVisible on the cell frame in table mode. sw/source/uibase/uiview/viewport.cxx Scroll and CalcPt clip oversized frames and align the top, with 30 percent margins for regular cells. Matched edtwin.cxx TimerHandler and JustifyAreaTimer reset, acceleration and progress past a stationary tall frame. Chrome originally placed the tall cell top 569.89 px above the clip after one tick. The corrected step aligns within 3 px and the next step reveals the following row. Verified reversal, last-cell overshoot and 800 ms through five ticks followed by 500 ms at 300 twips. npm run test:writer -- native-table-mouse.test native-table-frame-reuse.test native-table-row-drag.test native-table-column-drag.test native-headline-selection.test --maxWorkers=1 passed 113 checks. Vite build and Playwright writer-table-travel.spec -g 'oversized row|captured row|stationary row|table edges|drag back' passed 7 Chrome cases with temporary configuration removed. Scoped Prettier, ESLint, npm run typecheck and git diff --cached --check passed.
