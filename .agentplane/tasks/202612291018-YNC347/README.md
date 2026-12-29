---
id: "202612291018-YNC347"
title: "Keep trailing Writer tables intact on HTML clipboard transfer"
result_summary: "Retain trailing Writer tables in HTML after Select All"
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
  updated_at: "2026-12-29T10:19:24.584Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-29T10:23:53.164Z"
  updated_by: "CODER"
  note: "Passed 80 targeted Writer tests across 7 files, scoped ESLint, Prettier and git diff --check."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-29T10:23:55.134Z"
  updated_by: "EVALUATOR"
  note: "Retain trailing Writer tables in HTML after Select All"
  evaluated_sha: "dfe7fa35e781858dc480f4bdb5ea1eae71bcf630"
  blueprint_digest: "2277bd09bbdca0f03e913f6bfa30148ce55d0a0cca9f03b9d1066c4bc2a3429e"
  evidence_refs:
    - ".agentplane/tasks/202612291018-YNC347/README.md"
    - ".agentplane/tasks/202612291018-YNC347/quality/20261229-102355134-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612291018-YNC347/quality/20261229-102355134-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612291018-YNC347/quality/20261229-102355134-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612291018-YNC347/blueprint/resolved-snapshot.json"
    - "dfe7fa35e781858dc480f4bdb5ea1eae71bcf630"
  findings:
    - "Passed 80 targeted Writer tests across 7 files, scoped ESLint, Prettier and git diff --check."
commit:
  hash: "dfe7fa35e781858dc480f4bdb5ea1eae71bcf630"
  message: "🐛 YNC347 code: Retain trailing Writer tables in HTML after Select All"
comments:
  -
    author: "CODER"
    body: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
  -
    author: "CODER"
    body: "Verified: Passed 80 targeted Writer tests across 7 files, scoped ESLint, Prettier and git diff --check."
events:
  -
    type: "status"
    at: "2026-12-29T10:19:26.238Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
  -
    type: "verify"
    at: "2026-12-29T10:23:53.164Z"
    author: "CODER"
    state: "ok"
    note: "Passed 80 targeted Writer tests across 7 files, scoped ESLint, Prettier and git diff --check."
  -
    type: "status"
    at: "2026-12-29T10:29:45.278Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Passed 80 targeted Writer tests across 7 files, scoped ESLint, Prettier and git diff --check."
doc_version: 3
doc_updated_at: "2026-12-29T10:29:45.280Z"
doc_updated_by: "CODER"
description: "Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope."
sections:
  Summary: |-
    Keep trailing Writer tables intact on HTML clipboard transfer

    Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope.
  Scope: |-
    - In scope: Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope.
    - Out of scope: unrelated refactors not required for "Keep trailing Writer tables intact on HTML clipboard transfer".
  Plan: "Trace selected table boxes through Writer copy and paste, reproduce HTML clipboard discrepancies at document edges, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-29T10:23:53.164Z — VERIFY — ok

    By: CODER

    Note: Passed 80 targeted Writer tests across 7 files, scoped ESLint, Prettier and git diff --check.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T10:23:50.742Z, excerpt_hash=sha256:1049f41f8d7d5c6c1b1da0e82ccfde08df164df9eb5f8573d538db3b36cadcf7

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291018-YNC347/blueprint/resolved-snapshot.json
    - old_digest: 2277bd09bbdca0f03e913f6bfa30148ce55d0a0cca9f03b9d1066c4bc2a3429e
    - current_digest: 2277bd09bbdca0f03e913f6bfa30148ce55d0a0cca9f03b9d1066c4bc2a3429e
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612291018-YNC347

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612291018-YNC347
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
    Command: cd apps/office && npm run test:writer -- native-select-all.test WriterExtendedSelection.test wrtsh-transfer.test native-table-paste.test native-ascii-range.test --maxWorkers=1 --testTimeout=120000
    Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/dochdl/swdtflvr.ts apps/office/src/sw/source/uibase/wrtsh/native-select-all.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/dochdl/swdtflvr.ts apps/office/src/sw/source/uibase/wrtsh/native-select-all.test.ts
    Result: pass
    Evidence: Pinned crsrsh.cxx ExtendedSelectedAll identifies the first child of the selected owner and trailing tables. edglss.cxx adjusts a private copy range without moving the shell cursor. Before correction the final table disappeared from HTML in two edge cases. Copy now preserves four tables in order through paste into an independent Writer document, undo and redo. Partial selections retain clipped text and only complete selected tables.
    Scope: Extended Writer HTML clipboard boundaries. Plain text and file handling unchanged.
id_source: "generated"
---
## Summary

Keep trailing Writer tables intact on HTML clipboard transfer

Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope.

## Scope

- In scope: Compare Writer HTML clipboard boundaries with pinned Select All behavior. Correct loss of structure at document edges and verify copy and paste without changing UI scope.
- Out of scope: unrelated refactors not required for "Keep trailing Writer tables intact on HTML clipboard transfer".

## Plan

Trace selected table boxes through Writer copy and paste, reproduce HTML clipboard discrepancies at document edges, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-29T10:23:53.164Z — VERIFY — ok

By: CODER

Note: Passed 80 targeted Writer tests across 7 files, scoped ESLint, Prettier and git diff --check.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-29T10:23:50.742Z, excerpt_hash=sha256:1049f41f8d7d5c6c1b1da0e82ccfde08df164df9eb5f8573d538db3b36cadcf7

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612291018-YNC347/blueprint/resolved-snapshot.json
- old_digest: 2277bd09bbdca0f03e913f6bfa30148ce55d0a0cca9f03b9d1066c4bc2a3429e
- current_digest: 2277bd09bbdca0f03e913f6bfa30148ce55d0a0cca9f03b9d1066c4bc2a3429e
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612291018-YNC347

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612291018-YNC347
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

Command: cd apps/office && npm run test:writer -- native-select-all.test WriterExtendedSelection.test wrtsh-transfer.test native-table-paste.test native-ascii-range.test --maxWorkers=1 --testTimeout=120000
Command: git diff --check && node_modules/.bin/eslint apps/office/src/sw/source/uibase/dochdl/swdtflvr.ts apps/office/src/sw/source/uibase/wrtsh/native-select-all.test.ts --max-warnings 0 && node_modules/.bin/prettier --check apps/office/src/sw/source/uibase/dochdl/swdtflvr.ts apps/office/src/sw/source/uibase/wrtsh/native-select-all.test.ts
Result: pass
Evidence: Pinned crsrsh.cxx ExtendedSelectedAll identifies the first child of the selected owner and trailing tables. edglss.cxx adjusts a private copy range without moving the shell cursor. Before correction the final table disappeared from HTML in two edge cases. Copy now preserves four tables in order through paste into an independent Writer document, undo and redo. Partial selections retain clipped text and only complete selected tables.
Scope: Extended Writer HTML clipboard boundaries. Plain text and file handling unchanged.
