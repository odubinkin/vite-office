---
id: "202612212345-HNQ62B"
title: "Audit Writer cross-page table selection and repeated headings"
result_summary: "Preserved Writer row selection origins across page scrolling and repeated headers."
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
  updated_at: "2026-12-21T23:45:57.849Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T23:52:07.876Z"
  updated_by: "CODER"
  note: "Verified 818c1e7a9 with 111 targeted Writer checks and 6 Chrome cases including original row, repeated headings, stationary pointer, reentry and release, build, scoped lint, typecheck and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T23:52:08.368Z"
  updated_by: "EVALUATOR"
  note: "Writer table selection survives scrolling across pages and tracks outside the visible region."
  evaluated_sha: "818c1e7a92a56fb245521d77e779f24563349cfe"
  blueprint_digest: "dc1e7dfffcc8c985edefaea9dbcbb1d1abf6404bd794d8977860fbf9a46d07f2"
  evidence_refs:
    - ".agentplane/tasks/202612212345-HNQ62B/README.md"
    - ".agentplane/tasks/202612212345-HNQ62B/quality/20261221-235208368-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212345-HNQ62B/quality/20261221-235208368-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212345-HNQ62B/quality/20261221-235208368-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212345-HNQ62B/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-table-selection-drag.ts"
  findings:
    - "Cross-page and stationary pointer reproductions passed along with existing RTL and vertical writing cases."
commit:
  hash: "818c1e7a92a56fb245521d77e779f24563349cfe"
  message: "🐛 HNQ62B code: retain Writer table selection origins across scroll and follow frames"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table mouse selection across pages with repeated headings."
  -
    author: "CODER"
    body: "Verified: Verified cross-page Writer row dragging, autoscroll and cancellation with 111 focused tests, six Chrome scenarios, typecheck and lint."
events:
  -
    type: "status"
    at: "2026-12-21T23:45:58.207Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table mouse selection across pages with repeated headings."
  -
    type: "verify"
    at: "2026-12-21T23:52:07.876Z"
    author: "CODER"
    state: "ok"
    note: "Verified 818c1e7a9 with 111 targeted Writer checks and 6 Chrome cases including original row, repeated headings, stationary pointer, reentry and release, build, scoped lint, typecheck and whitespace."
  -
    type: "status"
    at: "2026-12-21T23:53:18.616Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified cross-page Writer row dragging, autoscroll and cancellation with 111 focused tests, six Chrome scenarios, typecheck and lint."
doc_version: 3
doc_updated_at: "2026-12-21T23:53:18.616Z"
doc_updated_by: "CODER"
description: "Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions."
sections:
  Summary: |-
    Audit Writer cross-page table selection and repeated headings

    Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions.
  Scope: |-
    - In scope: Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Writer cross-page table selection and repeated headings".
  Plan: "Check Writer table mouse selection across pages with repeated headings against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table mouse movement, heading selection and viewport tracking. Run targeted Writer table selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T23:52:07.876Z — VERIFY — ok

    By: CODER

    Note: Verified 818c1e7a9 with 111 targeted Writer checks and 6 Chrome cases including original row, repeated headings, stationary pointer, reentry and release, build, scoped lint, typecheck and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:52:07.233Z, excerpt_hash=sha256:922dfc1774ffb9058e23a9c40aea962f3d515edc4e593e9e187e2815faab9cc1

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212345-HNQ62B/blueprint/resolved-snapshot.json
    - old_digest: dc1e7dfffcc8c985edefaea9dbcbb1d1abf6404bd794d8977860fbf9a46d07f2
    - current_digest: dc1e7dfffcc8c985edefaea9dbcbb1d1abf6404bd794d8977860fbf9a46d07f2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212345-HNQ62B

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212345-HNQ62B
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
  Findings: "Compared sw/source/uibase/docvw/edtwin.cxx TimerHandler, LeaveArea and JustifyAreaTimer, core/frmedt/fetab.cxx SelTableRowCol and core/layout/trvlfrm.cxx GetNextPrevContentPos. Manual scrolling left 2 of 30 intended cells selected, and a stationary pointer beyond the viewport never scrolled. Retained the original box and adjusted its client coordinates on each projection. Added delayed tracking by real cell boundaries, skipping follow heading copies. Fixed a detached event subscription regression during verification. npm run test:writer -- native-table-mouse.test native-table-frame-reuse.test native-table-row-drag.test native-table-column-drag.test native-headline-selection.test --maxWorkers=1 passed 111 tests. Vite build and Playwright writer-table-travel.spec -g 'captured row|stationary row|table edges|drag back' passed 6 Chrome cases. Temporary configuration removed. Scoped Prettier, ESLint, typecheck and git diff --cached --check passed."
id_source: "generated"
---
## Summary

Audit Writer cross-page table selection and repeated headings

Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions.

## Scope

- In scope: Compare connected Writer table drag selection and viewport tracking across rendered pages and repeated headers with upstream. Repair mismatches and verify focused regressions.
- Out of scope: unrelated refactors not required for "Audit Writer cross-page table selection and repeated headings".

## Plan

Check Writer table mouse selection across pages with repeated headings against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table mouse movement, heading selection and viewport tracking. Run targeted Writer table selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T23:52:07.876Z — VERIFY — ok

By: CODER

Note: Verified 818c1e7a9 with 111 targeted Writer checks and 6 Chrome cases including original row, repeated headings, stationary pointer, reentry and release, build, scoped lint, typecheck and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:52:07.233Z, excerpt_hash=sha256:922dfc1774ffb9058e23a9c40aea962f3d515edc4e593e9e187e2815faab9cc1

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212345-HNQ62B/blueprint/resolved-snapshot.json
- old_digest: dc1e7dfffcc8c985edefaea9dbcbb1d1abf6404bd794d8977860fbf9a46d07f2
- current_digest: dc1e7dfffcc8c985edefaea9dbcbb1d1abf6404bd794d8977860fbf9a46d07f2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212345-HNQ62B

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212345-HNQ62B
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

Compared sw/source/uibase/docvw/edtwin.cxx TimerHandler, LeaveArea and JustifyAreaTimer, core/frmedt/fetab.cxx SelTableRowCol and core/layout/trvlfrm.cxx GetNextPrevContentPos. Manual scrolling left 2 of 30 intended cells selected, and a stationary pointer beyond the viewport never scrolled. Retained the original box and adjusted its client coordinates on each projection. Added delayed tracking by real cell boundaries, skipping follow heading copies. Fixed a detached event subscription regression during verification. npm run test:writer -- native-table-mouse.test native-table-frame-reuse.test native-table-row-drag.test native-table-column-drag.test native-headline-selection.test --maxWorkers=1 passed 111 tests. Vite build and Playwright writer-table-travel.spec -g 'captured row|stationary row|table edges|drag back' passed 6 Chrome cases. Temporary configuration removed. Scoped Prettier, ESLint, typecheck and git diff --cached --check passed.
