---
id: "202612211715-DF5HD1"
title: "Audit Writer table boundary travel and selection"
result_summary: "Preserved Writer table selection at repeated Ctrl Shift Home and End boundaries."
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
  updated_at: "2026-12-21T17:15:17.250Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-21T17:20:00.938Z"
  updated_by: "CODER"
  note: "Verified 246213f34 with 96 targeted Writer unit cases and 16 navigation browser checks plus build, types, lint and whitespace."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-21T17:20:01.446Z"
  updated_by: "EVALUATOR"
  note: "Repeated selection at the table edge retains cell ranges until ordinary travel."
  evaluated_sha: "246213f348b8bb2f7428fe7b7e67b7b32ece31c3"
  blueprint_digest: "adeefb03a06cf8c60fce18e71d84545ffd954a38f0f78048510188c9af0d55b1"
  evidence_refs:
    - ".agentplane/tasks/202612211715-DF5HD1/README.md"
    - ".agentplane/tasks/202612211715-DF5HD1/quality/20261221-172001446-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612211715-DF5HD1/quality/20261221-172001446-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612211715-DF5HD1/quality/20261221-172001446-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612211715-DF5HD1/blueprint/resolved-snapshot.json"
    - "apps/office/e2e/writer-table-navigation.spec.ts"
    - "apps/office/src/sw/source/uibase/wrtsh/native-section-navigation.test.ts"
  findings:
    - "Chrome confirmed four boxes remain selected, plain Ctrl End exits and typing after the table preserves both cell texts."
commit:
  hash: "246213f348b8bb2f7428fe7b7e67b7b32ece31c3"
  message: "🐛 DF5HD1 code: retain Writer cell selections on repeated Ctrl Shift Home and End"
comments:
  -
    author: "CODER"
    body: "Start: inspect Writer Home End travel and selection across table boundaries."
  -
    author: "CODER"
    body: "Verified: Writer table boundary movement, cell retention and release checks passed."
events:
  -
    type: "status"
    at: "2026-12-21T17:15:17.608Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Home End travel and selection across table boundaries."
  -
    type: "verify"
    at: "2026-12-21T17:20:00.938Z"
    author: "CODER"
    state: "ok"
    note: "Verified 246213f34 with 96 targeted Writer unit cases and 16 navigation browser checks plus build, types, lint and whitespace."
  -
    type: "status"
    at: "2026-12-21T17:20:55.406Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Writer table boundary movement, cell retention and release checks passed."
doc_version: 3
doc_updated_at: "2026-12-21T17:20:55.407Z"
doc_updated_by: "CODER"
description: "Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands."
sections:
  Summary: |-
    Audit Writer table boundary travel and selection

    Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands.
  Scope: |-
    - In scope: Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands.
    - Out of scope: unrelated refactors not required for "Audit Writer table boundary travel and selection".
  Plan: "Check Writer Home End travel and selection across table boundaries against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer shell and table cursor handlers. Run targeted Writer navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-21T17:20:00.938Z — VERIFY — ok

    By: CODER

    Note: Verified 246213f34 with 96 targeted Writer unit cases and 16 navigation browser checks plus build, types, lint and whitespace.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:20:00.196Z, excerpt_hash=sha256:5724bf1974d20de6d53d8fb1ef5e114e7c331afb2f4acc1af19d6ad37949a1a2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211715-DF5HD1/blueprint/resolved-snapshot.json
    - old_digest: adeefb03a06cf8c60fce18e71d84545ffd954a38f0f78048510188c9af0d55b1
    - current_digest: adeefb03a06cf8c60fce18e71d84545ffd954a38f0f78048510188c9af0d55b1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612211715-DF5HD1

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612211715-DF5HD1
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
  Findings: "Compared move.cxx GoStart and GoEnd, trvltbl.cxx MoveTable, and crsrsh.cxx SttEndDoc, getShellCursor and UpdateCursor. The document fallback addresses the ordinary cursor, but the marked table remains the displayed cursor. Previous unit assertions assumed the ordinary cursor took over immediately. Materializing full-cell ranges exposed a stale text selection extending into body content. Both modified unit directions and the Chrome four-cell case failed before the change. Ran npm run test:writer -- native-section-navigation.test.ts native-table-selection.test native-line-margin.test.ts native-select-all.test.ts --maxWorkers=1 (96 passed), Vite build, Playwright writer-table-navigation (16 passed, temporary Chrome channel config removed), npm run typecheck, scoped Prettier and ESLint and git diff --cached --check."
id_source: "generated"
---
## Summary

Audit Writer table boundary travel and selection

Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands.

## Scope

- In scope: Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands.
- Out of scope: unrelated refactors not required for "Audit Writer table boundary travel and selection".

## Plan

Check Writer Home End travel and selection across table boundaries against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer shell and table cursor handlers. Run targeted Writer navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-21T17:20:00.938Z — VERIFY — ok

By: CODER

Note: Verified 246213f34 with 96 targeted Writer unit cases and 16 navigation browser checks plus build, types, lint and whitespace.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-21T17:20:00.196Z, excerpt_hash=sha256:5724bf1974d20de6d53d8fb1ef5e114e7c331afb2f4acc1af19d6ad37949a1a2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office/.agentplane/tasks/202612211715-DF5HD1/blueprint/resolved-snapshot.json
- old_digest: adeefb03a06cf8c60fce18e71d84545ffd954a38f0f78048510188c9af0d55b1
- current_digest: adeefb03a06cf8c60fce18e71d84545ffd954a38f0f78048510188c9af0d55b1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612211715-DF5HD1

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612211715-DF5HD1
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

Compared move.cxx GoStart and GoEnd, trvltbl.cxx MoveTable, and crsrsh.cxx SttEndDoc, getShellCursor and UpdateCursor. The document fallback addresses the ordinary cursor, but the marked table remains the displayed cursor. Previous unit assertions assumed the ordinary cursor took over immediately. Materializing full-cell ranges exposed a stale text selection extending into body content. Both modified unit directions and the Chrome four-cell case failed before the change. Ran npm run test:writer -- native-section-navigation.test.ts native-table-selection.test native-line-margin.test.ts native-select-all.test.ts --maxWorkers=1 (96 passed), Vite build, Playwright writer-table-navigation (16 passed, temporary Chrome channel config removed), npm run typecheck, scoped Prettier and ESLint and git diff --cached --check.
