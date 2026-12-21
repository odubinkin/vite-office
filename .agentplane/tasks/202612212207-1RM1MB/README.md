---
id: "202612212207-1RM1MB"
title: "Review Writer table selection transitions"
result_summary: "Aligned Writer edge selection, cut and insertion of table rows and columns, including undo and redo."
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
  updated_at: "2026-12-21T22:07:54.110Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T22:17:29.472Z"
  updated_by: "CODER"
  note: "Verified a361a3b1a with 15 Writer unit checks and 11 Chrome scenarios covering mouse, menus, clipboard shortcuts and history. Build, typecheck, scoped lint and whitespace validation passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T22:17:29.961Z"
  updated_by: "EVALUATOR"
  note: "Writer preserves the axis of edge-selected rows and columns through structural cut and paste."
  evaluated_sha: "a361a3b1a2ec54f670277840c2a451487238bdd7"
  blueprint_digest: "a49ee628dfe1e184baa6f0274e0ed13c9cfa63480aab8f090b98359709865543"
  evidence_refs:
    - ".agentplane/tasks/202612212207-1RM1MB/README.md"
    - ".agentplane/tasks/202612212207-1RM1MB/quality/20261221-221729961-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212207-1RM1MB/quality/20261221-221729961-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212207-1RM1MB/quality/20261221-221729961-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212207-1RM1MB/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-table-paste.spec.ts"
    - "apps/office/src/sw/source/core/frmedt/native-table-mouse.test.ts"
  findings:
    - "Tests distinguish matching menu and edge selections and check history, wide targets and ordinary copy reset."
commit:
  hash: "a361a3b1a2ec54f670277840c2a451487238bdd7"
  message: "🐛 1RM1MB code: preserve Writer table edge selection for structural cut and paste"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table selection transitions for keyboard and mouse gestures."
  -
    author: "CODER"
    body: "Verified: Fifteen focused Writer checks and eleven Chrome scenarios passed, with build, typecheck, scoped lint and whitespace validation."
events:
  -
    type: "status"
    at: "2026-12-21T22:07:54.468Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table selection transitions for keyboard and mouse gestures."
  -
    type: "verify"
    at: "2026-12-21T22:17:29.472Z"
    author: "CODER"
    state: "ok"
    note: "Verified a361a3b1a with 15 Writer unit checks and 11 Chrome scenarios covering mouse, menus, clipboard shortcuts and history. Build, typecheck, scoped lint and whitespace validation passed."
  -
    type: "status"
    at: "2026-12-21T22:18:38.386Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Fifteen focused Writer checks and eleven Chrome scenarios passed, with build, typecheck, scoped lint and whitespace validation."
doc_version: 3
doc_updated_at: "2026-12-21T22:18:38.387Z"
doc_updated_by: "CODER"
description: "Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state."
sections:
  Summary: |-
    Review Writer table selection transitions

    Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state.
  Scope: |-
    - In scope: Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state.
    - Out of scope: unrelated refactors not required for "Review Writer table selection transitions".
  Plan: "Check Writer table selection transitions for keyboard and mouse gestures against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursorShell, SwWrtShell and table selection handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T22:17:29.472Z — VERIFY — ok

    By: CODER

    Note: Verified a361a3b1a with 15 Writer unit checks and 11 Chrome scenarios covering mouse, menus, clipboard shortcuts and history. Build, typecheck, scoped lint and whitespace validation passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:17:28.830Z, excerpt_hash=sha256:4a247fe9a156dec0069744d723407136ce9c7cd3f0d62901677f3debf629cb2d

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212207-1RM1MB/blueprint/resolved-snapshot.json
    - old_digest: a49ee628dfe1e184baa6f0274e0ed13c9cfa63480aab8f090b98359709865543
    - current_digest: a49ee628dfe1e184baa6f0274e0ed13c9cfa63480aab8f090b98359709865543
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212207-1RM1MB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212207-1RM1MB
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
  Findings: "SwCursorShell::SelTableRowOrCol in trvltbl.cxx distinguishes enhanced edge selection. SwWrtShell::GetSelectionType and SwTransferable::DeleteSelection, PrepareForCopy and Paste in swdtflvr.cxx carry the axis through cut and insert before the destination. Both new 3x3 tests originally showed blank cells left in place. Retain the axis on cursor and history, validate delayed writes, use Writer structural deletion for complete or edge selections and single insertion for clipboard rows and columns. Ordinary partial menu selection retains cell clearing. Ran npm run test:writer -- native-table-mouse.test swdtflvr.test native-table-selection-ownership.test -t 'cuts and reinserts|selects actual source|extends and reverses|keeps selected content|cuts only|table edge cut|whole table cut|inherits actual cursor|selects complete multi-paragraph' --maxWorkers=1 (15 passed), Vite build and Playwright writer-native-table-paste.spec writer-native-table-selection-commands.spec writer-native-table-mouse.spec --workers=1 (11 passed, temporary Chrome config removed). Ctrl+V required clipboard permission in the isolated test context. Scoped ESLint, Prettier, office typecheck and diff validation passed."
id_source: "generated"
---
## Summary

Review Writer table selection transitions

Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state.

## Scope

- In scope: Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state.
- Out of scope: unrelated refactors not required for "Review Writer table selection transitions".

## Plan

Check Writer table selection transitions for keyboard and mouse gestures against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursorShell, SwWrtShell and table selection handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T22:17:29.472Z — VERIFY — ok

By: CODER

Note: Verified a361a3b1a with 15 Writer unit checks and 11 Chrome scenarios covering mouse, menus, clipboard shortcuts and history. Build, typecheck, scoped lint and whitespace validation passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T22:17:28.830Z, excerpt_hash=sha256:4a247fe9a156dec0069744d723407136ce9c7cd3f0d62901677f3debf629cb2d

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212207-1RM1MB/blueprint/resolved-snapshot.json
- old_digest: a49ee628dfe1e184baa6f0274e0ed13c9cfa63480aab8f090b98359709865543
- current_digest: a49ee628dfe1e184baa6f0274e0ed13c9cfa63480aab8f090b98359709865543
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212207-1RM1MB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212207-1RM1MB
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

SwCursorShell::SelTableRowOrCol in trvltbl.cxx distinguishes enhanced edge selection. SwWrtShell::GetSelectionType and SwTransferable::DeleteSelection, PrepareForCopy and Paste in swdtflvr.cxx carry the axis through cut and insert before the destination. Both new 3x3 tests originally showed blank cells left in place. Retain the axis on cursor and history, validate delayed writes, use Writer structural deletion for complete or edge selections and single insertion for clipboard rows and columns. Ordinary partial menu selection retains cell clearing. Ran npm run test:writer -- native-table-mouse.test swdtflvr.test native-table-selection-ownership.test -t 'cuts and reinserts|selects actual source|extends and reverses|keeps selected content|cuts only|table edge cut|whole table cut|inherits actual cursor|selects complete multi-paragraph' --maxWorkers=1 (15 passed), Vite build and Playwright writer-native-table-paste.spec writer-native-table-selection-commands.spec writer-native-table-mouse.spec --workers=1 (11 passed, temporary Chrome config removed). Ctrl+V required clipboard permission in the isolated test context. Scoped ESLint, Prettier, office typecheck and diff validation passed.
