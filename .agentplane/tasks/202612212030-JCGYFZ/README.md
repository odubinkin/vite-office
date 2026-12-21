---
id: "202612212030-JCGYFZ"
title: "Audit Writer row insertion through vertical table spans"
result_summary: "Preserved Writer vertical merges when inserting rows above or below the cursor."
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
  updated_at: "2026-12-21T20:30:34.004Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T20:35:37.646Z"
  updated_by: "CODER"
  note: "Verified 8e45bc797 with 33 focused tests and 6 Chrome checks, Vite build, lint, type and whitespace validation."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T20:35:38.134Z"
  updated_by: "EVALUATOR"
  note: "Inserting rows preserves signed merged spans and neighboring cell input."
  evaluated_sha: "8e45bc7977a5df49d3a5d4bfc0047e5257da0b09"
  blueprint_digest: "93b1787e01a74a3129f153511d7f85582a91b66a6b0608721a3ebbb6fc2723a7"
  evidence_refs:
    - ".agentplane/tasks/202612212030-JCGYFZ/README.md"
    - ".agentplane/tasks/202612212030-JCGYFZ/quality/20261221-203538134-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212030-JCGYFZ/quality/20261221-203538134-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212030-JCGYFZ/quality/20261221-203538134-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212030-JCGYFZ/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/source/core/table/native-numeric-row-insertion.test.ts"
  findings:
    - "The new row remains covered inside vertical merges and independent outside them. Hidden copies do not advance numbered lists."
commit:
  hash: "8e45bc7977a5df49d3a5d4bfc0047e5257da0b09"
  message: "🐛 JCGYFZ code: keep Writer vertical merges intact when inserting rows"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer inserted rows across merged cells, caret and undo behavior."
  -
    author: "CODER"
    body: "Verified: Verified merged row insertion, numbering, undo and actual typing with 33 Writer tests and 6 Chrome cases."
events:
  -
    type: "status"
    at: "2026-12-21T20:30:34.360Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer inserted rows across merged cells, caret and undo behavior."
  -
    type: "verify"
    at: "2026-12-21T20:35:37.646Z"
    author: "CODER"
    state: "ok"
    note: "Verified 8e45bc797 with 33 focused tests and 6 Chrome checks, Vite build, lint, type and whitespace validation."
  -
    type: "status"
    at: "2026-12-21T20:36:46.976Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Verified merged row insertion, numbering, undo and actual typing with 33 Writer tests and 6 Chrome cases."
doc_version: 3
doc_updated_at: "2026-12-21T20:36:46.976Z"
doc_updated_by: "CODER"
description: "Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests."
sections:
  Summary: |-
    Audit Writer row insertion through vertical table spans

    Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests.
  Scope: |-
    - In scope: Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests.
    - Out of scope: unrelated refactors not required for "Audit Writer row insertion through vertical table spans".
  Plan: "Check Writer inserted rows across merged cells, caret and undo behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwTable::InsertRow and frame shell selection handlers. Run targeted Writer merged table row insertion unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T20:35:37.646Z — VERIFY — ok

    By: CODER

    Note: Verified 8e45bc797 with 33 focused tests and 6 Chrome checks, Vite build, lint, type and whitespace validation.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:35:37.009Z, excerpt_hash=sha256:78080b7c79ff927c93cb058f3a7aac7c35f5aed589f6effd6cfcf57e6f3f95c0

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212030-JCGYFZ/blueprint/resolved-snapshot.json
    - old_digest: 93b1787e01a74a3129f153511d7f85582a91b66a6b0608721a3ebbb6fc2723a7
    - current_digest: 93b1787e01a74a3129f153511d7f85582a91b66a6b0608721a3ebbb6fc2723a7
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212030-JCGYFZ

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212030-JCGYFZ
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
  Findings: "Matched swnewtable.cxx lcl_LineIndex, SwTable::InsertRow and lcl_ChangeRowSpan. Before correction four signed-span tests failed and both Chrome toolbar directions retained rowspan 3 after adding row 4 inside the merge. Insertions now extend only crossing merges, honor merged-only selections and suppress new hidden numbering per tdf#123102. npm run test:writer targeting native-numeric-row-insertion, native-numeric-row-insertion-history, native-table-row-commands, native-split-cells and native-table-shell-owner passed 33 tests. Focused Playwright checks across writer-table-travel, writer-native-row-commands and writer-table-insertion-history passed 6 Chrome scenarios including caret, undo and redo. Vite build, typecheck, scoped ESLint and diff checks passed. Removed temporary browser config."
id_source: "generated"
---
## Summary

Audit Writer row insertion through vertical table spans

Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests.

## Scope

- In scope: Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests.
- Out of scope: unrelated refactors not required for "Audit Writer row insertion through vertical table spans".

## Plan

Check Writer inserted rows across merged cells, caret and undo behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwTable::InsertRow and frame shell selection handlers. Run targeted Writer merged table row insertion unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T20:35:37.646Z — VERIFY — ok

By: CODER

Note: Verified 8e45bc797 with 33 focused tests and 6 Chrome checks, Vite build, lint, type and whitespace validation.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:35:37.009Z, excerpt_hash=sha256:78080b7c79ff927c93cb058f3a7aac7c35f5aed589f6effd6cfcf57e6f3f95c0

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212030-JCGYFZ/blueprint/resolved-snapshot.json
- old_digest: 93b1787e01a74a3129f153511d7f85582a91b66a6b0608721a3ebbb6fc2723a7
- current_digest: 93b1787e01a74a3129f153511d7f85582a91b66a6b0608721a3ebbb6fc2723a7
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212030-JCGYFZ

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212030-JCGYFZ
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

Matched swnewtable.cxx lcl_LineIndex, SwTable::InsertRow and lcl_ChangeRowSpan. Before correction four signed-span tests failed and both Chrome toolbar directions retained rowspan 3 after adding row 4 inside the merge. Insertions now extend only crossing merges, honor merged-only selections and suppress new hidden numbering per tdf#123102. npm run test:writer targeting native-numeric-row-insertion, native-numeric-row-insertion-history, native-table-row-commands, native-split-cells and native-table-shell-owner passed 33 tests. Focused Playwright checks across writer-table-travel, writer-native-row-commands and writer-table-insertion-history passed 6 Chrome scenarios including caret, undo and redo. Vite build, typecheck, scoped ESLint and diff checks passed. Removed temporary browser config.
