---
id: "202612220855-T1E9QC"
title: "Keep Writer editing and history on the active repeated table heading"
result_summary: "Aligned Writer history recovery in repeated table headings."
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
  updated_at: "2026-12-22T08:55:45.867Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-22T09:05:58.835Z"
  updated_by: "CODER"
  note: "Verified b437e8461 with 128 targeted Writer tests, 20 Chrome scenarios, Vite build, typecheck, scoped Prettier, ESLint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-22T09:05:59.333Z"
  updated_by: "EVALUATOR"
  note: "Writer history retains the nearest repeated table heading when editing and navigating between cells."
  evaluated_sha: "b437e8461b9c9c6d652246c4f8fb71701225470c"
  blueprint_digest: "9f567cf7b82ec88f902b5b40601a68eaf45c50e539b3ecab8eb3c7a672a9f16c"
  evidence_refs:
    - ".agentplane/tasks/202612220855-T1E9QC/README.md"
    - ".agentplane/tasks/202612220855-T1E9QC/quality/20261222-090559333-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612220855-T1E9QC/quality/20261222-090559333-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612220855-T1E9QC/quality/20261222-090559333-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612220855-T1E9QC/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/uibase/docvw/native-headline-selection.test.ts"
  findings:
    - "Verified keyboard and toolbar history, including a nearer copy across a page break and selection survival through repeated measurement."
commit:
  hash: "b437e8461b9c9c6d652246c4f8fb71701225470c"
  message: "🐛 T1E9QC code: restore Writer undo and redo to the nearest repeated heading"
comments:
  -
    author: "CODER"
    body: "Start: compare Writer editing and undo on follow table frames with upstream."
  -
    author: "CODER"
    body: "Verified: 128 targeted tests, 20 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
events:
  -
    type: "status"
    at: "2026-12-22T08:55:46.225Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer editing and undo on follow table frames with upstream."
  -
    type: "verify"
    at: "2026-12-22T09:05:58.835Z"
    author: "CODER"
    state: "ok"
    note: "Verified b437e8461 with 128 targeted Writer tests, 20 Chrome scenarios, Vite build, typecheck, scoped Prettier, ESLint and whitespace."
  -
    type: "status"
    at: "2026-12-22T09:07:11.211Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 128 targeted tests, 20 Chrome scenarios, build, typecheck, scoped lint and whitespace passed."
doc_version: 3
doc_updated_at: "2026-12-22T09:07:11.212Z"
doc_updated_by: "CODER"
description: "Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes."
sections:
  Summary: |-
    Keep Writer editing and history on the active repeated table heading

    Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes.
  Scope: |-
    - In scope: Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes.
    - Out of scope: unrelated refactors not required for "Keep Writer editing and history on the active repeated table heading".
  Plan: "Compare caret and scroll recovery during editing and history in a repeated table heading with upstream. Reproduce mismatches, correct connected Writer paths and exercise focused tests. Preserve dialog and file behavior."
  Verify Steps: "Trace native Writer edit and undo frame routing. Run targeted Writer history, heading and Chrome checks, scoped lint, types and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-22T09:05:58.835Z — VERIFY — ok

    By: CODER

    Note: Verified b437e8461 with 128 targeted Writer tests, 20 Chrome scenarios, Vite build, typecheck, scoped Prettier, ESLint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:05:58.165Z, excerpt_hash=sha256:33a6febb78e2017fa6cb40558b7b1d6f9e12f2c750a8fcbb7730405ae004bc61

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220855-T1E9QC/blueprint/resolved-snapshot.json
    - old_digest: 9f567cf7b82ec88f902b5b40601a68eaf45c50e539b3ecab8eb3c7a672a9f16c
    - current_digest: 9f567cf7b82ec88f902b5b40601a68eaf45c50e539b3ecab8eb3c7a672a9f16c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612220855-T1E9QC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612220855-T1E9QC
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
  Findings: "SwEditShell::Undo and Redo restore the model cursor. SwCursorShell::UpdateCursor and GetFrameOfModify resolve the nearest occurrence using physical coordinates. Direct edits worked, but moving to an adjacent cell before undo caused all three Chrome cases to lose their follow frame. Selection replay now resolves by caret distance and synchronizes the physical occurrence before a second measurement pass. An additional cross-page regression distinguished nearest-frame resolution from page equality. Covered typing, paragraph split, formatting, toolbar and keyboard history. Added missing ResetNumDown mock to the existing beforeinput history test. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Keep Writer editing and history on the active repeated table heading

Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes.

## Scope

- In scope: Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes.
- Out of scope: unrelated refactors not required for "Keep Writer editing and history on the active repeated table heading".

## Plan

Compare caret and scroll recovery during editing and history in a repeated table heading with upstream. Reproduce mismatches, correct connected Writer paths and exercise focused tests. Preserve dialog and file behavior.

## Verify Steps

Trace native Writer edit and undo frame routing. Run targeted Writer history, heading and Chrome checks, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-22T09:05:58.835Z — VERIFY — ok

By: CODER

Note: Verified b437e8461 with 128 targeted Writer tests, 20 Chrome scenarios, Vite build, typecheck, scoped Prettier, ESLint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-22T09:05:58.165Z, excerpt_hash=sha256:33a6febb78e2017fa6cb40558b7b1d6f9e12f2c750a8fcbb7730405ae004bc61

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612220855-T1E9QC/blueprint/resolved-snapshot.json
- old_digest: 9f567cf7b82ec88f902b5b40601a68eaf45c50e539b3ecab8eb3c7a672a9f16c
- current_digest: 9f567cf7b82ec88f902b5b40601a68eaf45c50e539b3ecab8eb3c7a672a9f16c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612220855-T1E9QC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612220855-T1E9QC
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

SwEditShell::Undo and Redo restore the model cursor. SwCursorShell::UpdateCursor and GetFrameOfModify resolve the nearest occurrence using physical coordinates. Direct edits worked, but moving to an adjacent cell before undo caused all three Chrome cases to lose their follow frame. Selection replay now resolves by caret distance and synchronizes the physical occurrence before a second measurement pass. An additional cross-page regression distinguished nearest-frame resolution from page equality. Covered typing, paragraph split, formatting, toolbar and keyboard history. Added missing ResetNumDown mock to the existing beforeinput history test. Temporary Chrome config removed.
