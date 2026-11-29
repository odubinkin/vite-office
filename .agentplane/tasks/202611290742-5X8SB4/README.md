---
id: "202611290742-5X8SB4"
title: "Connect Calc AutoFilter headers, value checklist and filter history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T07:43:13.524Z"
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
    body: "Start: project native database AutoFilter flags and in-place value filtering into the Calc grid."
events:
  -
    type: "status"
    at: "2026-11-29T07:43:13.892Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: project native database AutoFilter flags and in-place value filtering into the Calc grid."
doc_version: 3
doc_updated_at: "2026-11-29T07:43:13.892Z"
doc_updated_by: "CODER"
description: "Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters."
sections:
  Summary: |-
    Connect Calc AutoFilter headers, value checklist and filter history

    Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters.
  Scope: |-
    - In scope: Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters.
    - Out of scope: unrelated refactors not required for "Connect Calc AutoFilter headers, value checklist and filter history".
  Plan: "Port native AutoFilter, Hide AutoFilter, Remove Filter and Clear AutoFilter slots and header flags over the existing database range collection, including anonymous and named ranges, header detection and the Yes/No prompt. Render the existing header flags and single active checklist popup with the source search, selection, compatible filter condition actions and confirmation. Honor persisted normal value, comparison and empty criteria and preserve concurrent fields, totals and source row visibility with the native DBShowRows and history contracts. Reuse database query and row storage and keep ODS persistence. Present native popup menu structure with availability for the represented commands; sorting, color filters, date hierarchy, non-represented criteria, out-of-place filtering and standard-filter dialog are separate owners. Preserve upstream edge cases and document suspected issues."
  Verify Steps: "Read pinned dbfunc.cxx, cellsh2.cxx, gridwin.cxx, checklist resources, table2.cxx and table3.cxx, undo owners and AutoFilter UI tests. Verify header detection, native Yes/No behavior, selection with multiple columns and an empty choice, undo, clearing versus hiding, protection, existing persisted header and ODS round-trip and menu/grid rendering. Run affected tests only with one worker plus Office types, scoped lint/format/JSDoc, boundaries, file size, routing, Calc inventory and scoped provenance. Do not run a full test suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc AutoFilter headers, value checklist and filter history

Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters.

## Scope

- In scope: Wire the existing database descriptors and worksheet AutoFilter flags to native commands, header buttons, value and empty/nonempty selection, in-place filter evaluation, and Undo/Redo. Preserve workbook filter persistence and the distinction between hiding buttons and removing applied filters.
- Out of scope: unrelated refactors not required for "Connect Calc AutoFilter headers, value checklist and filter history".

## Plan

Port native AutoFilter, Hide AutoFilter, Remove Filter and Clear AutoFilter slots and header flags over the existing database range collection, including anonymous and named ranges, header detection and the Yes/No prompt. Render the existing header flags and single active checklist popup with the source search, selection, compatible filter condition actions and confirmation. Honor persisted normal value, comparison and empty criteria and preserve concurrent fields, totals and source row visibility with the native DBShowRows and history contracts. Reuse database query and row storage and keep ODS persistence. Present native popup menu structure with availability for the represented commands; sorting, color filters, date hierarchy, non-represented criteria, out-of-place filtering and standard-filter dialog are separate owners. Preserve upstream edge cases and document suspected issues.

## Verify Steps

Read pinned dbfunc.cxx, cellsh2.cxx, gridwin.cxx, checklist resources, table2.cxx and table3.cxx, undo owners and AutoFilter UI tests. Verify header detection, native Yes/No behavior, selection with multiple columns and an empty choice, undo, clearing versus hiding, protection, existing persisted header and ODS round-trip and menu/grid rendering. Run affected tests only with one worker plus Office types, scoped lint/format/JSDoc, boundaries, file size, routing, Calc inventory and scoped provenance. Do not run a full test suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
