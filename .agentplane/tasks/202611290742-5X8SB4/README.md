---
id: "202611290742-5X8SB4"
title: "Connect Calc AutoFilter headers, value checklist and filter history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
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
doc_updated_at: "2026-11-29T08:16:29.358Z"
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
  Findings: |-
    The Data menu routes AutoFilter, Hide AutoFilter, Remove Filter and Clear Filter to the native workbook slots. Grid buttons use the original header flags. A new anonymous range uses the pinned header inference and optional header question, and an existing named range uses its database descriptor. The anchored dropdown represents native search, member availability and selection, empty and nonempty conditions, and current-column clearing. The in-place query updates both row visibility flags and the cached query; separate native history owners restore the previous header flags, row state and condition descriptors. Existing ODS database filter support persists these descriptors.

    The pinned anonymous database header-retention axis behavior and the No response that still creates buttons are documented as CALC-912 and CALC-913. The Calc dropdown includes the original positions of sorting and additional condition controls. Sorting, date tree grouping, color and advanced/standard filtering beyond the represented operations, out-of-place queries and the native RefVisible subtotal special case have separate owners and remain outside this slice. Only named affected tests were executed with one worker.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/calc-autofilter.test.tsx
      Result: pass. Evidence: 4 tests in 1 file. Scope: original header detection and prompt, prevention of unchecked acceptance, worksheet query state and history, ODS, protected sheets and named ranges.
    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/calc-database-range.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/data/queryiter.lookup.test.ts src/sc/source/core/tool/lookup-formula.test.ts
      Result: pass. Evidence: 13 tests in 5 files. Scope: database dialog, descriptor storage, and shared lookup query evaluation.
    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/{calc-workbench,calc-sheet-protection,calc-clear-contents,calc-outline-window,calc-cut,calc-cell-clipboard}.test.tsx src/sc/source/core/data/{merge-refresh,conditional-copy}.test.ts
      Result: pass. Evidence: 68 tests in 8 files, including the workbench and sheet protection cases that previously exceeded the execution time limit. Scope: grid rendering, sheet access and neighboring cell commands.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 19 authored source files passed JSDoc, 18 provenance records checked, no Calc semantic violations. Scope: implementation and runtime registry.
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

The Data menu routes AutoFilter, Hide AutoFilter, Remove Filter and Clear Filter to the native workbook slots. Grid buttons use the original header flags. A new anonymous range uses the pinned header inference and optional header question, and an existing named range uses its database descriptor. The anchored dropdown represents native search, member availability and selection, empty and nonempty conditions, and current-column clearing. The in-place query updates both row visibility flags and the cached query; separate native history owners restore the previous header flags, row state and condition descriptors. Existing ODS database filter support persists these descriptors.

The pinned anonymous database header-retention axis behavior and the No response that still creates buttons are documented as CALC-912 and CALC-913. The Calc dropdown includes the original positions of sorting and additional condition controls. Sorting, date tree grouping, color and advanced/standard filtering beyond the represented operations, out-of-place queries and the native RefVisible subtotal special case have separate owners and remain outside this slice. Only named affected tests were executed with one worker.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/calc-autofilter.test.tsx
  Result: pass. Evidence: 4 tests in 1 file. Scope: original header detection and prompt, prevention of unchecked acceptance, worksheet query state and history, ODS, protected sheets and named ranges.
- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/calc-database-range.test.tsx src/sc/source/filter/xml/{ods-database-ranges,ods-database-descriptors}.test.ts src/sc/source/core/data/queryiter.lookup.test.ts src/sc/source/core/tool/lookup-formula.test.ts
  Result: pass. Evidence: 13 tests in 5 files. Scope: database dialog, descriptor storage, and shared lookup query evaluation.
- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --reporter verbose --testTimeout 180000 src/sc/browser/presentation/{calc-workbench,calc-sheet-protection,calc-clear-contents,calc-outline-window,calc-cut,calc-cell-clipboard}.test.tsx src/sc/source/core/data/{merge-refresh,conditional-copy}.test.ts
  Result: pass. Evidence: 68 tests in 8 files, including the workbench and sheet protection cases that previously exceeded the execution time limit. Scope: grid rendering, sheet access and neighboring cell commands.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped eslint, prettier --check, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 19 authored source files passed JSDoc, 18 provenance records checked, no Calc semantic violations. Scope: implementation and runtime registry.
