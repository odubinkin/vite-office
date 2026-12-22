---
id: "202612220205-TSAVT2"
title: "Audit Writer keyboard travel after table selections"
result_summary: "Preserved Writer table cursor on Shift Home and End after reversing to the anchor cell."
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
  updated_at: "2026-12-22T02:05:12.197Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T02:09:57.166Z"
  updated_by: "CODER"
  note: "Verified 019a3d556 with 53 targeted Writer tests and 9 Chrome cases, build, types, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T02:09:57.803Z"
  updated_by: "EVALUATOR"
  note: "Margin movement preserves a selected cell even when its DOM projection has collapsed."
  evaluated_sha: "019a3d556dadb9fe0b664a8abe405d014e4845de"
  blueprint_digest: "d5f322d32bf6c01293674fed00b72446793d829a07025c002e8744ccb59c4f5c"
  evidence_refs:
    - ".agentplane/tasks/202612220205-TSAVT2/README.md"
    - ".agentplane/tasks/202612220205-TSAVT2/quality/20261222-020957803-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220205-TSAVT2/quality/20261222-020957803-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220205-TSAVT2/quality/20261222-020957803-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220205-TSAVT2/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/browser-writer-edit-window.ts"
  findings:
    - "The test continues through four selected boxes, plain End and typing with the destination still in view."
commit:
  hash: "019a3d556dadb9fe0b664a8abe405d014e4845de"
  message: "🐛 TSAVT2 code: retain Writer box selections on Shift Home and End after arrow reversal"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer keyboard travel, collapse and reveal after table cell selections."
  -
    author: "CODER"
    body: "Verified: Verified 53 targeted Writer tests, nine Chrome cases, build, typecheck, lint and whitespace."
events:
  -
    type: "status"
    at: "2026-12-22T02:05:12.555Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer keyboard travel, collapse and reveal after table cell selections."
  -
    type: "verify"
    at: "2026-12-22T02:09:57.166Z"
    author: "CODER"
    state: "ok"
    note: "Verified 019a3d556 with 53 targeted Writer tests and 9 Chrome cases, build, types, lint and whitespace."
  -
    type: "status"
    at: "2026-12-22T02:10:54.769Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 53 targeted Writer tests, nine Chrome cases, build, typecheck, lint and whitespace."
doc_version: 3
doc_updated_at: "2026-12-22T02:10:54.770Z"
doc_updated_by: "CODER"
description: "Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior."
sections:
  Summary: |-
    Audit Writer keyboard travel after table selections

    Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior.
  Scope: |-
    - In scope: Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer keyboard travel after table selections".
  Plan: "Check Writer keyboard travel, collapse and reveal after table cell selections against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwWrtShell and SwCursorShell selection travel. Run targeted Writer navigation unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T02:09:57.166Z — VERIFY — ok

    By: CODER

    Note: Verified 019a3d556 with 53 targeted Writer tests and 9 Chrome cases, build, types, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:09:56.483Z, excerpt_hash=sha256:df54ad3329e80c0d1c2bd901a368abb552f86525bbcb41c04cb5d459b8b4a8d4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220205-TSAVT2/blueprint/resolved-snapshot.json
    - old_digest: d5f322d32bf6c01293674fed00b72446793d829a07025c002e8744ccb59c4f5c
    - current_digest: d5f322d32bf6c01293674fed00b72446793d829a07025c002e8744ccb59c4f5c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220205-TSAVT2

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220205-TSAVT2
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
  Findings: "SwWrtShell::MoveCursor and LeftMargin/RightMargin in move.cxx preserve the cursor with Shift. SwCursorShell::LRMargin in crsrsh.cxx operates on getShellCursor(true) and SwTableCursor::LeftRight in swcrsr.cxx travels by boxes. After reversing to the anchor, Chrome projected a collapsed DOM selection. Shift+End then lost the last selected box (expected 1, received 0). Synchronizing the projection before margin movement retains the table mark. Rechecked on a 64-row table including extension into the next row, ordinary End and typing in the visible destination. Ran npm run test:writer -- native-line-margin.test native-table-selection.test writer-geometry.test --maxWorkers=1 (53 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Temporary Chrome configuration removed after writer-table-travel.spec native-line-margin.spec -g 'Shift End and Home|Shift travel|Shift arrows extend|native visual-line|table cursor' (9 passed)."
id_source: "generated"
---
## Summary

Audit Writer keyboard travel after table selections

Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior.

## Scope

- In scope: Check connected Writer navigation after selecting table cells, including selection collapse, focus and reveal. Preserve file and dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Writer keyboard travel after table selections".

## Plan

Check Writer keyboard travel, collapse and reveal after table cell selections against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwWrtShell and SwCursorShell selection travel. Run targeted Writer navigation unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T02:09:57.166Z — VERIFY — ok

By: CODER

Note: Verified 019a3d556 with 53 targeted Writer tests and 9 Chrome cases, build, types, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T02:09:56.483Z, excerpt_hash=sha256:df54ad3329e80c0d1c2bd901a368abb552f86525bbcb41c04cb5d459b8b4a8d4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220205-TSAVT2/blueprint/resolved-snapshot.json
- old_digest: d5f322d32bf6c01293674fed00b72446793d829a07025c002e8744ccb59c4f5c
- current_digest: d5f322d32bf6c01293674fed00b72446793d829a07025c002e8744ccb59c4f5c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220205-TSAVT2

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220205-TSAVT2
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

SwWrtShell::MoveCursor and LeftMargin/RightMargin in move.cxx preserve the cursor with Shift. SwCursorShell::LRMargin in crsrsh.cxx operates on getShellCursor(true) and SwTableCursor::LeftRight in swcrsr.cxx travels by boxes. After reversing to the anchor, Chrome projected a collapsed DOM selection. Shift+End then lost the last selected box (expected 1, received 0). Synchronizing the projection before margin movement retains the table mark. Rechecked on a 64-row table including extension into the next row, ordinary End and typing in the visible destination. Ran npm run test:writer -- native-line-margin.test native-table-selection.test writer-geometry.test --maxWorkers=1 (53 passed), vite build, npm run typecheck, scoped ESLint and git diff --cached --check. Temporary Chrome configuration removed after writer-table-travel.spec native-line-margin.spec -g 'Shift End and Home|Shift travel|Shift arrows extend|native visual-line|table cursor' (9 passed).
