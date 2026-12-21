---
id: "202612212154-EXQX37"
title: "Audit Calc arrow travel over hidden axes"
result_summary: "Aligned Calc selection follow at hidden sheet edges."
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
  updated_at: "2026-12-21T21:54:43.901Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T22:00:10.583Z"
  updated_by: "CODER"
  note: "Verified 775496f9f with 10 targeted Vitest and 6 Chrome cases covering selection, protected and merged cells, wheel and pane follow."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T22:00:11.074Z"
  updated_by: "EVALUATOR"
  note: "Blocked Shift moves now reveal the active selection edge and correct partial clipping."
  evaluated_sha: "775496f9f9ed7c716dea116ee9ec98c90e9de158"
  blueprint_digest: "38e53505287962aca606960b2858b23860ec5abeda9d35b8b142f49a1335d43c"
  evidence_refs:
    - ".agentplane/tasks/202612212154-EXQX37/README.md"
    - ".agentplane/tasks/202612212154-EXQX37/quality/20261221-220011074-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212154-EXQX37/quality/20261221-220011074-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212154-EXQX37/quality/20261221-220011074-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212154-EXQX37/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/calc-page-cursor.test.tsx"
  findings:
    - "The controller treated an unchanged range as a reason to skip AlignToCursor. A partial wheel displacement also left the target under the headers."
commit:
  hash: "775496f9f9ed7c716dea116ee9ec98c90e9de158"
  message: "🐛 EXQX37 code: reveal unchanged Calc selection edges across hidden rows and columns"
comments:
  -
    author: "CODER"
    body: "Start: inspect Calc arrow navigation and Shift travel through hidden rows and columns."
  -
    author: "CODER"
    body: "Verified: Ten targeted Calc unit checks and six Chrome cases passed for hidden axes, selection reversal and wheel follow."
events:
  -
    type: "status"
    at: "2026-12-21T21:54:44.261Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc arrow navigation and Shift travel through hidden rows and columns."
  -
    type: "verify"
    at: "2026-12-21T22:00:10.583Z"
    author: "CODER"
    state: "ok"
    note: "Verified 775496f9f with 10 targeted Vitest and 6 Chrome cases covering selection, protected and merged cells, wheel and pane follow."
  -
    type: "status"
    at: "2026-12-21T22:01:27.210Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Ten targeted Calc unit checks and six Chrome cases passed for hidden axes, selection reversal and wheel follow."
doc_version: 3
doc_updated_at: "2026-12-21T22:01:27.211Z"
doc_updated_by: "CODER"
description: "Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences."
sections:
  Summary: |-
    Audit Calc arrow travel over hidden axes

    Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences.
  Scope: |-
    - In scope: Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences.
    - Out of scope: unrelated refactors not required for "Audit Calc arrow travel over hidden axes".
  Plan: "Check Calc arrow navigation and Shift travel through hidden rows and columns against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScTabView::MoveCursorRel, ExpandBlock and hidden cell handling. Run targeted Calc selection, hidden axis and browser travel checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T22:00:10.583Z — VERIFY — ok

    By: CODER

    Note: Verified 775496f9f with 10 targeted Vitest and 6 Chrome cases covering selection, protected and merged cells, wheel and pane follow.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:00:09.947Z, excerpt_hash=sha256:90db38c088443b947d6fbb20820a94aa0eb2935f347005c90835e25d0f93fbcc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212154-EXQX37/blueprint/resolved-snapshot.json
    - old_digest: 38e53505287962aca606960b2858b23860ec5abeda9d35b8b142f49a1335d43c
    - current_digest: 38e53505287962aca606960b2858b23860ec5abeda9d35b8b142f49a1335d43c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212154-EXQX37

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212154-EXQX37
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
  Findings: "ScTabView::ExpandBlock in tabview2.cxx initializes the mark and calls AlignToCursor even when movement is blocked. MoveCursorRel treats ordinary arrows separately. Before 775496f9f the mounted test remained at origin [9,15] instead of [3,3] and Chrome could not find D4 after Shift+Up. A second Chrome check found a 19 by 9 pixel displacement under the headers when the origin index stayed constant. Restored block initialization and follow without reporting a changed range, and realigned clipped first cells. Ten focused Calc Vitest checks and six Chrome cases passed including cell-selection and grid-wheel at 100 and 150 percent. Local browser config removed. Vite build, scoped lint, typecheck and diff checks passed."
id_source: "generated"
---
## Summary

Audit Calc arrow travel over hidden axes

Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences.

## Scope

- In scope: Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences.
- Out of scope: unrelated refactors not required for "Audit Calc arrow travel over hidden axes".

## Plan

Check Calc arrow navigation and Shift travel through hidden rows and columns against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScTabView::MoveCursorRel, ExpandBlock and hidden cell handling. Run targeted Calc selection, hidden axis and browser travel checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T22:00:10.583Z — VERIFY — ok

By: CODER

Note: Verified 775496f9f with 10 targeted Vitest and 6 Chrome cases covering selection, protected and merged cells, wheel and pane follow.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:00:09.947Z, excerpt_hash=sha256:90db38c088443b947d6fbb20820a94aa0eb2935f347005c90835e25d0f93fbcc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212154-EXQX37/blueprint/resolved-snapshot.json
- old_digest: 38e53505287962aca606960b2858b23860ec5abeda9d35b8b142f49a1335d43c
- current_digest: 38e53505287962aca606960b2858b23860ec5abeda9d35b8b142f49a1335d43c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212154-EXQX37

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212154-EXQX37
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

ScTabView::ExpandBlock in tabview2.cxx initializes the mark and calls AlignToCursor even when movement is blocked. MoveCursorRel treats ordinary arrows separately. Before 775496f9f the mounted test remained at origin [9,15] instead of [3,3] and Chrome could not find D4 after Shift+Up. A second Chrome check found a 19 by 9 pixel displacement under the headers when the origin index stayed constant. Restored block initialization and follow without reporting a changed range, and realigned clipped first cells. Ten focused Calc Vitest checks and six Chrome cases passed including cell-selection and grid-wheel at 100 and 150 percent. Local browser config removed. Vite build, scoped lint, typecheck and diff checks passed.
