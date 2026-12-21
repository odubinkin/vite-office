---
id: "202612211344-F3PRJP"
title: "Align Writer row and column insertion gestures with upstream"
result_summary: "Aligned Writer history replay with native selection release before table mutation."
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
  updated_at: "2026-12-21T13:44:42.374Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T13:50:07.861Z"
  updated_by: "CODER"
  note: "Verified 6658f43eb with 73 scoped Writer tests and 12 Chrome tests, Vite build, typecheck, changed-file lint and whitespace checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T13:50:08.379Z"
  updated_by: "EVALUATOR"
  note: "Writer drops table cursor rings before replay and preserves selection on unavailable history."
  evaluated_sha: "6658f43eb5df7a87c7e90d80d8457f5ab39d3612"
  blueprint_digest: "f02e205453ba8dc5b07fc8070f9e9c0aab1b53d7e4d8588c7bbf18ba2c746860"
  evidence_refs:
    - ".agentplane/tasks/202612211344-F3PRJP/README.md"
    - ".agentplane/tasks/202612211344-F3PRJP/quality/20261221-135008379-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211344-F3PRJP/quality/20261221-135008379-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211344-F3PRJP/quality/20261221-135008379-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211344-F3PRJP/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-insertion-history.spec.ts"
    - "apps/office/src/sw/source/core/undo/native-table-insertion-history.test.ts"
  findings:
    - "The synchronous cell protection query no longer reads detached cells and both insertion axes restore their original selection in Chrome."
commit:
  hash: "6658f43eb5df7a87c7e90d80d8457f5ab39d3612"
  message: "🐛 F3PRJP code: release Writer cell selections before replaying table history"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table insertion cursor and selection."
  -
    author: "CODER"
    body: "Verified: Writer table selection lifetime during undo and redo passed targeted unit and browser checks."
events:
  -
    type: "status"
    at: "2026-12-21T13:44:42.788Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table insertion cursor and selection."
  -
    type: "verify"
    at: "2026-12-21T13:50:07.861Z"
    author: "CODER"
    state: "ok"
    note: "Verified 6658f43eb with 73 scoped Writer tests and 12 Chrome tests, Vite build, typecheck, changed-file lint and whitespace checks."
  -
    type: "status"
    at: "2026-12-21T13:51:22.187Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table selection lifetime during undo and redo passed targeted unit and browser checks."
doc_version: 3
doc_updated_at: "2026-12-21T13:51:22.188Z"
doc_updated_by: "CODER"
description: "Review already wired Writer table insertion, selection and history against native Writer, excluding dialogs and file operations."
sections:
  Summary: |-
    Align Writer row and column insertion gestures with upstream

    Review already wired Writer table insertion, selection and history against native Writer, excluding dialogs and file operations.
  Scope: |-
    - In scope: Review already wired Writer table insertion, selection and history against native Writer, excluding dialogs and file operations.
    - Out of scope: unrelated refactors not required for "Align Writer row and column insertion gestures with upstream".
  Plan: "Check Writer row and column insertion, selection and history against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer insertion handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T13:50:07.861Z — VERIFY — ok

    By: CODER

    Note: Verified 6658f43eb with 73 scoped Writer tests and 12 Chrome tests, Vite build, typecheck, changed-file lint and whitespace checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:50:07.099Z, excerpt_hash=sha256:49927d9fdc60f583b56815e5708b77f2ed31c2a181ed9a7a55da2a23854c6333

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211344-F3PRJP/blueprint/resolved-snapshot.json
    - old_digest: f02e205453ba8dc5b07fc8070f9e9c0aab1b53d7e4d8588c7bbf18ba2c746860
    - current_digest: f02e205453ba8dc5b07fc8070f9e9c0aab1b53d7e4d8588c7bbf18ba2c746860
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211344-F3PRJP

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211344-F3PRJP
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
  Findings: "Native sw/source/core/edit/edundo.cxx Undo and Redo clear the cursor ring before replay. The browser restored the final selection but the new synchronous probe reproduced an assertion in HasReadonlyTableSelection while undo detached the selected new column. Release table selection only when history is available and not inside a list action. Targeted Writer Vitest runs covered insertion history, table cursor rings, row and column commands, deletion and plain paste (73 passed). Chrome covered writer-table-insertion-history, writer-native-column-commands, writer-native-row-commands, writer-native-table-delete and writer-native-table-cursor-rings (12 passed). Build, typecheck, scoped ESLint and diff checks passed. Temporary Chrome config removed."
id_source: "generated"
---
## Summary

Align Writer row and column insertion gestures with upstream

Review already wired Writer table insertion, selection and history against native Writer, excluding dialogs and file operations.

## Scope

- In scope: Review already wired Writer table insertion, selection and history against native Writer, excluding dialogs and file operations.
- Out of scope: unrelated refactors not required for "Align Writer row and column insertion gestures with upstream".

## Plan

Check Writer row and column insertion, selection and history against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer insertion handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T13:50:07.861Z — VERIFY — ok

By: CODER

Note: Verified 6658f43eb with 73 scoped Writer tests and 12 Chrome tests, Vite build, typecheck, changed-file lint and whitespace checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:50:07.099Z, excerpt_hash=sha256:49927d9fdc60f583b56815e5708b77f2ed31c2a181ed9a7a55da2a23854c6333

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211344-F3PRJP/blueprint/resolved-snapshot.json
- old_digest: f02e205453ba8dc5b07fc8070f9e9c0aab1b53d7e4d8588c7bbf18ba2c746860
- current_digest: f02e205453ba8dc5b07fc8070f9e9c0aab1b53d7e4d8588c7bbf18ba2c746860
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211344-F3PRJP

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211344-F3PRJP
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

Native sw/source/core/edit/edundo.cxx Undo and Redo clear the cursor ring before replay. The browser restored the final selection but the new synchronous probe reproduced an assertion in HasReadonlyTableSelection while undo detached the selected new column. Release table selection only when history is available and not inside a list action. Targeted Writer Vitest runs covered insertion history, table cursor rings, row and column commands, deletion and plain paste (73 passed). Chrome covered writer-table-insertion-history, writer-native-column-commands, writer-native-row-commands, writer-native-table-delete and writer-native-table-cursor-rings (12 passed). Build, typecheck, scoped ESLint and diff checks passed. Temporary Chrome config removed.
