---
id: "202612220531-FKF4BZ"
title: "Audit Writer nested table cell boundary travel"
result_summary: "Aligned Writer nested table boundary travel with GotoCurrTable."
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
  updated_at: "2026-12-22T05:31:17.260Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T05:35:27.115Z"
  updated_by: "CODER"
  note: "Verified 0c4e112e0 with 64 focused Writer tests, 7 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T05:35:27.680Z"
  updated_by: "EVALUATOR"
  note: "Writer table boundary travel now lands on the current table's own content."
  evaluated_sha: "0c4e112e08143ede7b208ca6bb4552fc0c073719"
  blueprint_digest: "7fed370757416eb618d7d74d83a3b0f7b579fab2a6e19029230891da7d9e8563"
  evidence_refs:
    - ".agentplane/tasks/202612220531-FKF4BZ/README.md"
    - ".agentplane/tasks/202612220531-FKF4BZ/quality/20261222-053527680-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220531-FKF4BZ/quality/20261222-053527680-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220531-FKF4BZ/quality/20261222-053527680-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220531-FKF4BZ/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-section-navigation.test.ts"
    - "apps/office/src/sw/source/core/crsr/swcrsr.ts"
  findings:
    - "Both baseline failures fixed and insertion confirmed at each text edge."
commit:
  hash: "0c4e112e08143ede7b208ca6bb4552fc0c073719"
  message: "🐛 FKF4BZ code: keep Writer table boundary travel in the current table"
comments:
  -
    author: "CODER"
    body: "Start: audit existing nested Writer table cursor commands against the native implementation."
  -
    author: "CODER"
    body: "Verified: 64 targeted tests, 7 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T05:31:17.637Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: audit existing nested Writer table cursor commands against the native implementation."
  -
    type: "verify"
    at: "2026-12-22T05:35:27.115Z"
    author: "CODER"
    state: "ok"
    note: "Verified 0c4e112e0 with 64 focused Writer tests, 7 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T05:36:43.969Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 64 targeted tests, 7 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T05:36:43.969Z"
doc_updated_by: "CODER"
description: "Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell."
sections:
  Summary: |-
    Audit Writer nested table cell boundary travel

    Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell.
  Scope: |-
    - In scope: Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell.
    - Out of scope: unrelated refactors not required for "Audit Writer nested table cell boundary travel".
  Plan: "Compare existing Writer nested cell travel with SwCursor and SwWrtShell, reproduce and fix mismatches, verify movement and selection at structural boundaries. Preserve existing commands, dialogs and file behavior."
  Verify Steps: "Trace native cursor movement, reproduce nested boundaries in targeted Writer tests, check browser selection where applicable, run scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T05:35:27.115Z — VERIFY — ok

    By: CODER

    Note: Verified 0c4e112e0 with 64 focused Writer tests, 7 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:35:26.426Z, excerpt_hash=sha256:1cc7dcd6d952995e14bfb4be962e53fd263587cc28ead25a1ec28e1fb9f3d9cc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220531-FKF4BZ/blueprint/resolved-snapshot.json
    - old_digest: 7fed370757416eb618d7d74d83a3b0f7b579fab2a6e19029230891da7d9e8563
    - current_digest: 7fed370757416eb618d7d74d83a3b0f7b579fab2a6e19029230891da7d9e8563
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220531-FKF4BZ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220531-FKF4BZ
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
  Findings: "trvltbl.cxx GotoCurrTable searches for a layout frame belonging to the current table. In both Chrome and model baselines Ctrl+Home and Ctrl+End reached Nested instead of Destination. Skip nested sections and row span continuations for the table step, retaining section and document movement. Verified plain and marked model endpoints, real ODT keyboard insertion offsets and a covered final box. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Audit Writer nested table cell boundary travel

Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell.

## Scope

- In scope: Check existing Writer keyboard travel across nested cells and document endpoints against SwCursor and SwWrtShell.
- Out of scope: unrelated refactors not required for "Audit Writer nested table cell boundary travel".

## Plan

Compare existing Writer nested cell travel with SwCursor and SwWrtShell, reproduce and fix mismatches, verify movement and selection at structural boundaries. Preserve existing commands, dialogs and file behavior.

## Verify Steps

Trace native cursor movement, reproduce nested boundaries in targeted Writer tests, check browser selection where applicable, run scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T05:35:27.115Z — VERIFY — ok

By: CODER

Note: Verified 0c4e112e0 with 64 focused Writer tests, 7 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T05:35:26.426Z, excerpt_hash=sha256:1cc7dcd6d952995e14bfb4be962e53fd263587cc28ead25a1ec28e1fb9f3d9cc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220531-FKF4BZ/blueprint/resolved-snapshot.json
- old_digest: 7fed370757416eb618d7d74d83a3b0f7b579fab2a6e19029230891da7d9e8563
- current_digest: 7fed370757416eb618d7d74d83a3b0f7b579fab2a6e19029230891da7d9e8563
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220531-FKF4BZ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220531-FKF4BZ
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

trvltbl.cxx GotoCurrTable searches for a layout frame belonging to the current table. In both Chrome and model baselines Ctrl+Home and Ctrl+End reached Nested instead of Destination. Skip nested sections and row span continuations for the table step, retaining section and document movement. Verified plain and marked model endpoints, real ODT keyboard insertion offsets and a covered final box. Removed temporary Chrome config.
