---
id: "202612220659-V294PS"
title: "Audit Writer table edit visibility and structural undo on later pages"
result_summary: "Aligned Writer viewport after structural table changes."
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
  updated_at: "2026-12-22T06:59:55.875Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T07:05:47.912Z"
  updated_by: "CODER"
  note: "Verified 5a000fe87 with 46 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T07:05:48.409Z"
  updated_by: "EVALUATOR"
  note: "Writer structural edits reveal the active cell even when its text and caret are unchanged."
  evaluated_sha: "5a000fe873aff7f196dd42a8be0bc0934273d396"
  blueprint_digest: "46d7cb5d501547fb875ed7cbe09d95435528e9679232114759c8a5223089377e"
  evidence_refs:
    - ".agentplane/tasks/202612220659-V294PS/README.md"
    - ".agentplane/tasks/202612220659-V294PS/quality/20261222-070548409-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220659-V294PS/quality/20261222-070548409-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220659-V294PS/quality/20261222-070548409-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220659-V294PS/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-viewport.spec.ts"
    - "apps/office/src/sw/browser/presentation/writer-cursor-reveal.ts"
  findings:
    - "Four insertion baseline failures fixed. Delete, history, row drag and nearby viewport cases passed."
commit:
  hash: "5a000fe873aff7f196dd42a8be0bc0934273d396"
  message: "🐛 V294PS code: reveal the Writer caret after table structure changes"
comments:
  -
    author: "CODER"
    body: "Start: compare Writer table edits and cursor visibility with upstream."
  -
    author: "CODER"
    body: "Verified: 46 targeted tests, 12 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T06:59:56.234Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer table edits and cursor visibility with upstream."
  -
    type: "verify"
    at: "2026-12-22T07:05:47.912Z"
    author: "CODER"
    state: "ok"
    note: "Verified 5a000fe87 with 46 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace."
  -
    type: "status"
    at: "2026-12-22T07:07:23.353Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 46 targeted tests, 12 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T07:07:23.354Z"
doc_updated_by: "CODER"
description: "Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream."
sections:
  Summary: |-
    Audit Writer table edit visibility and structural undo on later pages

    Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream.
  Scope: |-
    - In scope: Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream.
    - Out of scope: unrelated refactors not required for "Audit Writer table edit visibility and structural undo on later pages".
  Plan: "Audit Writer table edit selection and viewport through structural changes, undo and redo. Correct verified discrepancies, preserving dialogs, file behavior and command surface."
  Verify Steps: "Trace upstream table editing and cursor reveal. Exercise later-page Writer table operations and history in Chrome, targeted Writer tests, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T07:05:47.912Z — VERIFY — ok

    By: CODER

    Note: Verified 5a000fe87 with 46 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:05:47.253Z, excerpt_hash=sha256:66579d9489ca28b5cd965801ca2c35a2962712471137af651d89e0afdb2713bc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220659-V294PS/blueprint/resolved-snapshot.json
    - old_digest: 46d7cb5d501547fb875ed7cbe09d95435528e9679232114759c8a5223089377e
    - current_digest: 46d7cb5d501547fb875ed7cbe09d95435528e9679232114759c8a5223089377e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220659-V294PS

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220659-V294PS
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
  Findings: "SwFEShell::InsertRow and InsertCol retain the cursor and EndAction requests SCROLLWIN. Four Chrome baselines showed a zero intersection ratio after a later-page insertion following manual scrolling. The active table cell count now distinguishes structural edits from resize without requiring caret movement. Verified all four insertions, row and column deletion, repeated manual scrolling before Undo and Redo, and final typing. Temporary Chrome configuration removed."
id_source: "generated"
---
## Summary

Audit Writer table edit visibility and structural undo on later pages

Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream.

## Scope

- In scope: Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream.
- Out of scope: unrelated refactors not required for "Audit Writer table edit visibility and structural undo on later pages".

## Plan

Audit Writer table edit selection and viewport through structural changes, undo and redo. Correct verified discrepancies, preserving dialogs, file behavior and command surface.

## Verify Steps

Trace upstream table editing and cursor reveal. Exercise later-page Writer table operations and history in Chrome, targeted Writer tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T07:05:47.912Z — VERIFY — ok

By: CODER

Note: Verified 5a000fe87 with 46 targeted Writer tests, 12 Chrome scenarios, Vite build, scoped lint, types and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T07:05:47.253Z, excerpt_hash=sha256:66579d9489ca28b5cd965801ca2c35a2962712471137af651d89e0afdb2713bc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220659-V294PS/blueprint/resolved-snapshot.json
- old_digest: 46d7cb5d501547fb875ed7cbe09d95435528e9679232114759c8a5223089377e
- current_digest: 46d7cb5d501547fb875ed7cbe09d95435528e9679232114759c8a5223089377e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220659-V294PS

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220659-V294PS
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

SwFEShell::InsertRow and InsertCol retain the cursor and EndAction requests SCROLLWIN. Four Chrome baselines showed a zero intersection ratio after a later-page insertion following manual scrolling. The active table cell count now distinguishes structural edits from resize without requiring caret movement. Verified all four insertions, row and column deletion, repeated manual scrolling before Undo and Redo, and final typing. Temporary Chrome configuration removed.
