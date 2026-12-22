---
id: "202612220622-FG709K"
title: "Match Calc soft-wrapped in-cell keyboard navigation"
result_summary: "Aligned Calc navigation on soft-wrapped edit lines."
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
  updated_at: "2026-12-22T06:22:39.655Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T06:27:57.214Z"
  updated_by: "CODER"
  note: "Verified b58a98d44 with 36 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T06:27:57.708Z"
  updated_by: "EVALUATOR"
  note: "Calc edit travel follows soft wraps."
  evaluated_sha: "b58a98d4481dae23f2abe838da940c3469b32509"
  blueprint_digest: "b0c56113e38c0f1cd4bf35171af98641a69d3ee335841a5815d5e2363ec84006"
  evidence_refs:
    - ".agentplane/tasks/202612220622-FG709K/README.md"
    - ".agentplane/tasks/202612220622-FG709K/quality/20261222-062757708-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220622-FG709K/quality/20261222-062757708-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220622-FG709K/quality/20261222-062757708-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220622-FG709K/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/calc/cell-selection.spec.ts"
    - "apps/office/src/sc/browser/presentation/cell-input-selection.ts"
  findings:
    - "Ten wrapped line checks and nine adjacent Chrome cases pass."
commit:
  hash: "b58a98d4481dae23f2abe838da940c3469b32509"
  message: "🐛 FG709K code: navigate wrapped Calc edit lines by visual position"
comments:
  -
    author: "CODER"
    body: "Start: compare Calc soft-wrap caret movement with upstream."
  -
    author: "CODER"
    body: "Verified: 36 targeted tests, 19 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T06:22:40.015Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc soft-wrap caret movement with upstream."
  -
    type: "verify"
    at: "2026-12-22T06:27:57.214Z"
    author: "CODER"
    state: "ok"
    note: "Verified b58a98d44 with 36 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T06:29:08.200Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 36 targeted tests, 19 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T06:29:08.201Z"
doc_updated_by: "CODER"
description: "Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface."
sections:
  Summary: |-
    Match Calc soft-wrapped in-cell keyboard navigation

    Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface.
  Scope: |-
    - In scope: Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface.
    - Out of scope: unrelated refactors not required for "Match Calc soft-wrapped in-cell keyboard navigation".
  Plan: "Reproduce arrow and Home/End mismatches on soft wraps, match EditEngine line movement and selection, preserve hard breaks, file and dialog behavior."
  Verify Steps: "Trace EditEngine visual line movement. Run focused Chrome wrapped line checks, adjacent targeted Calc input tests, lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T06:27:57.214Z — VERIFY — ok

    By: CODER

    Note: Verified b58a98d44 with 36 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:27:56.597Z, excerpt_hash=sha256:99f7e0e21614790df692aa671776864a2a8822f986c7cda0cdebdea8832f00b5

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220622-FG709K/blueprint/resolved-snapshot.json
    - old_digest: b0c56113e38c0f1cd4bf35171af98641a69d3ee335841a5815d5e2363ec84006
    - current_digest: b0c56113e38c0f1cd4bf35171af98641a69d3ee335841a5815d5e2363ec84006
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220622-FG709K

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220622-FG709K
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
  Findings: "EditEngine CursorUp/Down follows line positions and CursorEndOfLine excludes a space at an automatic wrap. Six initial Chrome cases failed when only explicit line breaks were considered. Browser line boundaries and the moving endpoint now preserve wrapped travel, Shift selection and Ctrl document edges. Temporary preview port contention resolved when the prior run exited."
id_source: "generated"
---
## Summary

Match Calc soft-wrapped in-cell keyboard navigation

Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface.

## Scope

- In scope: Audit Home, End and vertical arrow behavior on wrapped visual lines within the existing table edit surface.
- Out of scope: unrelated refactors not required for "Match Calc soft-wrapped in-cell keyboard navigation".

## Plan

Reproduce arrow and Home/End mismatches on soft wraps, match EditEngine line movement and selection, preserve hard breaks, file and dialog behavior.

## Verify Steps

Trace EditEngine visual line movement. Run focused Chrome wrapped line checks, adjacent targeted Calc input tests, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T06:27:57.214Z — VERIFY — ok

By: CODER

Note: Verified b58a98d44 with 36 targeted Calc tests, 19 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T06:27:56.597Z, excerpt_hash=sha256:99f7e0e21614790df692aa671776864a2a8822f986c7cda0cdebdea8832f00b5

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220622-FG709K/blueprint/resolved-snapshot.json
- old_digest: b0c56113e38c0f1cd4bf35171af98641a69d3ee335841a5815d5e2363ec84006
- current_digest: b0c56113e38c0f1cd4bf35171af98641a69d3ee335841a5815d5e2363ec84006
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220622-FG709K

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220622-FG709K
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

EditEngine CursorUp/Down follows line positions and CursorEndOfLine excludes a space at an automatic wrap. Six initial Chrome cases failed when only explicit line breaks were considered. Browser line boundaries and the moving endpoint now preserve wrapped travel, Shift selection and Ctrl document edges. Temporary preview port contention resolved when the prior run exited.
