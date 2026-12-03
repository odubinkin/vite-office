---
id: "202612031037-37DDVB"
title: "Connect the native Calc directional fill commands"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612031018-GXF9J7"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Exercise the real Sheet Fill Cells menu and Ctrl+D, range and adjacent copying, focus and Undo in Chromium."
  - "Run office typecheck, scoped ESLint, formatting, JSDoc, module boundaries, file-size, provenance and git checks."
  - "Run the focused native fill, undo, protected selection, formula update, hidden-row and input-line regressions in Calc."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T10:37:46.137Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-12-03T10:38:04.105Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-03T10:38:04.105Z"
doc_updated_by: "CODER"
description: "Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions."
sections:
  Summary: |-
    Connect the native Calc directional fill commands

    Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions.
  Scope: |-
    - In scope: Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions.
    - Out of scope: unrelated refactors not required for "Connect the native Calc directional fill commands".
  Plan: "Connect the original Fill Down, Up, Right and Left slots through GetBlockState and ScViewFunc to ScDocFunc::FillSimple and its native operation. Port the simple branch of document and table fill with adjacent-strip expansion, live mark membership, source edge checks, hidden-cell behavior, relative formulas and existing native cell and attribute owners. Reuse native snapshots and Autofill history semantics for a single undo/redo step and refresh the active input line through the view. Cover the pinned directional regressions and real browser commands. Numerical series, the fill handle and Fill Sheets are independent features."
  Verify Steps: |-
    1. Run Calc tests for the original Sheet Fill Cells commands and their slot state using the pinned tdf54197, tdf48274, tdf94208 and grouped-sheet selections. Expect adjacent and rectangular fill, hidden-cell behavior, dependent calculation and live input-line refresh.
    2. Run focused core and browser tests for copied content and attributes, relative formulas, selection admission and history. Expect protected and matrix fragments to remain intact, and undo/redo to apply once across selected sheets.
    3. Exercise the Sheet menu and Ctrl+D in Chromium with a visible formula bar. Expect adjacent fill and the selected input line to agree, keyboard focus to return to the worksheet, and Undo to restore the original value.
    4. Run office typecheck, scoped ESLint, Prettier, JSDoc, module boundaries, file-size, runtime and source provenance, and Git diff checks. Record focused evidence.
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

Connect the native Calc directional fill commands

Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions.

## Scope

- In scope: Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions.
- Out of scope: unrelated refactors not required for "Connect the native Calc directional fill commands".

## Plan

Connect the original Fill Down, Up, Right and Left slots through GetBlockState and ScViewFunc to ScDocFunc::FillSimple and its native operation. Port the simple branch of document and table fill with adjacent-strip expansion, live mark membership, source edge checks, hidden-cell behavior, relative formulas and existing native cell and attribute owners. Reuse native snapshots and Autofill history semantics for a single undo/redo step and refresh the active input line through the view. Cover the pinned directional regressions and real browser commands. Numerical series, the fill handle and Fill Sheets are independent features.

## Verify Steps

1. Run Calc tests for the original Sheet Fill Cells commands and their slot state using the pinned tdf54197, tdf48274, tdf94208 and grouped-sheet selections. Expect adjacent and rectangular fill, hidden-cell behavior, dependent calculation and live input-line refresh.
2. Run focused core and browser tests for copied content and attributes, relative formulas, selection admission and history. Expect protected and matrix fragments to remain intact, and undo/redo to apply once across selected sheets.
3. Exercise the Sheet menu and Ctrl+D in Chromium with a visible formula bar. Expect adjacent fill and the selected input line to agree, keyboard focus to return to the worksheet, and Undo to restore the original value.
4. Run office typecheck, scoped ESLint, Prettier, JSDoc, module boundaries, file-size, runtime and source provenance, and Git diff checks. Record focused evidence.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
