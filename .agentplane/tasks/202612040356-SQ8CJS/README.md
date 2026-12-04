---
id: "202612040356-SQ8CJS"
title: "Connect Calc Fill Series dialog and native sequence operations"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on:
  - "202612040337-BZQ6YH"
tags:
  - "calc"
  - "dialog"
  - "fill"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T03:56:40.182Z"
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
    body: "Start: connect the native Fill Series menu, dialog, table branches and original fill history."
events:
  -
    type: "status"
    at: "2026-12-04T03:56:48.264Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Fill Series menu, dialog, table branches and original fill history."
doc_version: 3
doc_updated_at: "2026-12-04T04:24:50.662Z"
doc_updated_by: "CODER"
description: "Connect the source Fill Series slot, dialog, sequence options and typed request to the existing Calc fill cell, format and history owners."
sections:
  Summary: |-
    Connect Calc Fill Series dialog and native sequence operations

    Connect the source Fill Series slot, dialog, sequence options and typed request to the existing Calc fill cell, format and history owners.
  Scope: "Connect the original Fill Series menu command, typed Sfx arguments and ScFillSeriesDlg, including direction, linear, growth, date and AutoFill choices. Extend the native table fill operation for iterations, formatted start and end values, limits, filters, matrix and protection checks. Reuse the workbook and view selection, formula, pattern and history owners. Keep existing application save and open behavior."
  Plan: "Trace the pinned Fill Series resource, native command, formatter, table algorithm and undo. Connect matching options and defaults, reuse existing fill services and implement missing native series branches. Port relevant upstream UI and core cases and document any preserved upstream anomalies."
  Verify Steps: "1. Run targeted Fill Series UI and core regressions for original menu, typed arguments, options, defaults, dates, limits, selected sheets, filters and history. 2. Rerun affected directional fill, reference, date formatter and command resource suites. 3. Check typecheck, scoped lint, Prettier, JSDoc, UI resources, module boundaries, source size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the task implementation commit to remove the source Series command and dialog route and its table algorithm. Existing directional fill and clipboard commands remain usable without a data migration."
  Findings: |-
    The original Fill Series Sfx slot uses the workbook selection, source dialog fields, typed string arguments and localized number formatter. Direction, Series Type, Time Unit and value inputs follow the pinned modal. Invalid input produces the original warning, and a missing start or increment can be calculated from the supplied end value.

    The worksheet uses the original FillSeriesOperation, including selection checks, the trimmed source edge, marked-sheet dispatch and bounded document snapshots. The table supports linear, growth, date and AutoFill for the represented values, formulas and built-in calendar lists. The existing Autofill action owns undo, redo and repeat. Series honors hidden rows and columns and uses the source format and destination limit. Contiguous numerical fills use the native column bulk stores. Formula listeners and summaries are refreshed using real broadcast and selection owners.

    The complete-column tdf46138 fixture reproduced a performance bottleneck in the browser's selection script-format queries. The source-oriented block traversal now borrows typed data and avoids formatting plain General integers individually. The status aggregate uses the native cell blocks and visible runs. The complete-column fixture verifies the last generated cell and Undo, and the related font, character and status suites cover the consuming views.

    CALC-1028 records enabled dialog admission followed by no change for filtered selections. CALC-1029 records the repeated-first-date zero-step branch. Both source behaviors are covered by preserving tests. The source tdf127113 and tdf46138 scenarios are ported. Custom sort-list ownership and its tdf79983 fixture are the remaining AutoFill dependency. Desktop drawing, sparkline and merged-cell pattern extensions retain independent owners.

    - Targeted verification passed 139 distinct cases in 20 Calc suites. The main 19-suite run passed 124 tests; the final deductions include 10 Fill Series regressions and the font-family and conditional-format suites. The whole-column test fills and undoes all 1,048,576 rows using the original unlimited field and native block writes.
    - Static verification passed typecheck, Calc resource generation checks, ESLint, Prettier, JSDoc, authored file size, dependency boundaries and whitespace. The scoped registry checks resolve 65 markers in 24 runtime records with zero semantic violations.
    - Evidence is recorded in `output/calc-next/fillseries-final-tests.log`, `output/calc-next/fillseries-final-focused.log`, `output/calc-next/fillseries-final-script-tests.log` and `output/calc-next/fillseries-upstream-graph.log`. Only affected tests ran.
id_source: "generated"
---
## Summary

Connect Calc Fill Series dialog and native sequence operations

Connect the source Fill Series slot, dialog, sequence options and typed request to the existing Calc fill cell, format and history owners.

## Scope

Connect the original Fill Series menu command, typed Sfx arguments and ScFillSeriesDlg, including direction, linear, growth, date and AutoFill choices. Extend the native table fill operation for iterations, formatted start and end values, limits, filters, matrix and protection checks. Reuse the workbook and view selection, formula, pattern and history owners. Keep existing application save and open behavior.

## Plan

Trace the pinned Fill Series resource, native command, formatter, table algorithm and undo. Connect matching options and defaults, reuse existing fill services and implement missing native series branches. Port relevant upstream UI and core cases and document any preserved upstream anomalies.

## Verify Steps

1. Run targeted Fill Series UI and core regressions for original menu, typed arguments, options, defaults, dates, limits, selected sheets, filters and history. 2. Rerun affected directional fill, reference, date formatter and command resource suites. 3. Check typecheck, scoped lint, Prettier, JSDoc, UI resources, module boundaries, source size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the task implementation commit to remove the source Series command and dialog route and its table algorithm. Existing directional fill and clipboard commands remain usable without a data migration.

## Findings

The original Fill Series Sfx slot uses the workbook selection, source dialog fields, typed string arguments and localized number formatter. Direction, Series Type, Time Unit and value inputs follow the pinned modal. Invalid input produces the original warning, and a missing start or increment can be calculated from the supplied end value.

The worksheet uses the original FillSeriesOperation, including selection checks, the trimmed source edge, marked-sheet dispatch and bounded document snapshots. The table supports linear, growth, date and AutoFill for the represented values, formulas and built-in calendar lists. The existing Autofill action owns undo, redo and repeat. Series honors hidden rows and columns and uses the source format and destination limit. Contiguous numerical fills use the native column bulk stores. Formula listeners and summaries are refreshed using real broadcast and selection owners.

The complete-column tdf46138 fixture reproduced a performance bottleneck in the browser's selection script-format queries. The source-oriented block traversal now borrows typed data and avoids formatting plain General integers individually. The status aggregate uses the native cell blocks and visible runs. The complete-column fixture verifies the last generated cell and Undo, and the related font, character and status suites cover the consuming views.

CALC-1028 records enabled dialog admission followed by no change for filtered selections. CALC-1029 records the repeated-first-date zero-step branch. Both source behaviors are covered by preserving tests. The source tdf127113 and tdf46138 scenarios are ported. Custom sort-list ownership and its tdf79983 fixture are the remaining AutoFill dependency. Desktop drawing, sparkline and merged-cell pattern extensions retain independent owners.

- Targeted verification passed 139 distinct cases in 20 Calc suites. The main 19-suite run passed 124 tests; the final deductions include 10 Fill Series regressions and the font-family and conditional-format suites. The whole-column test fills and undoes all 1,048,576 rows using the original unlimited field and native block writes.
- Static verification passed typecheck, Calc resource generation checks, ESLint, Prettier, JSDoc, authored file size, dependency boundaries and whitespace. The scoped registry checks resolve 65 markers in 24 runtime records with zero semantic violations.
- Evidence is recorded in `output/calc-next/fillseries-final-tests.log`, `output/calc-next/fillseries-final-focused.log`, `output/calc-next/fillseries-final-script-tests.log` and `output/calc-next/fillseries-upstream-graph.log`. Only affected tests ran.
