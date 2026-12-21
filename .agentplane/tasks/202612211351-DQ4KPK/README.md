---
id: "202612211351-DQ4KPK"
title: "Align Writer table edge resizing with upstream"
result_summary: "Aligned Writer table guide bounds and reversible ruler cancellation with native tracking."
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
  updated_at: "2026-12-21T13:51:46.363Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T13:57:22.442Z"
  updated_by: "CODER"
  note: "Verified 22fd2918d with 147 targeted unit and 7 Chrome checks including cancellation, reentry, resizing, selection, history and viewport clipping."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T13:57:22.960Z"
  updated_by: "EVALUATOR"
  note: "Table guides stay in the edit window and a drag can be canceled or resumed across the near ruler edge."
  evaluated_sha: "22fd2918de41bf0baae7c0861dcb5c298e6e547b"
  blueprint_digest: "599afe70b98f03cf7193a0dfd4244f84c53ed16555bc8fb43ddfb86e95f513e0"
  evidence_refs:
    - ".agentplane/tasks/202612211351-DQ4KPK/README.md"
    - ".agentplane/tasks/202612211351-DQ4KPK/quality/20261221-135722960-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211351-DQ4KPK/quality/20261221-135722960-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211351-DQ4KPK/quality/20261221-135722960-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211351-DQ4KPK/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-table-column-drag.spec.ts"
    - "apps/office/src/sw/source/uibase/docvw/native-ruler-ownership.test.ts"
  findings:
    - "The model remains unchanged on outside release, including Ctrl+Shift row gestures."
commit:
  hash: "22fd2918de41bf0baae7c0861dcb5c298e6e547b"
  message: "🐛 DQ4KPK code: clip Writer table guides and cancel beyond the ruler edge"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table border tracking."
  -
    author: "CODER"
    body: "Verified: Writer table ruler clipping, cancellation and reentry passed targeted checks."
events:
  -
    type: "status"
    at: "2026-12-21T13:51:46.751Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table border tracking."
  -
    type: "verify"
    at: "2026-12-21T13:57:22.442Z"
    author: "CODER"
    state: "ok"
    note: "Verified 22fd2918d with 147 targeted unit and 7 Chrome checks including cancellation, reentry, resizing, selection, history and viewport clipping."
  -
    type: "status"
    at: "2026-12-21T13:58:38.231Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table ruler clipping, cancellation and reentry passed targeted checks."
doc_version: 3
doc_updated_at: "2026-12-21T13:58:38.232Z"
doc_updated_by: "CODER"
description: "Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior."
sections:
  Summary: |-
    Align Writer table edge resizing with upstream

    Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior.
  Scope: |-
    - In scope: Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior.
    - Out of scope: unrelated refactors not required for "Align Writer table edge resizing with upstream".
  Plan: "Check Writer table border gestures, cancellation and modifier handling against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table resize handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T13:57:22.442Z — VERIFY — ok

    By: CODER

    Note: Verified 22fd2918d with 147 targeted unit and 7 Chrome checks including cancellation, reentry, resizing, selection, history and viewport clipping.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:57:21.786Z, excerpt_hash=sha256:267402bb31b101c706a460625aace42f8c7487245b8016eb38279d237da9fa41

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211351-DQ4KPK/blueprint/resolved-snapshot.json
    - old_digest: 599afe70b98f03cf7193a0dfd4244f84c53ed16555bc8fb43ddfb86e95f513e0
    - current_digest: 599afe70b98f03cf7193a0dfd4244f84c53ed16555bc8fb43ddfb86e95f513e0
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211351-DQ4KPK

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211351-DQ4KPK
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
  Findings: "SvxRuler::DrawLine_Impl clips inverted guides to the edit window. Ruler::ImplDrag and Tracking restore the start beyond the near cross-axis edge and resume on reentry. Initial Chrome checks failed at both widths on both axes with guides extending to the window origin. Fixed clipping and cancellation, retaining the modifier throughout reentry. Verified test:shared native-table-ruler (30), test:writer table row and column drag, linear drag, ruler ownership, modifier and item boundaries (117), Chrome writer-native-table-column-drag writer-native-table-row-drag writer-native-table-mouse (7). Build, typecheck, scoped ESLint and diff checks passed. Removed temporary Chrome configuration. Follow-up audit needed for SvxRuler::MakePositionSticky tick snapping."
id_source: "generated"
---
## Summary

Align Writer table edge resizing with upstream

Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior.

## Scope

- In scope: Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior.
- Out of scope: unrelated refactors not required for "Align Writer table edge resizing with upstream".

## Plan

Check Writer table border gestures, cancellation and modifier handling against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table resize handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T13:57:22.442Z — VERIFY — ok

By: CODER

Note: Verified 22fd2918d with 147 targeted unit and 7 Chrome checks including cancellation, reentry, resizing, selection, history and viewport clipping.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:57:21.786Z, excerpt_hash=sha256:267402bb31b101c706a460625aace42f8c7487245b8016eb38279d237da9fa41

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211351-DQ4KPK/blueprint/resolved-snapshot.json
- old_digest: 599afe70b98f03cf7193a0dfd4244f84c53ed16555bc8fb43ddfb86e95f513e0
- current_digest: 599afe70b98f03cf7193a0dfd4244f84c53ed16555bc8fb43ddfb86e95f513e0
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211351-DQ4KPK

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211351-DQ4KPK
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

SvxRuler::DrawLine_Impl clips inverted guides to the edit window. Ruler::ImplDrag and Tracking restore the start beyond the near cross-axis edge and resume on reentry. Initial Chrome checks failed at both widths on both axes with guides extending to the window origin. Fixed clipping and cancellation, retaining the modifier throughout reentry. Verified test:shared native-table-ruler (30), test:writer table row and column drag, linear drag, ruler ownership, modifier and item boundaries (117), Chrome writer-native-table-column-drag writer-native-table-row-drag writer-native-table-mouse (7). Build, typecheck, scoped ESLint and diff checks passed. Removed temporary Chrome configuration. Follow-up audit needed for SvxRuler::MakePositionSticky tick snapping.
