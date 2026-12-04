---
id: "202612040427-4FN58D"
title: "Connect Calc Sort Lists options and native AutoFill list usage"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 8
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
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: connect the native Sort Lists option page, app preferences, range copy and AutoFill lookup."
events:
  -
    type: "status"
    at: "2026-12-04T04:27:47.177Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Sort Lists option page, app preferences, range copy and AutoFill lookup."
doc_version: 3
doc_updated_at: "2026-12-04T04:40:38.071Z"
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
