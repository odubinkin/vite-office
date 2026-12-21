---
id: "202612212316-W2XMYV"
title: "Audit Writer vertical table travel across uneven cells"
result_summary: "Aligned Writer vertical cell targeting through nested and uneven table rows."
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
  updated_at: "2026-12-21T23:16:28.338Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T23:21:08.779Z"
  updated_by: "CODER"
  note: "Verified a29145536 with 39 Writer unit checks, ten Chrome cases including both reproduced regressions, scoped lint, typecheck, build and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T23:21:09.289Z"
  updated_by: "EVALUATOR"
  note: "Writer cell targeting matches native vertical motion in tested ODT layouts."
  evaluated_sha: "a29145536a4354be2b1acb3eb49b48441ae30864"
  blueprint_digest: "1e7a850c5d7958dae72b8f2d928a1049dfa813a84d8684163da54bca35921bdc"
  evidence_refs:
    - ".agentplane/tasks/202612212316-W2XMYV/README.md"
    - ".agentplane/tasks/202612212316-W2XMYV/quality/20261221-232109289-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212316-W2XMYV/quality/20261221-232109289-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212316-W2XMYV/quality/20261221-232109289-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212316-W2XMYV/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/editor/writer-geometry.ts"
  findings:
    - "Actual caret determines the destination column separately from the retained line coordinate."
commit:
  hash: "a29145536a4354be2b1acb3eb49b48441ae30864"
  message: "🐛 W2XMYV code: choose Writer table cells at the actual caret during vertical travel"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer vertical table travel through uneven and merged rows."
  -
    author: "CODER"
    body: "Verified: Both ODT regression cases passed with eight related browser scenarios, 39 unit checks, typecheck and scoped lint."
events:
  -
    type: "status"
    at: "2026-12-21T23:16:28.697Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer vertical table travel through uneven and merged rows."
  -
    type: "verify"
    at: "2026-12-21T23:21:08.779Z"
    author: "CODER"
    state: "ok"
    note: "Verified a29145536 with 39 Writer unit checks, ten Chrome cases including both reproduced regressions, scoped lint, typecheck, build and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T23:22:03.819Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Both ODT regression cases passed with eight related browser scenarios, 39 unit checks, typecheck and scoped lint."
doc_version: 3
doc_updated_at: "2026-12-21T23:22:03.820Z"
doc_updated_by: "CODER"
description: "Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks."
sections:
  Summary: |-
    Audit Writer vertical table travel across uneven cells

    Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks.
  Scope: |-
    - In scope: Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks.
    - Out of scope: unrelated refactors not required for "Audit Writer vertical table travel across uneven cells".
  Plan: "Check Writer vertical table travel through uneven and merged rows against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursor UpDown and physical cell navigation. Run targeted Writer navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T23:21:08.779Z — VERIFY — ok

    By: CODER

    Note: Verified a29145536 with 39 Writer unit checks, ten Chrome cases including both reproduced regressions, scoped lint, typecheck, build and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:21:08.110Z, excerpt_hash=sha256:a115c4caf7f36abf2e0de380c9dae972e747760c9356b447f20d92c03bd83b79

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212316-W2XMYV/blueprint/resolved-snapshot.json
    - old_digest: 1e7a850c5d7958dae72b8f2d928a1049dfa813a84d8684163da54bca35921bdc
    - current_digest: 1e7a850c5d7958dae72b8f2d928a1049dfa813a84d8684163da54bca35921bdc
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212316-W2XMYV

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212316-W2XMYV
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
  Findings: "Writer sw/source/core/layout/trvlfrm.cxx lcl_UpDown uses GetCharRect for cell lookup, constraining hits only at outer table bounds. sw/source/core/crsr/swcrsr.cxx SwCursor::UpDown then projects nUpDownX onto the target line. Before the fix Chrome entered Nested1 instead of Left2 and Second instead of First. Both ODT reproductions now pass in both directions. Ran npm run test:writer -- writer-geometry.test writer-line-measurement.test writer-table-geometry.test native-line-margin.test --maxWorkers=1 (39 passed), Vite build, Playwright writer-table-travel.spec writer-table-navigation.spec -g 'vertical travel|table arrows|covered row' (10 passed with temporary local Chrome configuration removed), scoped ESLint and Prettier, npm run typecheck and git diff --cached --check."
id_source: "generated"
---
## Summary

Audit Writer vertical table travel across uneven cells

Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks.

## Scope

- In scope: Trace connected Writer up and down key paths for unequal height cells, wrapping and merged rows. Correct confirmed discrepancies against native behavior and run targeted checks.
- Out of scope: unrelated refactors not required for "Audit Writer vertical table travel across uneven cells".

## Plan

Check Writer vertical table travel through uneven and merged rows against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursor UpDown and physical cell navigation. Run targeted Writer navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T23:21:08.779Z — VERIFY — ok

By: CODER

Note: Verified a29145536 with 39 Writer unit checks, ten Chrome cases including both reproduced regressions, scoped lint, typecheck, build and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T23:21:08.110Z, excerpt_hash=sha256:a115c4caf7f36abf2e0de380c9dae972e747760c9356b447f20d92c03bd83b79

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212316-W2XMYV/blueprint/resolved-snapshot.json
- old_digest: 1e7a850c5d7958dae72b8f2d928a1049dfa813a84d8684163da54bca35921bdc
- current_digest: 1e7a850c5d7958dae72b8f2d928a1049dfa813a84d8684163da54bca35921bdc
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212316-W2XMYV

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212316-W2XMYV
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

Writer sw/source/core/layout/trvlfrm.cxx lcl_UpDown uses GetCharRect for cell lookup, constraining hits only at outer table bounds. sw/source/core/crsr/swcrsr.cxx SwCursor::UpDown then projects nUpDownX onto the target line. Before the fix Chrome entered Nested1 instead of Left2 and Second instead of First. Both ODT reproductions now pass in both directions. Ran npm run test:writer -- writer-geometry.test writer-line-measurement.test writer-table-geometry.test native-line-margin.test --maxWorkers=1 (39 passed), Vite build, Playwright writer-table-travel.spec writer-table-navigation.spec -g 'vertical travel|table arrows|covered row' (10 passed with temporary local Chrome configuration removed), scoped ESLint and Prettier, npm run typecheck and git diff --cached --check.
