---
id: "202612040337-BZQ6YH"
title: "Connect Calc Fill Sheets to native selected-sheet copy and dialog"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on:
  - "202612040320-Z0ZGPM"
tags:
  - "calc"
  - "clipboard"
  - "fill"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T03:37:30.957Z"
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
    body: "Start: connect the original Fill Sheets command, shared fill-mode dialog, actual tab copy and native history."
events:
  -
    type: "status"
    at: "2026-12-04T03:38:21.624Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Fill Sheets command, shared fill-mode dialog, actual tab copy and native history."
doc_version: 3
doc_updated_at: "2026-12-04T03:54:15.009Z"
doc_updated_by: "CODER"
description: "Expose original Fill Sheets command and source Fill mode. Use actual selected tabs and marked cells for native copy, linked formulas, arithmetic and skip-empty mixing with dedicated history."
sections:
  Summary: |-
    Connect Calc Fill Sheets to native selected-sheet copy and dialog

    Expose original Fill Sheets command and source Fill mode. Use actual selected tabs and marked cells for native copy, linked formulas, arithmetic and skip-empty mixing with dedicated history.
  Scope: "Connect native FillTable to the original Fill Sheets mode of ScInsertContentsDlg and its Flags argument. Fill marked tabs from the current sheet using original rectangular and disjoint copy, notes, optional reference links and arithmetic/skip-empty behavior. Add native undo, redo and repeat and preserve selection admission and existing document I/O settings."
  Plan: "Trace pinned FillTable dispatch, ScInsertContentsDlg Fill mode, marked table copy and native undo. Reuse existing mark, note, link and arithmetic owners. Wire clipboard-compatible fill options and the original Sheet menu slot. Add source-backed targeted regressions and document confirmed original edge behavior."
  Verify Steps: "1. Run targeted Fill Sheets UI and model regressions for group selection, dialog restrictions, flags, note and formula copy, links, skip-empty, arithmetic, protected cells and history. 2. Rerun affected clipboard, paste dialog, sheet tab/group and regression suites. 3. Verify resources, typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and diff."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit to remove the Fill Sheets command route and its new document/history path. Existing paste and single-sheet fill remain independently testable without migration."
  Findings: |-
    The original Fill Table slot is available when at least two sheet tabs are selected. Sheet > Fill Cells opens Insert Contents in Fill Mode, with the original title, forced No shift, disabled shifts and transpose, and shared retained content and operation choices. Typed Flags use the source slot identifier and codec. Fill uses the active sheet coordinates on every selected destination tab and supports simple rectangles, disjoint marks, scalar values, formulas, formats and notes.

    The workbook owns the original FillTab and FillTabMarked entry points. Their table copies reuse native note and formula owners, store absolute-link formulas and mix against a temporary destination snapshot. History captures destinations and replays the original marked route. Repeat takes the current marks. Attribute and content ownership use native table operations, including batched marked deletion. Splitting the native scalar access and marked deletion definitions also keeps both owner files below the authored size ceiling.

    CALC-1022 documents the missing disjoint snapshot marks. CALC-1023 documents cursor-only Redo. CALC-1024 documents content deletion with Comments. CALC-1025 documents the Skip empty cells mix direction and operation None result. CALC-1026 documents the numerical link branch's listener registration. CALC-1027 documents cursor-only protection admission. All six behaviors have preserving regressions.

    Live recording of change-track actions and desktop drawing, sparkline and caption owners are outside this workbook slice. The affected native note-copy and arithmetic fixtures already have local equivalents. There is no dedicated Fill Table QA fixture in the pinned branch; six source-backed mounted regressions cover the new route. Only affected suites ran.

    - Focused Calc verification: 134 tests in 18 files passed using the pinned Calc Vitest profile and a single worker. The six new Fill Sheets scenarios and related clipboard, worksheet selection, directional fill, resources, scalar access and listener suites are recorded in `output/calc-next/fillsheets-final-tests.log`.
    - Static verification: typecheck, Calc UI resources, ESLint, Prettier, JSDoc, dependency boundaries, authored file size and whitespace checks passed. The scoped runtime, capability and source provenance checks resolved 50 markers in 16 runtime records with zero semantic violations.
    - The pinned graph nodes are recorded in `output/calc-next/fillsheets-upstream-graph.log`.
id_source: "generated"
---
## Summary

Connect Calc Fill Sheets to native selected-sheet copy and dialog

Expose original Fill Sheets command and source Fill mode. Use actual selected tabs and marked cells for native copy, linked formulas, arithmetic and skip-empty mixing with dedicated history.

## Scope

Connect native FillTable to the original Fill Sheets mode of ScInsertContentsDlg and its Flags argument. Fill marked tabs from the current sheet using original rectangular and disjoint copy, notes, optional reference links and arithmetic/skip-empty behavior. Add native undo, redo and repeat and preserve selection admission and existing document I/O settings.

## Plan

Trace pinned FillTable dispatch, ScInsertContentsDlg Fill mode, marked table copy and native undo. Reuse existing mark, note, link and arithmetic owners. Wire clipboard-compatible fill options and the original Sheet menu slot. Add source-backed targeted regressions and document confirmed original edge behavior.

## Verify Steps

1. Run targeted Fill Sheets UI and model regressions for group selection, dialog restrictions, flags, note and formula copy, links, skip-empty, arithmetic, protected cells and history. 2. Rerun affected clipboard, paste dialog, sheet tab/group and regression suites. 3. Verify resources, typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit to remove the Fill Sheets command route and its new document/history path. Existing paste and single-sheet fill remain independently testable without migration.

## Findings

The original Fill Table slot is available when at least two sheet tabs are selected. Sheet > Fill Cells opens Insert Contents in Fill Mode, with the original title, forced No shift, disabled shifts and transpose, and shared retained content and operation choices. Typed Flags use the source slot identifier and codec. Fill uses the active sheet coordinates on every selected destination tab and supports simple rectangles, disjoint marks, scalar values, formulas, formats and notes.

The workbook owns the original FillTab and FillTabMarked entry points. Their table copies reuse native note and formula owners, store absolute-link formulas and mix against a temporary destination snapshot. History captures destinations and replays the original marked route. Repeat takes the current marks. Attribute and content ownership use native table operations, including batched marked deletion. Splitting the native scalar access and marked deletion definitions also keeps both owner files below the authored size ceiling.

CALC-1022 documents the missing disjoint snapshot marks. CALC-1023 documents cursor-only Redo. CALC-1024 documents content deletion with Comments. CALC-1025 documents the Skip empty cells mix direction and operation None result. CALC-1026 documents the numerical link branch's listener registration. CALC-1027 documents cursor-only protection admission. All six behaviors have preserving regressions.

Live recording of change-track actions and desktop drawing, sparkline and caption owners are outside this workbook slice. The affected native note-copy and arithmetic fixtures already have local equivalents. There is no dedicated Fill Table QA fixture in the pinned branch; six source-backed mounted regressions cover the new route. Only affected suites ran.

- Focused Calc verification: 134 tests in 18 files passed using the pinned Calc Vitest profile and a single worker. The six new Fill Sheets scenarios and related clipboard, worksheet selection, directional fill, resources, scalar access and listener suites are recorded in `output/calc-next/fillsheets-final-tests.log`.
- Static verification: typecheck, Calc UI resources, ESLint, Prettier, JSDoc, dependency boundaries, authored file size and whitespace checks passed. The scoped runtime, capability and source provenance checks resolved 50 markers in 16 runtime records with zero semantic violations.
- The pinned graph nodes are recorded in `output/calc-next/fillsheets-upstream-graph.log`.
