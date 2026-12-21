---
id: "202612212137-ET5EGG"
title: "Align Writer mixed-direction arrow navigation"
result_summary: "Aligned Writer selection release with logical cursor travel."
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
  updated_at: "2026-12-21T21:37:15.232Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T21:41:26.412Z"
  updated_by: "CODER"
  note: "Verified 29579abdd with seven focused Chrome cases, four geometry tests, lint, build and typecheck."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T21:41:26.905Z"
  updated_by: "EVALUATOR"
  note: "Logical text movement after selection release verified for mixed Hebrew and Latin in both paragraph directions."
  evaluated_sha: "29579abdddbfa26d995da3e60181043f63ebe580"
  blueprint_digest: "b8cfaffc974d6367c364302a26d2b3ea17ccaa7fe7de0e63f96505e0b31c5604"
  evidence_refs:
    - ".agentplane/tasks/202612212137-ET5EGG/README.md"
    - ".agentplane/tasks/202612212137-ET5EGG/quality/20261221-214126905-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212137-ET5EGG/quality/20261221-214126905-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212137-ET5EGG/quality/20261221-214126905-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212137-ET5EGG/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/e2e/writer-document-selection.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.test.ts"
  findings:
    - "Ordered DOM range collapse did not follow the moving Writer endpoint."
commit:
  hash: "29579abdddbfa26d995da3e60181043f63ebe580"
  message: "🐛 ET5EGG code: step from the active Writer text endpoint when clearing a range"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer character movement and selection across bidi runs and cell boundaries."
  -
    author: "CODER"
    body: "Verified: Seven focused Chrome and four geometry tests passed for mixed text, released ranges and paragraph edges."
events:
  -
    type: "status"
    at: "2026-12-21T21:37:15.591Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer character movement and selection across bidi runs and cell boundaries."
  -
    type: "verify"
    at: "2026-12-21T21:41:26.412Z"
    author: "CODER"
    state: "ok"
    note: "Verified 29579abdd with seven focused Chrome cases, four geometry tests, lint, build and typecheck."
  -
    type: "status"
    at: "2026-12-21T21:42:36.606Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Seven focused Chrome and four geometry tests passed for mixed text, released ranges and paragraph edges."
doc_version: 3
doc_updated_at: "2026-12-21T21:42:36.606Z"
doc_updated_by: "CODER"
description: "Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases."
sections:
  Summary: |-
    Align Writer mixed-direction arrow navigation

    Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases.
  Scope: |-
    - In scope: Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases.
    - Out of scope: unrelated refactors not required for "Align Writer mixed-direction arrow navigation".
  Plan: "Check Writer character movement and selection across bidi runs and cell boundaries against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursor::LeftRight, CTL defaults and the Writer browser adapter. Run targeted Writer geometry and mixed-direction browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T21:41:26.412Z — VERIFY — ok

    By: CODER

    Note: Verified 29579abdd with seven focused Chrome cases, four geometry tests, lint, build and typecheck.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:41:25.773Z, excerpt_hash=sha256:67addb95e64ef0ea77aa443b685b343d9bd667de5c58eb7b25dc7315b508d962

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212137-ET5EGG/blueprint/resolved-snapshot.json
    - old_digest: b8cfaffc974d6367c364302a26d2b3ea17ccaa7fe7de0e63f96505e0b31c5604
    - current_digest: b8cfaffc974d6367c364302a26d2b3ea17ccaa7fe7de0e63f96505e0b31c5604
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212137-ET5EGG

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212137-ET5EGG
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
  Findings: "LibreOffice Common.xcs CTLCursorMovement defaults to logical. SwCursor::DoSetBidiLevelLeftRight uses visual order only for explicit visual CTL movement. SwWrtShell::MoveCursor in move.cxx clears the mark before stepping. Chrome initially collapsed both mixed LTR and RTL ranges at offset 2 instead of moving from 4 to 3. Commit 29579abdd keeps the active endpoint across selection release, including page fragments, paragraph transitions and blocked moves. Focused writer-table-travel and writer-document-selection Chrome cases passed for both selection directions, actual insertion, table edges and RTL body start. Temporary local Chrome config removed. Four writer-geometry cases, scoped lint, typecheck, Vite build and whitespace checks passed."
id_source: "generated"
---
## Summary

Align Writer mixed-direction arrow navigation

Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases.

## Scope

- In scope: Check existing Writer arrow movement and selections through mixed-direction content and table edges against native cursor handling. Fix confirmed differences and verify with focused cases.
- Out of scope: unrelated refactors not required for "Align Writer mixed-direction arrow navigation".

## Plan

Check Writer character movement and selection across bidi runs and cell boundaries against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursor::LeftRight, CTL defaults and the Writer browser adapter. Run targeted Writer geometry and mixed-direction browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T21:41:26.412Z — VERIFY — ok

By: CODER

Note: Verified 29579abdd with seven focused Chrome cases, four geometry tests, lint, build and typecheck.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T21:41:25.773Z, excerpt_hash=sha256:67addb95e64ef0ea77aa443b685b343d9bd667de5c58eb7b25dc7315b508d962

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212137-ET5EGG/blueprint/resolved-snapshot.json
- old_digest: b8cfaffc974d6367c364302a26d2b3ea17ccaa7fe7de0e63f96505e0b31c5604
- current_digest: b8cfaffc974d6367c364302a26d2b3ea17ccaa7fe7de0e63f96505e0b31c5604
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212137-ET5EGG

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212137-ET5EGG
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

LibreOffice Common.xcs CTLCursorMovement defaults to logical. SwCursor::DoSetBidiLevelLeftRight uses visual order only for explicit visual CTL movement. SwWrtShell::MoveCursor in move.cxx clears the mark before stepping. Chrome initially collapsed both mixed LTR and RTL ranges at offset 2 instead of moving from 4 to 3. Commit 29579abdd keeps the active endpoint across selection release, including page fragments, paragraph transitions and blocked moves. Focused writer-table-travel and writer-document-selection Chrome cases passed for both selection directions, actual insertion, table edges and RTL body start. Temporary local Chrome config removed. Four writer-geometry cases, scoped lint, typecheck, Vite build and whitespace checks passed.
