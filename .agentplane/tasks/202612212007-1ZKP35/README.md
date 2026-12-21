---
id: "202612212007-1ZKP35"
title: "Audit Writer table row and column selection gestures"
result_summary: "Aligned Writer nested border gestures and outer row selection."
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
  updated_at: "2026-12-21T20:07:36.121Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T20:15:03.432Z"
  updated_by: "CODER"
  note: "Verified 50cf83053 with 126 focused Writer tests, 9 Chrome cases, typecheck, build, scoped lint and whitespace validation."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T20:15:03.921Z"
  updated_by: "EVALUATOR"
  note: "Writer edge selection stays with direct text and nested mouse resizing accepts both axes."
  evaluated_sha: "50cf8305397656734369d71907acde7c81ff1534"
  blueprint_digest: "1c1c5130d6ca0bf6d73b5850c8a7381bb4a64766492980f788a3606cc7e2081b"
  evidence_refs:
    - ".agentplane/tasks/202612212007-1ZKP35/README.md"
    - ".agentplane/tasks/202612212007-1ZKP35/quality/20261221-201503921-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212007-1ZKP35/quality/20261221-201503921-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212007-1ZKP35/quality/20261221-201503921-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212007-1ZKP35/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/core/frmedt/native-table-mouse.test.ts"
  findings:
    - "Chrome verified both dimensions and undo in a nested ODT. Unit tests cover direct text after a child table and no direct text."
commit:
  hash: "50cf8305397656734369d71907acde7c81ff1534"
  message: "🐛 1ZKP35 code: separate Writer outer selection from nested table border tracking"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table row and column selection gestures, modifiers and focus."
  -
    author: "CODER"
    body: "Verified: Verified 126 focused Writer tests and 9 Chrome cases including nested column and row dragging with undo."
events:
  -
    type: "status"
    at: "2026-12-21T20:07:36.482Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table row and column selection gestures, modifiers and focus."
  -
    type: "verify"
    at: "2026-12-21T20:15:03.432Z"
    author: "CODER"
    state: "ok"
    note: "Verified 50cf83053 with 126 focused Writer tests, 9 Chrome cases, typecheck, build, scoped lint and whitespace validation."
  -
    type: "status"
    at: "2026-12-21T20:16:12.405Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified 126 focused Writer tests and 9 Chrome cases including nested column and row dragging with undo."
doc_version: 3
doc_updated_at: "2026-12-21T20:16:12.405Z"
doc_updated_by: "CODER"
description: "Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks."
sections:
  Summary: |-
    Audit Writer table row and column selection gestures

    Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks.
  Scope: |-
    - In scope: Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks.
    - Out of scope: unrelated refactors not required for "Audit Writer table row and column selection gestures".
  Plan: "Check Writer table row and column selection gestures, modifiers and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer shell and edit window table selection handlers. Run targeted Writer table selection unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T20:15:03.432Z — VERIFY — ok

    By: CODER

    Note: Verified 50cf83053 with 126 focused Writer tests, 9 Chrome cases, typecheck, build, scoped lint and whitespace validation.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:15:02.789Z, excerpt_hash=sha256:d01574f1b8e99dfede3f31c9850caed801976a7292a5d4e0cfa8d41fb12aa37e

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212007-1ZKP35/blueprint/resolved-snapshot.json
    - old_digest: 1c1c5130d6ca0bf6d73b5850c8a7381bb4a64766492980f788a3606cc7e2081b
    - current_digest: 1c1c5130d6ca0bf6d73b5850c8a7381bb4a64766492980f788a3606cc7e2081b
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212007-1ZKP35

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212007-1ZKP35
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
  Findings: "Upstream fetab.cxx lcl_FindFrame permits nested table borders and limits enhanced selection to outer cells. frmtool.cxx GetCellContent skips nested content. Before correction the outer row test selected an inner box, and Chrome showed an auto cursor at the inner divider. The follow-up height test caught a second top-level-only filter in SetRowAttr. Geometry now uses enclosing cell width. npm run test:writer targeting native-table-mouse, native-table-pointer, native-table-selection, native-select-all, native-table-row-drag, native-row-height-owner and native-row-height-owner-history passed 126 tests. Vite build and focused Chrome runs across writer-table-travel, writer-native-table-mouse, writer-native-table-pointer and writer-native-table-row-drag passed 9 cases including undo after both nested resizes. Typecheck, scoped ESLint and diff checks passed. Removed temporary browser config."
id_source: "generated"
---
## Summary

Audit Writer table row and column selection gestures

Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks.

## Scope

- In scope: Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks.
- Out of scope: unrelated refactors not required for "Audit Writer table row and column selection gestures".

## Plan

Check Writer table row and column selection gestures, modifiers and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer shell and edit window table selection handlers. Run targeted Writer table selection unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T20:15:03.432Z — VERIFY — ok

By: CODER

Note: Verified 50cf83053 with 126 focused Writer tests, 9 Chrome cases, typecheck, build, scoped lint and whitespace validation.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:15:02.789Z, excerpt_hash=sha256:d01574f1b8e99dfede3f31c9850caed801976a7292a5d4e0cfa8d41fb12aa37e

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212007-1ZKP35/blueprint/resolved-snapshot.json
- old_digest: 1c1c5130d6ca0bf6d73b5850c8a7381bb4a64766492980f788a3606cc7e2081b
- current_digest: 1c1c5130d6ca0bf6d73b5850c8a7381bb4a64766492980f788a3606cc7e2081b
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212007-1ZKP35

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212007-1ZKP35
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

Upstream fetab.cxx lcl_FindFrame permits nested table borders and limits enhanced selection to outer cells. frmtool.cxx GetCellContent skips nested content. Before correction the outer row test selected an inner box, and Chrome showed an auto cursor at the inner divider. The follow-up height test caught a second top-level-only filter in SetRowAttr. Geometry now uses enclosing cell width. npm run test:writer targeting native-table-mouse, native-table-pointer, native-table-selection, native-select-all, native-table-row-drag, native-row-height-owner and native-row-height-owner-history passed 126 tests. Vite build and focused Chrome runs across writer-table-travel, writer-native-table-mouse, writer-native-table-pointer and writer-native-table-row-drag passed 9 cases including undo after both nested resizes. Typecheck, scoped ESLint and diff checks passed. Removed temporary browser config.
