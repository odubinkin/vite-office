---
id: "202611281841-0M0WYW"
title: "Connect Calc comment insertion and inline caption editing"
result_summary: "Connected Calc comment insertion and editing in the grid, with native note slots and document undo."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T18:41:11.913Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-28T18:50:11.726Z"
  updated_by: "CODER"
  note: "25 focused tests in six modules passed with one worker. Office types, scoped lint, format and JSDoc, Calc registry and scoped provenance, module boundaries, file size and routing passed. Implementation 076da4d1c9ae."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-28T18:50:22.876Z"
  updated_by: "EVALUATOR"
  note: "The approved Calc caption editing scope is covered by the pinned source trace and focused checks."
  evaluated_sha: "076da4d1c9ae683c1ec2b6827ae31dc9112c841d"
  blueprint_digest: "3c77145ad13846530336e13df4fe82dcbed904484c9227d6eb8a2018a5fe3a0e"
  evidence_refs:
    - ".agentplane/tasks/202611281841-0M0WYW/README.md"
    - ".agentplane/tasks/202611281841-0M0WYW/quality/20261128-185022876-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611281841-0M0WYW/quality/20261128-185022876-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611281841-0M0WYW/quality/20261128-185022876-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611281841-0M0WYW/blueprint/resolved-snapshot.json"
    - "25 focused Vitest cases in six modules"
    - "apps/office/src/sc/source/ui/view/comment-edit.test.ts"
    - "apps/office/src/sc/browser/presentation/calc-options.test.tsx"
    - "docs/program/calc-upstream-suspected-issues.md"
  findings:
    - "Cursor admission, typed argument targeting, caption completion, empty text, Undo/Redo, preserved rich spans and ODS round trip are exercised."
    - "The changed Office and Calc registry files pass the recorded static checks. CALC-898 documents native typed replacement behavior."
commit:
  hash: "076da4d1c9ae683c1ec2b6827ae31dc9112c841d"
  message: "🧩 0M0WYW code: connect Calc inline comment editing"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: inline insert and edit commands, typed note arguments, protection, note history, rich spans and ODS round trip. 25 focused tests and the declared static checks passed."
events:
  -
    type: "status"
    at: "2026-11-28T18:41:12.532Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-11-28T18:50:11.726Z"
    author: "CODER"
    state: "ok"
    note: "25 focused tests in six modules passed with one worker. Office types, scoped lint, format and JSDoc, Calc registry and scoped provenance, module boundaries, file size and routing passed. Implementation 076da4d1c9ae."
  -
    type: "status"
    at: "2026-11-28T18:51:23.918Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: inline insert and edit commands, typed note arguments, protection, note history, rich spans and ODS round trip. 25 focused tests and the declared static checks passed."
doc_version: 3
doc_updated_at: "2026-11-28T18:51:23.919Z"
doc_updated_by: "CODER"
description: "Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them."
sections:
  Summary: |-
    Connect Calc comment insertion and inline caption editing

    Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them.
  Scope: |-
    - In scope: Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them.
    - Out of scope: unrelated refactors not required for "Connect Calc comment insertion and inline caption editing".
  Plan: "Port typed note replacement and native caption edit completion, bind Insert/Edit Comment to an in-grid editing session, and verify menu, rich values, Undo/Redo, protection, and ODS using focused modules."
  Verify Steps: |-
    Trace pinned cell shell, FuText and ReplaceNoteTextOperation.
    Run only affected Calc note and editing tests with one worker. Cover menus, in-grid editor exit, empty notes, typed arguments, protected cells, Undo/Redo, rich-caption retention and ODS reopen.
    Verify Office types and scoped lint, format, JSDoc, provenance, inventory and routing checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-28T18:50:11.726Z — VERIFY — ok

    By: CODER

    Note: 25 focused tests in six modules passed with one worker. Office types, scoped lint, format and JSDoc, Calc registry and scoped provenance, module boundaries, file size and routing passed. Implementation 076da4d1c9ae.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:41:12.532Z, excerpt_hash=sha256:d028fc08f36600ff7af93c1561b77aad535ff8c17f1a6dceef1f5d6b650b04cc

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611281841-0M0WYW/blueprint/resolved-snapshot.json
    - old_digest: 3c77145ad13846530336e13df4fe82dcbed904484c9227d6eb8a2018a5fe3a0e
    - current_digest: 3c77145ad13846530336e13df4fe82dcbed904484c9227d6eb8a2018a5fe3a0e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611281841-0M0WYW

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611281841-0M0WYW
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
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc comment insertion and inline caption editing

Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them.

## Scope

- In scope: Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them.
- Out of scope: unrelated refactors not required for "Connect Calc comment insertion and inline caption editing".

## Plan

Port typed note replacement and native caption edit completion, bind Insert/Edit Comment to an in-grid editing session, and verify menu, rich values, Undo/Redo, protection, and ODS using focused modules.

## Verify Steps

Trace pinned cell shell, FuText and ReplaceNoteTextOperation.
Run only affected Calc note and editing tests with one worker. Cover menus, in-grid editor exit, empty notes, typed arguments, protected cells, Undo/Redo, rich-caption retention and ODS reopen.
Verify Office types and scoped lint, format, JSDoc, provenance, inventory and routing checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-28T18:50:11.726Z — VERIFY — ok

By: CODER

Note: 25 focused tests in six modules passed with one worker. Office types, scoped lint, format and JSDoc, Calc registry and scoped provenance, module boundaries, file size and routing passed. Implementation 076da4d1c9ae.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-28T18:41:12.532Z, excerpt_hash=sha256:d028fc08f36600ff7af93c1561b77aad535ff8c17f1a6dceef1f5d6b650b04cc

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611281841-0M0WYW/blueprint/resolved-snapshot.json
- old_digest: 3c77145ad13846530336e13df4fe82dcbed904484c9227d6eb8a2018a5fe3a0e
- current_digest: 3c77145ad13846530336e13df4fe82dcbed904484c9227d6eb8a2018a5fe3a0e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611281841-0M0WYW

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611281841-0M0WYW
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
