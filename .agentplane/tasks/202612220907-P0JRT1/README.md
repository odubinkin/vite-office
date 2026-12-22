---
id: "202612220907-P0JRT1"
title: "Audit Calc cursor and range travel across hidden and merged cells"
result_summary: "Aligned Calc screen navigation through merged cells and formula references."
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
  updated_at: "2026-12-22T09:07:43.107Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T09:13:47.786Z"
  updated_by: "CODER"
  note: "Verified d1f903ae0 with npm run test:calc -- calc-page-cursor.test tabview2-protection.test tabview3.test calc-presenters.test viewdata.page.test --maxWorkers=1 (55 passed), eight Chrome cell-selection cases, Vite build, typecheck, scoped Prettier, ESLint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T09:13:48.285Z"
  updated_by: "EVALUATOR"
  note: "Calc resolves merged screen targets and preserves formula input."
  evaluated_sha: "d1f903ae0dfe2e137cb86fa2fd2266eae4898c04"
  blueprint_digest: "bdcecfd8e29152fc95a29c92b56e25db111ed39527739045256fb9ca79074809"
  evidence_refs:
    - ".agentplane/tasks/202612220907-P0JRT1/README.md"
    - ".agentplane/tasks/202612220907-P0JRT1/quality/20261222-091348285-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220907-P0JRT1/quality/20261222-091348285-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220907-P0JRT1/quality/20261222-091348285-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220907-P0JRT1/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
  findings:
    - "All three screen command regressions passed along with hidden-origin arrow and selection cases."
commit:
  hash: "d1f903ae0dfe2e137cb86fa2fd2266eae4898c04"
  message: "🐛 P0JRT1 code: preserve Calc screen endpoints through merges and formula input"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc cursor and selection travel over hidden and merged cells with upstream."
  -
    author: "CODER"
    body: "Verified: 55 targeted tests, 8 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T09:07:43.468Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc cursor and selection travel over hidden and merged cells with upstream."
  -
    type: "verify"
    at: "2026-12-22T09:13:47.786Z"
    author: "CODER"
    state: "ok"
    note: "Verified d1f903ae0 with npm run test:calc -- calc-page-cursor.test tabview2-protection.test tabview3.test calc-presenters.test viewdata.page.test --maxWorkers=1 (55 passed), eight Chrome cell-selection cases, Vite build, typecheck, scoped Prettier, ESLint and whitespace."
  -
    type: "status"
    at: "2026-12-22T09:14:59.873Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 55 targeted tests, 8 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T09:14:59.874Z"
doc_updated_by: "CODER"
description: "Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells."
sections:
  Summary: |-
    Audit Calc cursor and range travel across hidden and merged cells

    Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells.
  Scope: |-
    - In scope: Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor and range travel across hidden and merged cells".
  Plan: "Compare cursor and range movement over hidden and merged cells with upstream Calc. Reproduce mismatches, repair connected navigation and validate in focused tests. Preserve dialog and file behavior."
  Verify Steps: "Trace native Calc movement routes. Run targeted Calc cursor and selection tests, Chrome checks, types, scoped lint and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T09:13:47.786Z — VERIFY — ok

    By: CODER

    Note: Verified d1f903ae0 with npm run test:calc -- calc-page-cursor.test tabview2-protection.test tabview3.test calc-presenters.test viewdata.page.test --maxWorkers=1 (55 passed), eight Chrome cell-selection cases, Vite build, typecheck, scoped Prettier, ESLint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:13:47.128Z, excerpt_hash=sha256:ccbb5b9eb7c982be1d1020bbda52933c093f231ce29a789d6fa1f4376db21445

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220907-P0JRT1/blueprint/resolved-snapshot.json
    - old_digest: bdcecfd8e29152fc95a29c92b56e25db111ed39527739045256fb9ca79074809
    - current_digest: bdcecfd8e29152fc95a29c92b56e25db111ed39527739045256fb9ca79074809
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220907-P0JRT1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220907-P0JRT1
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
  Findings: "ScTabView::MoveCursorScreen saves the physical endpoint then calls SkipOverlapped and MoveCursorAbs. ScCellShell::ExecuteMove exempts these slots from direct input commit and SetCursorAtCell routes live references. Three mounted regressions reproduced a D8 overshoot, lost incoming row after moving up and a committed formula. Resolve the absolute anchor and preserve the reference editor and old coordinates. Chrome independently checked normal and Shift arrows when the origin row or column of a merge was hidden. Removed temporary Chrome configuration."
id_source: "generated"
---
## Summary

Audit Calc cursor and range travel across hidden and merged cells

Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells.

## Scope

- In scope: Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells.
- Out of scope: unrelated refactors not required for "Audit Calc cursor and range travel across hidden and merged cells".

## Plan

Compare cursor and range movement over hidden and merged cells with upstream Calc. Reproduce mismatches, repair connected navigation and validate in focused tests. Preserve dialog and file behavior.

## Verify Steps

Trace native Calc movement routes. Run targeted Calc cursor and selection tests, Chrome checks, types, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T09:13:47.786Z — VERIFY — ok

By: CODER

Note: Verified d1f903ae0 with npm run test:calc -- calc-page-cursor.test tabview2-protection.test tabview3.test calc-presenters.test viewdata.page.test --maxWorkers=1 (55 passed), eight Chrome cell-selection cases, Vite build, typecheck, scoped Prettier, ESLint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:13:47.128Z, excerpt_hash=sha256:ccbb5b9eb7c982be1d1020bbda52933c093f231ce29a789d6fa1f4376db21445

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220907-P0JRT1/blueprint/resolved-snapshot.json
- old_digest: bdcecfd8e29152fc95a29c92b56e25db111ed39527739045256fb9ca79074809
- current_digest: bdcecfd8e29152fc95a29c92b56e25db111ed39527739045256fb9ca79074809
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220907-P0JRT1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220907-P0JRT1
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

ScTabView::MoveCursorScreen saves the physical endpoint then calls SkipOverlapped and MoveCursorAbs. ScCellShell::ExecuteMove exempts these slots from direct input commit and SetCursorAtCell routes live references. Three mounted regressions reproduced a D8 overshoot, lost incoming row after moving up and a committed formula. Resolve the absolute anchor and preserve the reference editor and old coordinates. Chrome independently checked normal and Shift arrows when the origin row or column of a merge was hidden. Removed temporary Chrome configuration.
