---
id: "202612290938-0AYZ97"
title: "Audit Writer table commands on full selections across spans"
result_summary: "Keep Writer insertions outside whole selections ending in covered cells"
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
  updated_at: "2026-12-29T09:38:47.166Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T09:42:40.098Z"
  updated_by: "CODER"
  note: "Passed 66 targeted Writer tests across 10 files, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T09:42:40.885Z"
  updated_by: "EVALUATOR"
  note: "Keep Writer insertions outside whole selections ending in covered cells"
  evaluated_sha: "b71c79d894d7f9d2a36eae51dc3b884caa37949e"
  blueprint_digest: "660f67246148eaf60a5cfb9bec8837c58ac717feaa59ecf74f721119531063ad"
  evidence_refs:
    - ".agentplane/tasks/202612290938-0AYZ97/README.md"
    - ".agentplane/tasks/202612290938-0AYZ97/quality/20261229-094240885-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612290938-0AYZ97/quality/20261229-094240885-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612290938-0AYZ97/quality/20261229-094240885-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612290938-0AYZ97/blueprint/resolved-snapshot.json"
    - "b71c79d894d7f9d2a36eae51dc3b884caa37949e"
  findings:
    - "Passed 66 targeted Writer tests across 10 files, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "b71c79d894d7f9d2a36eae51dc3b884caa37949e"
  message: "🐛 0AYZ97 code: Keep Writer insertions outside whole selections ending in covered cells"
comments:
  -
    author: "CODER"
    body: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
  -
    author: "CODER"
    body: "Verified: Passed 66 targeted Writer tests across 10 files, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T09:38:47.617Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
  -
    type: "verify"
    at: "2026-12-29T09:42:40.098Z"
    author: "CODER"
    state: "ok"
    note: "Passed 66 targeted Writer tests across 10 files, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T09:46:17.366Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 66 targeted Writer tests across 10 files, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T09:46:17.369Z"
doc_updated_by: "CODER"
description: "Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies."
sections:
  Summary: |-
    Audit Writer table commands on full selections across spans

    Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies.
  Scope: |-
    - In scope: Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer table commands on full selections across spans".
  Plan: "Trace selected table boxes through Writer commands, reproduce covered endpoint discrepancies, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T09:42:40.098Z — VERIFY — ok

    By: CODER

    Note: Passed 66 targeted Writer tests across 10 files, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:42:39.219Z, excerpt_hash=sha256:1049f41f8d7d5c6c1b1da0e82ccfde08df164df9eb5f8573d538db3b36cadcf7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290938-0AYZ97/blueprint/resolved-snapshot.json
    - old_digest: 660f67246148eaf60a5cfb9bec8837c58ac717feaa59ecf74f721119531063ad
    - current_digest: 660f67246148eaf60a5cfb9bec8837c58ac717feaa59ecf74f721119531063ad
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612290938-0AYZ97

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612290938-0AYZ97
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
  Findings: |-
    Command: cd apps/office && npm run test:writer -- native-merge-cells.test native-insert-row-column-dialog.test native-independent-table-selection.test native-table-selection-ownership.test native-table-flow-controls.test --maxWorkers=1 --testTimeout=120000
    Command: cd apps/office && npm run test:writer -- native-table-column-commands.test native-table-row-commands.test native-table-selection-commands.test native-record-table-deletion.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx
    Result: pass
    Evidence: SwCursorShell::SelTable uses table boundaries. SwFEShell::InsertCol passes expanded boxes to SwTable::NewInsertCol and lcl_InsertPosition takes the trailing selected box per row. Before the fix Insert Columns After moved the merged right column from index 1 to 3. The regression verifies the original paragraphs and span stay in column two, undo restores four selected boxes and redo preserves placement.
    Scope: Writer full table axis expansion. Partial row and column commands retain existing range logic.
id_source: "generated"
---
## Summary

Audit Writer table commands on full selections across spans

Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies.

## Scope

- In scope: Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer table commands on full selections across spans".

## Plan

Trace selected table boxes through Writer commands, reproduce covered endpoint discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T09:42:40.098Z — VERIFY — ok

By: CODER

Note: Passed 66 targeted Writer tests across 10 files, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T09:42:39.219Z, excerpt_hash=sha256:1049f41f8d7d5c6c1b1da0e82ccfde08df164df9eb5f8573d538db3b36cadcf7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612290938-0AYZ97/blueprint/resolved-snapshot.json
- old_digest: 660f67246148eaf60a5cfb9bec8837c58ac717feaa59ecf74f721119531063ad
- current_digest: 660f67246148eaf60a5cfb9bec8837c58ac717feaa59ecf74f721119531063ad
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612290938-0AYZ97

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612290938-0AYZ97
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

Command: cd apps/office && npm run test:writer -- native-merge-cells.test native-insert-row-column-dialog.test native-independent-table-selection.test native-table-selection-ownership.test native-table-flow-controls.test --maxWorkers=1 --testTimeout=120000
Command: cd apps/office && npm run test:writer -- native-table-column-commands.test native-table-row-commands.test native-table-selection-commands.test native-record-table-deletion.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/core/frmedt/fetab.ts apps/office/src/sw/browser/presentation/native-merge-cells.test.tsx
Result: pass
Evidence: SwCursorShell::SelTable uses table boundaries. SwFEShell::InsertCol passes expanded boxes to SwTable::NewInsertCol and lcl_InsertPosition takes the trailing selected box per row. Before the fix Insert Columns After moved the merged right column from index 1 to 3. The regression verifies the original paragraphs and span stay in column two, undo restores four selected boxes and redo preserves placement.
Scope: Writer full table axis expansion. Partial row and column commands retain existing range logic.
