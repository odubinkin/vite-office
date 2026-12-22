---
id: "202612220602-7JB660"
title: "Audit Calc rich text row height after in-cell formatting"
result_summary: "Aligned Calc automatic heights with rich character runs."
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
  updated_at: "2026-12-22T06:02:35.874Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T06:09:49.602Z"
  updated_by: "CODER"
  note: "Verified e624e6183 with 34 targeted Calc tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T06:09:50.100Z"
  updated_by: "EVALUATOR"
  note: "Calc automatic heights fit mixed font sizes."
  evaluated_sha: "e624e6183403a0724db1ee46d45cdd94071317d4"
  blueprint_digest: "b9a01ec42f5a4007fb764ab6023de8568afb5a2730d246278fff5db0cae5ddb2"
  evidence_refs:
    - ".agentplane/tasks/202612220602-7JB660/README.md"
    - ".agentplane/tasks/202612220602-7JB660/quality/20261222-060950100-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220602-7JB660/quality/20261222-060950100-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220602-7JB660/quality/20261222-060950100-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220602-7JB660/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/formatting-toolbar.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-cell-edit-paint.ts"
    - "apps/office/src/sc/source/ui/view/viewfunc.optimal.ts"
  findings:
    - "Both Chrome baseline failures fixed, manual height retained."
commit:
  hash: "e624e6183403a0724db1ee46d45cdd94071317d4"
  message: "🐛 7JB660 code: measure Calc rows with rich character runs"
comments:
  -
    author: "CODER"
    body: "Start: check Calc row fit after existing rich text formatting commands."
  -
    author: "CODER"
    body: "Verified: 34 targeted tests, 9 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T06:02:36.256Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: check Calc row fit after existing rich text formatting commands."
  -
    type: "verify"
    at: "2026-12-22T06:09:49.602Z"
    author: "CODER"
    state: "ok"
    note: "Verified e624e6183 with 34 targeted Calc tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T06:11:00.322Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 34 targeted tests, 9 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T06:11:00.322Z"
doc_updated_by: "CODER"
description: "Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing."
sections:
  Summary: |-
    Audit Calc rich text row height after in-cell formatting

    Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing.
  Scope: |-
    - In scope: Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing.
    - Out of scope: unrelated refactors not required for "Audit Calc rich text row height after in-cell formatting".
  Plan: "Compare committed rich cell row sizing with upstream EditEngine, verify clipping after in-cell formatting, fix confirmed deviations and test history and manual rows. Retain all command, dialog and file boundaries."
  Verify Steps: "Trace Calc edit layout and selected run sizes, reproduce in Chrome, run targeted Calc formatting and height tests, scoped lint, typecheck and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T06:09:49.602Z — VERIFY — ok

    By: CODER

    Note: Verified e624e6183 with 34 targeted Calc tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:09:48.946Z, excerpt_hash=sha256:32bbc28d0acfa3de756bc3bd170ad3fef05d2cbb0f3f5528959410db03d905bf

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220602-7JB660/blueprint/resolved-snapshot.json
    - old_digest: b9a01ec42f5a4007fb764ab6023de8568afb5a2730d246278fff5db0cae5ddb2
    - current_digest: b9a01ec42f5a4007fb764ab6023de8568afb5a2730d246278fff5db0cae5ddb2
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220602-7JB660

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220602-7JB660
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
  Findings: "ScColumn::GetNeededSize in column2.cxx uses EditEngine layout with direct formatting. Chrome baselines measured 17 and 32 pixels for 49 and 64 pixel text blocks. Shared paint measurement now accounts for actual paragraph runs before margins. Verified commit, undo and redo for single, multiline and wrapped content. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Calc rich text row height after in-cell formatting

Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing.

## Scope

- In scope: Check automatic height for existing partial text formatting across commit and history against native EditEngine sizing.
- Out of scope: unrelated refactors not required for "Audit Calc rich text row height after in-cell formatting".

## Plan

Compare committed rich cell row sizing with upstream EditEngine, verify clipping after in-cell formatting, fix confirmed deviations and test history and manual rows. Retain all command, dialog and file boundaries.

## Verify Steps

Trace Calc edit layout and selected run sizes, reproduce in Chrome, run targeted Calc formatting and height tests, scoped lint, typecheck and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T06:09:49.602Z — VERIFY — ok

By: CODER

Note: Verified e624e6183 with 34 targeted Calc tests, 9 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:09:48.946Z, excerpt_hash=sha256:32bbc28d0acfa3de756bc3bd170ad3fef05d2cbb0f3f5528959410db03d905bf

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220602-7JB660/blueprint/resolved-snapshot.json
- old_digest: b9a01ec42f5a4007fb764ab6023de8568afb5a2730d246278fff5db0cae5ddb2
- current_digest: b9a01ec42f5a4007fb764ab6023de8568afb5a2730d246278fff5db0cae5ddb2
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220602-7JB660

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220602-7JB660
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

ScColumn::GetNeededSize in column2.cxx uses EditEngine layout with direct formatting. Chrome baselines measured 17 and 32 pixels for 49 and 64 pixel text blocks. Shared paint measurement now accounts for actual paragraph runs before margins. Verified commit, undo and redo for single, multiline and wrapped content. Temporary Chrome configuration removed.
