---
id: "202612211336-JY89H8"
title: "Align Writer table editing cursor and selection with upstream"
result_summary: "Aligned Writer row and column deletion cursor lifetime and diagonal selection bounds with native Writer."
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
  updated_at: "2026-12-21T13:36:58.550Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T13:42:58.648Z"
  updated_by: "CODER"
  note: "Verified b0ecadadf with 45 targeted Writer tests and 8 browser checks including selection recovery, history replay and caret placement. Build, lint, typecheck and diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T13:42:59.165Z"
  updated_by: "EVALUATOR"
  note: "Writer parks the live caret outside deleted boxes during deletion and redo."
  evaluated_sha: "b0ecadadfdd58e75fc7f66d44f3595487d6d503f"
  blueprint_digest: "862ff90927b0428b14bc8332b2298e0c8fdbd2187a346f799c7904cbe62a1565"
  evidence_refs:
    - ".agentplane/tasks/202612211336-JY89H8/README.md"
    - ".agentplane/tasks/202612211336-JY89H8/quality/20261221-134259165-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211336-JY89H8/quality/20261221-134259165-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211336-JY89H8/quality/20261221-134259165-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211336-JY89H8/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-native-table-delete.spec.ts"
    - "apps/office/src/sw/browser/presentation/native-delete-table-area.test.tsx"
  findings:
    - "Both drag directions and real browser row and column deletions preserve the expected surviving cell and undo selection."
commit:
  hash: "b0ecadadfdd58e75fc7f66d44f3595487d6d503f"
  message: "🐛 JY89H8 code: park Writer cursors before deleting selected rows and columns"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer table editing cursor and selection."
  -
    author: "CODER"
    body: "Verified: Writer table cursor parking, selection and history passed targeted unit and browser checks."
events:
  -
    type: "status"
    at: "2026-12-21T13:36:58.935Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table editing cursor and selection."
  -
    type: "verify"
    at: "2026-12-21T13:42:58.648Z"
    author: "CODER"
    state: "ok"
    note: "Verified b0ecadadf with 45 targeted Writer tests and 8 browser checks including selection recovery, history replay and caret placement. Build, lint, typecheck and diff checks passed."
  -
    type: "status"
    at: "2026-12-21T13:44:16.980Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table cursor parking, selection and history passed targeted unit and browser checks."
doc_version: 3
doc_updated_at: "2026-12-21T13:44:16.983Z"
doc_updated_by: "CODER"
description: "Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows."
sections:
  Summary: |-
    Align Writer table editing cursor and selection with upstream

    Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows.
  Scope: |-
    - In scope: Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Align Writer table editing cursor and selection with upstream".
  Plan: "Check Writer table editing, selection and history against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table editing handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T13:42:58.648Z — VERIFY — ok

    By: CODER

    Note: Verified b0ecadadf with 45 targeted Writer tests and 8 browser checks including selection recovery, history replay and caret placement. Build, lint, typecheck and diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:42:57.976Z, excerpt_hash=sha256:615b4a232a159ddd362df140dd22e6e3ed9140bb5dbcc2e933a726c495d16b47

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211336-JY89H8/blueprint/resolved-snapshot.json
    - old_digest: 862ff90927b0428b14bc8332b2298e0c8fdbd2187a346f799c7904cbe62a1565
    - current_digest: 862ff90927b0428b14bc8332b2298e0c8fdbd2187a346f799c7904cbe62a1565
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211336-JY89H8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211336-JY89H8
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
  Findings: "Native sw/source/core/frmedt/fetab.cxx ParkCursorInTab scans the full cursor ring and DeleteCol and DeleteRow park before detaching cells. Both diagonal directions C1 to B2 previously missed A1. Chrome also caught HasReadonlyTableSelection querying a detached box during deletion. The live shell now releases the selection before structural notifications on deletion and redo. Verified 45 tests via test:writer native-delete-table-area.test.tsx native-table-delete.test native-record-table-deletion.test.tsx native-review-all-redlines.test.tsx and 8 Playwright Chrome tests via writer-native-table-delete writer-native-table-cursor-rings writer-native-table-selection-commands. Vite build, typecheck, changed-file ESLint and diff checks passed. Removed temporary Chrome config."
id_source: "generated"
---
## Summary

Align Writer table editing cursor and selection with upstream

Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows.

## Scope

- In scope: Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Align Writer table editing cursor and selection with upstream".

## Plan

Check Writer table editing, selection and history against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table editing handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T13:42:58.648Z — VERIFY — ok

By: CODER

Note: Verified b0ecadadf with 45 targeted Writer tests and 8 browser checks including selection recovery, history replay and caret placement. Build, lint, typecheck and diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T13:42:57.976Z, excerpt_hash=sha256:615b4a232a159ddd362df140dd22e6e3ed9140bb5dbcc2e933a726c495d16b47

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211336-JY89H8/blueprint/resolved-snapshot.json
- old_digest: 862ff90927b0428b14bc8332b2298e0c8fdbd2187a346f799c7904cbe62a1565
- current_digest: 862ff90927b0428b14bc8332b2298e0c8fdbd2187a346f799c7904cbe62a1565
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211336-JY89H8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211336-JY89H8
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

Native sw/source/core/frmedt/fetab.cxx ParkCursorInTab scans the full cursor ring and DeleteCol and DeleteRow park before detaching cells. Both diagonal directions C1 to B2 previously missed A1. Chrome also caught HasReadonlyTableSelection querying a detached box during deletion. The live shell now releases the selection before structural notifications on deletion and redo. Verified 45 tests via test:writer native-delete-table-area.test.tsx native-table-delete.test native-record-table-deletion.test.tsx native-review-all-redlines.test.tsx and 8 Playwright Chrome tests via writer-native-table-delete writer-native-table-cursor-rings writer-native-table-selection-commands. Vite build, typecheck, changed-file ESLint and diff checks passed. Removed temporary Chrome config.
