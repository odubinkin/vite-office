---
id: "202612040442-1RWK1F"
title: "Connect Calc consolidation dialog and native range operation"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "consolidation"
  - "data"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T04:43:06.385Z"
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
    body: "Start: connect the pinned Consolidate reference dialog and operation to existing document state."
events:
  -
    type: "status"
    at: "2026-12-04T04:43:07.115Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the pinned Consolidate reference dialog and operation to existing document state."
doc_version: 3
doc_updated_at: "2026-12-04T05:01:42.538Z"
doc_updated_by: "CODER"
description: "Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only."
sections:
  Summary: |-
    Connect Calc consolidation dialog and native range operation

    Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.
  Scope: |-
    - In scope: Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.
    - Out of scope: unrelated refactors not required for "Connect Calc consolidation dialog and native range operation".
  Plan: "Port the original ScConsolidateDlg reference workflow and typed consolidation item using the current Calc reference controller and ScConsolidateParam document state. Implement ScConsData and the ScDocShell consolidation transaction, using native subtotal, range, formula, outline, protection and undo owners. Cover positional and header matching, existing saved data, linked source formulas, history and source regression scenarios. Run only related Calc tests and scoped deterministic checks."
  Verify Steps: "Port pinned Calc consolidation UI tests for source and destination range selection, previewed options, execution, reopening and Undo. Verify positional and labeled summaries, dynamic linked values and row outlines, validation and existing ODS settings. Run targeted consolidation, ODS what-if, subtotal, reference dialog, document outline and undo suites. Check typecheck, scoped lint, format, JSDoc, Calc resources and registry provenance, dependencies, file size and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    Calc Data Consolidate opens the original modeless dialog. It offers the pinned function order, editable range references, global and database names, multiselection removal, label headings and the option to link source data. Grid references use the existing worksheet selection owner. The native execution slot consumes a copy of ScConsolidateParam and retains the accepted settings in the document.

    ScConsData resolves headings in first appearance order and accumulates the represented values through ScFunctionData. Linked output inserts absolute source formulas, relative summary formula ranges and collapsed outline rows. The shell preserves the original output database range adjustment and the consolidation action restores affected cells, row state, outlines and formulas. Redo executes the source parameters again.

    The pinned consolidate.ods UI test covers named ranges, repeated execution and cancellation. The tdf77509 test replays the original BIFF8 cell inputs and Undo using a native Calc worksheet. Linked dependency and row history, independent grid reference fields, validation, product and variance have additional coverage.

    CALC-1032 through CALC-1035 record rejected links retaining settings, the swapped undo bounds, literal separators in Consolidate-only helpers and the existing ODS import token-count behavior. CALC-1035 is also exercised by the original fixture's quoted sheet names. The reference dialog uses the browser-hosted Calc sheet surface. The native range-boundary preflight prevents partial writes when the output would exceed the sheet.

    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-consolidation ods-what-if ods-subtotal-autosum rangeutl document.rows calc-outline calc-print-areas calc-database-range calc-status-bar calc-advanced-filter calc-sort-lists calc-fill-series global2`. Result pass. 162 tests across 14 Calc suites in `output/calc-next/consolidation-final-tests.log`.
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-consolidation calc-print-areas calc-database-range calc-advanced-filter calc-function-wizard calc-options`. Result pass. Rechecks the final shared reference controller through both existing and new UI entry points in `output/calc-next/consolidation-final-reference-tests.log`.
    - Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
    - Command `tsx output/calc-next/consolidation-provenance.ts`. Result pass. Two capability records, 116 resolved evidence markers and 17 runtime modules with zero semantic violations.
id_source: "generated"
---
## Summary

Connect Calc consolidation dialog and native range operation

Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.

## Scope

- In scope: Expose the existing ODS-backed ScConsolidateParam through the original Data Consolidate reference dialog. Port ScConsData, ScDocShell execution and the native transaction and history needed for positional and label-based summaries and linked sources. Verify pinned UI cases and targeted Calc suites only.
- Out of scope: unrelated refactors not required for "Connect Calc consolidation dialog and native range operation".

## Plan

Port the original ScConsolidateDlg reference workflow and typed consolidation item using the current Calc reference controller and ScConsolidateParam document state. Implement ScConsData and the ScDocShell consolidation transaction, using native subtotal, range, formula, outline, protection and undo owners. Cover positional and header matching, existing saved data, linked source formulas, history and source regression scenarios. Run only related Calc tests and scoped deterministic checks.

## Verify Steps

Port pinned Calc consolidation UI tests for source and destination range selection, previewed options, execution, reopening and Undo. Verify positional and labeled summaries, dynamic linked values and row outlines, validation and existing ODS settings. Run targeted consolidation, ODS what-if, subtotal, reference dialog, document outline and undo suites. Check typecheck, scoped lint, format, JSDoc, Calc resources and registry provenance, dependencies, file size and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

Calc Data Consolidate opens the original modeless dialog. It offers the pinned function order, editable range references, global and database names, multiselection removal, label headings and the option to link source data. Grid references use the existing worksheet selection owner. The native execution slot consumes a copy of ScConsolidateParam and retains the accepted settings in the document.

ScConsData resolves headings in first appearance order and accumulates the represented values through ScFunctionData. Linked output inserts absolute source formulas, relative summary formula ranges and collapsed outline rows. The shell preserves the original output database range adjustment and the consolidation action restores affected cells, row state, outlines and formulas. Redo executes the source parameters again.

The pinned consolidate.ods UI test covers named ranges, repeated execution and cancellation. The tdf77509 test replays the original BIFF8 cell inputs and Undo using a native Calc worksheet. Linked dependency and row history, independent grid reference fields, validation, product and variance have additional coverage.

CALC-1032 through CALC-1035 record rejected links retaining settings, the swapped undo bounds, literal separators in Consolidate-only helpers and the existing ODS import token-count behavior. CALC-1035 is also exercised by the original fixture's quoted sheet names. The reference dialog uses the browser-hosted Calc sheet surface. The native range-boundary preflight prevents partial writes when the output would exceed the sheet.

- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-consolidation ods-what-if ods-subtotal-autosum rangeutl document.rows calc-outline calc-print-areas calc-database-range calc-status-bar calc-advanced-filter calc-sort-lists calc-fill-series global2`. Result pass. 162 tests across 14 Calc suites in `output/calc-next/consolidation-final-tests.log`.
- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-consolidation calc-print-areas calc-database-range calc-advanced-filter calc-function-wizard calc-options`. Result pass. Rechecks the final shared reference controller through both existing and new UI entry points in `output/calc-next/consolidation-final-reference-tests.log`.
- Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
- Command `tsx output/calc-next/consolidation-provenance.ts`. Result pass. Two capability records, 116 resolved evidence markers and 17 runtime modules with zero semantic violations.
