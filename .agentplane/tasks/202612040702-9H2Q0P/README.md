---
id: "202612040702-9H2Q0P"
title: "Connect Calc Fill Random Numbers with native bulk cell history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "fill"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T07:02:56.142Z"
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
    at: "2026-12-04T07:03:17.985Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T07:03:17.985Z"
doc_updated_by: "CODER"
description: "Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites."
sections:
  Summary: |-
    Connect Calc Fill Random Numbers with native bulk cell history

    Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites.
  Scope: |-
    - In scope: Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites.
    - Out of scope: unrelated refactors not required for "Connect Calc Fill Random Numbers with native bulk cell history".
  Plan: |-
    1. Map the original Random Number Generator Sfx slot, modeless reference picker, widget defaults and distribution dispatch. Bind the existing worksheet UI mechanisms for range input, three page sections, and Apply, OK and Close.
    2. Add the native bulk numeric write and matching per-column UndoSetCells action around the existing typed column SetValues. Keep the original distribution action group, column-major iteration, recalculation and represented workbook constraints.
    3. Implement the standard seeded mt19937 engine and the native dialog's ten distributions using browser-compatible numeric code. Mirror source seed, precision, min/max adjustment and parameter behavior. Record source discrepancies and distinguish reproducible seeds within this port from platform-specific C++ standard-library distribution sequences.
    4. Port both pinned Random Number Generator UI tests and exercise Apply, repeated seed, rounding, editable range selection and typed cell history. Run only relevant Calc suites and required static verification, then close this block.
  Verify Steps: "Replay fillRandomNumber.py and tdf80693_filling_cells_random_min_equal_max.py using the original modeless slot, both uniform modes, options and undo. Exercise the dialog defaults, each distribution's field state, an editable or picked range, Apply without closing, Close, repeatable custom seed, rounding and original tab/column/row fill order. Verify native bulk values restore cells, references and formatting with one history action. Run affected Calc random-fill, fill-series, numeric cell, history and worksheet reference suites with one worker. Run TypeScript, ESLint, Prettier, JSDoc, resources, dependencies, file size, provenance and whitespace. Document source findings where applicable."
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

Connect Calc Fill Random Numbers with native bulk cell history

Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites.

## Scope

- In scope: Expose the original modeless Fill Random Numbers dialog and its data range, distribution parameters, seed, rounding and actions. Reuse native Calc column writes and document history, mirror the pinned distributions and defaults, and run only affected suites.
- Out of scope: unrelated refactors not required for "Connect Calc Fill Random Numbers with native bulk cell history".

## Plan

1. Map the original Random Number Generator Sfx slot, modeless reference picker, widget defaults and distribution dispatch. Bind the existing worksheet UI mechanisms for range input, three page sections, and Apply, OK and Close.
2. Add the native bulk numeric write and matching per-column UndoSetCells action around the existing typed column SetValues. Keep the original distribution action group, column-major iteration, recalculation and represented workbook constraints.
3. Implement the standard seeded mt19937 engine and the native dialog's ten distributions using browser-compatible numeric code. Mirror source seed, precision, min/max adjustment and parameter behavior. Record source discrepancies and distinguish reproducible seeds within this port from platform-specific C++ standard-library distribution sequences.
4. Port both pinned Random Number Generator UI tests and exercise Apply, repeated seed, rounding, editable range selection and typed cell history. Run only relevant Calc suites and required static verification, then close this block.

## Verify Steps

Replay fillRandomNumber.py and tdf80693_filling_cells_random_min_equal_max.py using the original modeless slot, both uniform modes, options and undo. Exercise the dialog defaults, each distribution's field state, an editable or picked range, Apply without closing, Close, repeatable custom seed, rounding and original tab/column/row fill order. Verify native bulk values restore cells, references and formatting with one history action. Run affected Calc random-fill, fill-series, numeric cell, history and worksheet reference suites with one worker. Run TypeScript, ESLint, Prettier, JSDoc, resources, dependencies, file size, provenance and whitespace. Document source findings where applicable.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
