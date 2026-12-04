---
id: "202612040427-4FN58D"
title: "Connect Calc Sort Lists options and native AutoFill list usage"
result_summary: "Connected the upstream Sort Lists Options page to native Calc AutoFill and verified 131 targeted tests."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 11
origin:
  system: "manual"
depends_on:
  - "202612040356-SQ8CJS"
tags:
  - "calc"
  - "fill"
  - "options"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T04:27:39.682Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T04:40:42.811Z"
  updated_by: "CODER"
  note: "131 targeted Calc tests passed in 14 suites, with 44 focused tests passing on the final source. Static checks and scoped registry evidence passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T04:40:50.104Z"
  updated_by: "EVALUATOR"
  note: "Sort Lists uses application-owned upstream preferences and native AutoFill"
  evaluated_sha: "86e2ebb7ca5f9c38b90ea9e7614e1cfe62fe7438"
  blueprint_digest: "1d9522789ea5a816980c42547b49bd3b6bba0759dc5b6bfae27e90e618e1c9b1"
  evidence_refs:
    - ".agentplane/tasks/202612040427-4FN58D/README.md"
    - ".agentplane/tasks/202612040427-4FN58D/quality/20261204-044050104-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040427-4FN58D/quality/20261204-044050104-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040427-4FN58D/quality/20261204-044050104-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040427-4FN58D/blueprint/resolved-snapshot.json"
    - "output/calc-next/sortlists-final-tests.log"
    - "output/calc-next/sortlists-provenance.log"
  findings:
    - "The transferred tdf79983 and both documented source edge cases pass. Scoped runtime and parity validation passes."
commit:
  hash: "86e2ebb7ca5f9c38b90ea9e7614e1cfe62fe7438"
  message: "✨ 4FN58D calc: connect native Sort Lists"
comments:
  -
    author: "CODER"
    body: "Start: connect the native Sort Lists option page, app preferences, range copy and AutoFill lookup."
  -
    author: "CODER"
    body: "Verified: Sort Lists UI, application persistence, native AutoFill including tdf79983, and all scoped checks passed."
events:
  -
    type: "status"
    at: "2026-12-04T04:27:47.177Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Sort Lists option page, app preferences, range copy and AutoFill lookup."
  -
    type: "verify"
    at: "2026-12-04T04:40:42.811Z"
    author: "CODER"
    state: "ok"
    note: "131 targeted Calc tests passed in 14 suites, with 44 focused tests passing on the final source. Static checks and scoped registry evidence passed."
  -
    type: "status"
    at: "2026-12-04T04:42:24.614Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Sort Lists UI, application persistence, native AutoFill including tdf79983, and all scoped checks passed."
doc_version: 3
doc_updated_at: "2026-12-04T04:42:24.614Z"
doc_updated_by: "CODER"
description: "Connect the original Sort Lists options page, configurable case-sensitive list ownership, copying lists from marked cells and the AutoFill consumer."
sections:
  Summary: |-
    Connect Calc Sort Lists options and native AutoFill list usage

    Connect the original Sort Lists options page, configurable case-sensitive list ownership, copying lists from marked cells and the AutoFill consumer.
  Scope: "Connect the original Calc Sort Lists option page and ScUserList/ScUserListData owners, including default locale lists, user edits, copied rows or columns, lifecycle and persistence. Use original case prioritization and cyclic sequences in Fill Series AutoFill. Preserve existing file and recovery behavior."
  Plan: "Trace pinned ScUserList, app config and ScTpUserLists with the local and pinned graphs. Reuse the existing Calc options workspace and real range and cell-string owners. Bind the consuming AutoFill analyzer, then port tdf79983 and focused list editing, ordering and preferences cases."
  Verify Steps: "1. Run targeted tests for Sort Lists editing, cancellation, persistence, copied lists, exact-case matching and AutoFill/undo. 2. Rerun affected Calc options, locale, Fill Series and directional fill suites. 3. Verify typecheck, scoped lint, Prettier, JSDoc, Calc resources, dependencies, file size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T04:40:42.811Z — VERIFY — ok

    By: CODER

    Note: 131 targeted Calc tests passed in 14 suites, with 44 focused tests passing on the final source. Static checks and scoped registry evidence passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T04:40:38.071Z, excerpt_hash=sha256:5f992452330f56de4b557929b7632ce5212b06a77de41904d74fcb0d1a85d85b

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040427-4FN58D/blueprint/resolved-snapshot.json
    - old_digest: 1d9522789ea5a816980c42547b49bd3b6bba0759dc5b6bfae27e90e618e1c9b1
    - current_digest: 1d9522789ea5a816980c42547b49bd3b6bba0759dc5b6bfae27e90e618e1c9b1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040427-4FN58D

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040427-4FN58D
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the task implementation commit to remove the Sort Lists option page and restore default locale AutoFill. Existing Calc sheet and file operations need no migration."
  Findings: |-
    The Calc Options tree exposes the original Sort Lists page, including list selection, New, Discard, Add, Modify, Delete confirmation, Reset, source reference parsing and Copy orientation. Copy uses the active workbook selection and source cell string results. Accepted options persist through the original application option key without changing document modification state.

    The native ScUserList and ScUserListData owners expose built-in calendar lists, stored custom lists and exact-case-first lookup. Native AutoFill and its history action read the application-owned list and use the source fill behavior. The transferred tdf79983 scenario covers marked cells, the Options flow, AutoFill and Undo.

    CALC-1030 records the copy control lifecycle after cancelling the orientation request. CALC-1031 records the singleton NULL storage sentinel. Preserving tests cover both behaviors. Data Sort execution is separately owned.

    - The targeted Calc run passed 131 tests in 14 suites. Sort Lists and range utility tests were rerun after the final lint and reference cleanup.
    - Typecheck, scoped ESLint, Prettier, JSDoc, Calc resources, dependency boundaries, file size and whitespace passed. Scoped registry evidence resolved 116 markers across two capability records and 17 runtime records with zero semantic violations.
    - Checks are recorded in `output/calc-next/sortlists-final-tests.log`, `output/calc-next/sortlists-retest.log` and `output/calc-next/sortlists-provenance.log`.
id_source: "generated"
---
## Summary

Connect Calc Sort Lists options and native AutoFill list usage

Connect the original Sort Lists options page, configurable case-sensitive list ownership, copying lists from marked cells and the AutoFill consumer.

## Scope

Connect the original Calc Sort Lists option page and ScUserList/ScUserListData owners, including default locale lists, user edits, copied rows or columns, lifecycle and persistence. Use original case prioritization and cyclic sequences in Fill Series AutoFill. Preserve existing file and recovery behavior.

## Plan

Trace pinned ScUserList, app config and ScTpUserLists with the local and pinned graphs. Reuse the existing Calc options workspace and real range and cell-string owners. Bind the consuming AutoFill analyzer, then port tdf79983 and focused list editing, ordering and preferences cases.

## Verify Steps

1. Run targeted tests for Sort Lists editing, cancellation, persistence, copied lists, exact-case matching and AutoFill/undo. 2. Rerun affected Calc options, locale, Fill Series and directional fill suites. 3. Verify typecheck, scoped lint, Prettier, JSDoc, Calc resources, dependencies, file size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T04:40:42.811Z — VERIFY — ok

By: CODER

Note: 131 targeted Calc tests passed in 14 suites, with 44 focused tests passing on the final source. Static checks and scoped registry evidence passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T04:40:38.071Z, excerpt_hash=sha256:5f992452330f56de4b557929b7632ce5212b06a77de41904d74fcb0d1a85d85b

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040427-4FN58D/blueprint/resolved-snapshot.json
- old_digest: 1d9522789ea5a816980c42547b49bd3b6bba0759dc5b6bfae27e90e618e1c9b1
- current_digest: 1d9522789ea5a816980c42547b49bd3b6bba0759dc5b6bfae27e90e618e1c9b1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040427-4FN58D

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040427-4FN58D
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the task implementation commit to remove the Sort Lists option page and restore default locale AutoFill. Existing Calc sheet and file operations need no migration.

## Findings

The Calc Options tree exposes the original Sort Lists page, including list selection, New, Discard, Add, Modify, Delete confirmation, Reset, source reference parsing and Copy orientation. Copy uses the active workbook selection and source cell string results. Accepted options persist through the original application option key without changing document modification state.

The native ScUserList and ScUserListData owners expose built-in calendar lists, stored custom lists and exact-case-first lookup. Native AutoFill and its history action read the application-owned list and use the source fill behavior. The transferred tdf79983 scenario covers marked cells, the Options flow, AutoFill and Undo.

CALC-1030 records the copy control lifecycle after cancelling the orientation request. CALC-1031 records the singleton NULL storage sentinel. Preserving tests cover both behaviors. Data Sort execution is separately owned.

- The targeted Calc run passed 131 tests in 14 suites. Sort Lists and range utility tests were rerun after the final lint and reference cleanup.
- Typecheck, scoped ESLint, Prettier, JSDoc, Calc resources, dependency boundaries, file size and whitespace passed. Scoped registry evidence resolved 116 markers across two capability records and 17 runtime records with zero semantic violations.
- Checks are recorded in `output/calc-next/sortlists-final-tests.log`, `output/calc-next/sortlists-retest.log` and `output/calc-next/sortlists-provenance.log`.
