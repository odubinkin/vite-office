---
id: "202612220617-0TQJP1"
title: "Check Calc edit growth and caret scrolling in split and frozen panes"
result_summary: "Aligned Calc edit scrolling in split and frozen panes."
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
  updated_at: "2026-12-22T06:17:38.529Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T06:21:03.852Z"
  updated_by: "CODER"
  note: "Verified 1287802c4 with 36 targeted Calc tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T06:21:04.352Z"
  updated_by: "EVALUATOR"
  note: "Calc scrolls the active edit surface to its moving selection endpoint."
  evaluated_sha: "1287802c45002276617c1f54f4eb685ffa25b8ed"
  blueprint_digest: "c5188f6e6535fcf18d2d6a127e3c25ab704d5d6dd4c0d355a6445cecb059edf6"
  evidence_refs:
    - ".agentplane/tasks/202612220617-0TQJP1/README.md"
    - ".agentplane/tasks/202612220617-0TQJP1/quality/20261222-062104352-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220617-0TQJP1/quality/20261222-062104352-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220617-0TQJP1/quality/20261222-062104352-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220617-0TQJP1/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/live-pane-edit.ts"
    - "apps/office/src/sc/browser/presentation/cell-input-selection.ts"
  findings:
    - "Chrome reproduced hidden carets in both upper panes. Both pass along with adjacent line and input cases."
commit:
  hash: "1287802c45002276617c1f54f4eb685ffa25b8ed"
  message: "🐛 0TQJP1 code: reveal Calc edit selection within the active pane"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc pane editing with upstream."
  -
    author: "CODER"
    body: "Verified: 36 targeted tests, 9 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T06:17:38.893Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc pane editing with upstream."
  -
    type: "verify"
    at: "2026-12-22T06:21:03.852Z"
    author: "CODER"
    state: "ok"
    note: "Verified 1287802c4 with 36 targeted Calc tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T06:22:16.645Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 36 targeted tests, 9 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T06:22:16.645Z"
doc_updated_by: "CODER"
description: "Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies."
sections:
  Summary: |-
    Check Calc edit growth and caret scrolling in split and frozen panes

    Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies.
  Scope: |-
    - In scope: Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies.
    - Out of scope: unrelated refactors not required for "Check Calc edit growth and caret scrolling in split and frozen panes".
  Plan: "Compare live edit bounds and caret scrolling with upstream in frozen and split panes. Reproduce, fix connected editor mismatches and run focused checks. Preserve dialogs and file behavior."
  Verify Steps: "Trace EditGrowY and scrolling. Run focused Chrome split and frozen pane cases, targeted Calc input tests, lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T06:21:03.852Z — VERIFY — ok

    By: CODER

    Note: Verified 1287802c4 with 36 targeted Calc tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:21:03.156Z, excerpt_hash=sha256:7bf1ef3ad01c192eda8457cda670bd47f7454a5bc8073feb0173d5454d6c7505

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220617-0TQJP1/blueprint/resolved-snapshot.json
    - old_digest: c5188f6e6535fcf18d2d6a127e3c25ab704d5d6dd4c0d355a6445cecb059edf6
    - current_digest: c5188f6e6535fcf18d2d6a127e3c25ab704d5d6dd4c0d355a6445cecb059edf6
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220617-0TQJP1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220617-0TQJP1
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
  Findings: "ScViewData::EditGrowY sets AUTOSCROLL at the pane boundary, ImpEditView::ShowCursor follows the moving selection endpoint. After 22 paragraph breaks Chrome left 196 pixels below the frozen pane and 175 below the split pane. Both fixtures now expose the trailing blank line and final glyph, scroll on Ctrl+Home/End with Shift, and preserve the divider on Escape."
id_source: "generated"
---
## Summary

Check Calc edit growth and caret scrolling in split and frozen panes

Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies.

## Scope

- In scope: Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies.
- Out of scope: unrelated refactors not required for "Check Calc edit growth and caret scrolling in split and frozen panes".

## Plan

Compare live edit bounds and caret scrolling with upstream in frozen and split panes. Reproduce, fix connected editor mismatches and run focused checks. Preserve dialogs and file behavior.

## Verify Steps

Trace EditGrowY and scrolling. Run focused Chrome split and frozen pane cases, targeted Calc input tests, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T06:21:03.852Z — VERIFY — ok

By: CODER

Note: Verified 1287802c4 with 36 targeted Calc tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:21:03.156Z, excerpt_hash=sha256:7bf1ef3ad01c192eda8457cda670bd47f7454a5bc8073feb0173d5454d6c7505

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220617-0TQJP1/blueprint/resolved-snapshot.json
- old_digest: c5188f6e6535fcf18d2d6a127e3c25ab704d5d6dd4c0d355a6445cecb059edf6
- current_digest: c5188f6e6535fcf18d2d6a127e3c25ab704d5d6dd4c0d355a6445cecb059edf6
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220617-0TQJP1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220617-0TQJP1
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

ScViewData::EditGrowY sets AUTOSCROLL at the pane boundary, ImpEditView::ShowCursor follows the moving selection endpoint. After 22 paragraph breaks Chrome left 196 pixels below the frozen pane and 175 below the split pane. Both fixtures now expose the trailing blank line and final glyph, scroll on Ctrl+Home/End with Shift, and preserve the divider on Escape.
