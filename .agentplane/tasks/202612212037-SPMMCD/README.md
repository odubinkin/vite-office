---
id: "202612212037-SPMMCD"
title: "Audit Writer row deletion across vertical merges"
result_summary: "Aligned Writer row deletion caret positioning through vertical merges."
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
  updated_at: "2026-12-21T20:37:12.491Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T20:42:55.112Z"
  updated_by: "CODER"
  note: "Verified bf06f4902 with 40 targeted Writer tests and five Chrome checks plus Vite build, typecheck, ESLint and diff checks."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T20:42:55.597Z"
  updated_by: "EVALUATOR"
  note: "Writer parks on an editable box after row deletion and redo."
  evaluated_sha: "bf06f4902255917219e7fc353db03a74eaf36d00"
  blueprint_digest: "fdcdc2bc357a53618c3260b3c7e0508b4af6019419e4d27c606f46c28c25937f"
  evidence_refs:
    - ".agentplane/tasks/202612212037-SPMMCD/README.md"
    - ".agentplane/tasks/202612212037-SPMMCD/quality/20261221-204255597-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612212037-SPMMCD/quality/20261221-204255597-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612212037-SPMMCD/quality/20261221-204255597-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612212037-SPMMCD/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-travel.spec.ts"
    - "apps/office/src/sw/browser/presentation/native-delete-table-area.test.tsx"
  findings:
    - "Single and multiple selection endpoints match the pinned row span rules. Typing now lands in the following visible cell."
commit:
  hash: "bf06f4902255917219e7fc353db03a74eaf36d00"
  message: "🐛 SPMMCD code: keep the Writer caret visible after deleting rows through merged cells"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer Delete Rows through vertical merges, cursor and history."
  -
    author: "CODER"
    body: "Verified: Writer deletion and history passed 40 focused unit tests, five Chrome tests, build, type and lint checks."
events:
  -
    type: "status"
    at: "2026-12-21T20:37:12.850Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Delete Rows through vertical merges, cursor and history."
  -
    type: "verify"
    at: "2026-12-21T20:42:55.112Z"
    author: "CODER"
    state: "ok"
    note: "Verified bf06f4902 with 40 targeted Writer tests and five Chrome checks plus Vite build, typecheck, ESLint and diff checks."
  -
    type: "status"
    at: "2026-12-21T20:44:05.400Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer deletion and history passed 40 focused unit tests, five Chrome tests, build, type and lint checks."
doc_version: 3
doc_updated_at: "2026-12-21T20:44:05.400Z"
doc_updated_by: "CODER"
description: "Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests."
sections:
  Summary: |-
    Audit Writer row deletion across vertical merges

    Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests.
  Scope: |-
    - In scope: Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests.
    - Out of scope: unrelated refactors not required for "Audit Writer row deletion across vertical merges".
  Plan: "Check Writer Delete Rows through vertical merges, cursor and history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwTable::DeleteRow and merged cell deletion paths. Run targeted Writer row deletion unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T20:42:55.112Z — VERIFY — ok

    By: CODER

    Note: Verified bf06f4902 with 40 targeted Writer tests and five Chrome checks plus Vite build, typecheck, ESLint and diff checks.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:42:54.478Z, excerpt_hash=sha256:e58a047645fa23bea589fa4ce8b21d617d7bacaaf70a2ab0e884012257953003

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212037-SPMMCD/blueprint/resolved-snapshot.json
    - old_digest: fdcdc2bc357a53618c3260b3c7e0508b4af6019419e4d27c606f46c28c25937f
    - current_digest: fdcdc2bc357a53618c3260b3c7e0508b4af6019419e4d27c606f46c28c25937f
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612212037-SPMMCD

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612212037-SPMMCD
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
  Findings: "Compared SwFEShell::DeleteRow in fetab.cxx, SwCursor::IsInProtectTable in swcrsr.cxx and SwTable::PrepareDelBoxes and CreateSelection in swnewtable.cxx. Chrome reproduced MergedX instead of XSide2 after deleting the middle row. The new caret skips continuations unless they inherit a deleted master. Separate tests verify master promotion for a lone endpoint and full span removal for distinct endpoints. Checked npm run test:writer -- native-table-delete.test native-delete-table-area.test native-record-table-deletion.test native-table-row-commands.test --maxWorkers=1 (40 passed), Vite build, npm run typecheck, scoped ESLint, git diff --check and Playwright writer-table-travel writer-native-table-delete -g 'inside a vertical merge|Delete Rows|diagonal block' (5 passed, temporary Chrome config removed)."
id_source: "generated"
---
## Summary

Audit Writer row deletion across vertical merges

Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests.

## Scope

- In scope: Trace existing Writer Delete Rows command against upstream when deleting a row crossing or starting a vertical merge. Correct confirmed span and cursor discrepancies with targeted history and browser tests.
- Out of scope: unrelated refactors not required for "Audit Writer row deletion across vertical merges".

## Plan

Check Writer Delete Rows through vertical merges, cursor and history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwTable::DeleteRow and merged cell deletion paths. Run targeted Writer row deletion unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T20:42:55.112Z — VERIFY — ok

By: CODER

Note: Verified bf06f4902 with 40 targeted Writer tests and five Chrome checks plus Vite build, typecheck, ESLint and diff checks.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T20:42:54.478Z, excerpt_hash=sha256:e58a047645fa23bea589fa4ce8b21d617d7bacaaf70a2ab0e884012257953003

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612212037-SPMMCD/blueprint/resolved-snapshot.json
- old_digest: fdcdc2bc357a53618c3260b3c7e0508b4af6019419e4d27c606f46c28c25937f
- current_digest: fdcdc2bc357a53618c3260b3c7e0508b4af6019419e4d27c606f46c28c25937f
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612212037-SPMMCD

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612212037-SPMMCD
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

Compared SwFEShell::DeleteRow in fetab.cxx, SwCursor::IsInProtectTable in swcrsr.cxx and SwTable::PrepareDelBoxes and CreateSelection in swnewtable.cxx. Chrome reproduced MergedX instead of XSide2 after deleting the middle row. The new caret skips continuations unless they inherit a deleted master. Separate tests verify master promotion for a lone endpoint and full span removal for distinct endpoints. Checked npm run test:writer -- native-table-delete.test native-delete-table-area.test native-record-table-deletion.test native-table-row-commands.test --maxWorkers=1 (40 passed), Vite build, npm run typecheck, scoped ESLint, git diff --check and Playwright writer-table-travel writer-native-table-delete -g 'inside a vertical merge|Delete Rows|diagonal block' (5 passed, temporary Chrome config removed).
