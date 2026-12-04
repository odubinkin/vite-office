---
id: "202612040516-3Y742J"
title: "Connect Calc Duplicate Records dialog and native range actions"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "data"
  - "duplicates"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:16:17.830Z"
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
    body: "Start: connect the original Duplicate Records options and native range actions."
events:
  -
    type: "status"
    at: "2026-12-04T05:16:18.817Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Duplicate Records options and native range actions."
doc_version: 3
doc_updated_at: "2026-12-04T05:29:52.177Z"
doc_updated_by: "CODER"
description: "Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules."
sections:
  Summary: |-
    Connect Calc Duplicate Records dialog and native range actions

    Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.
  Scope: |-
    - In scope: Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.
    - Out of scope: unrelated refactors not required for "Connect Calc Duplicate Records dialog and native range actions".
  Plan: "Port the pinned Duplicate Records dialog and command with original selection discovery, application option defaults and persistence, field checklist, native mixed cell data, typed request arguments, and Select and Remove actions. Reuse existing marked view and cell shift history owners. Preserve and document demonstrated upstream issues. Use browser-native form controls and the shared Calc modal host."
  Verify Steps: "Port tdf85976 using its original ODS and checked fields. Verify native defaults and cancel persistence, typed request ranges and options, typed cell equality, empty and error distinctions, row and column selection and removal, grouped undo, source range discovery and no-data warning. Run targeted Calc database ranges, cell shifts, selection and relevant shared dialog suites only. Check typecheck, scoped lint, format, JSDoc, resources, module boundaries, size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    Calc Handle Duplicate Records uses the original Data menu placement, row and column comparison, header list, field checklist, select and remove actions and no-data warning. The existing worksheet selection owner handles native clipping, cursor expansion and marked duplicates. The options are retained through the original application property group on OK and Cancel, with the native database range overriding the initial header value.

    The native range conversion provides double, string and void worksheet values. Comparison keeps the first matching record, treats numeric and string cells separately, and keeps blank cells distinct from formula errors. Removals group the original cell shifts in a single native action. Typed Sfx items and UNO URL properties use the pinned command's parameter identities.

    The original tdf85976 ODS passes the upstream dialog assertions and keeps iris records 1, 51 and 101. Additional tests cover numeric and text comparison, distinct formula errors, column shifts, application option lifetime, warning dismissal and the original cross-sheet typed request. CALC-1040 through CALC-1042 document preserved source behavior. The browser modal retains the shared disabled Help control.

    - Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
    - Command `tsx output/calc-next/duplicates-provenance.ts`. Result pass. One capability record, 45 markers and 14 runtime modules with zero semantic violations.
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-duplicate-records calc-data-form calc-consolidation calc-database-range calc-advanced-filter calc-cell-shift-dialog calc-column-edit selection-pattern cellvalue document.rows calc-sort-lists ui-resources`. Result 78 passed across 15 related suites. The command started before the final no-data warning Escape handler. Its warning Escape assertion failed against the earlier dialog transform. Evidence in `output/calc-next/duplicates-final-tests.log`.
    - Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-duplicate-records`. Result pass, all 7 scenarios on the final dialog, including Escape. Combined verification covers 79 distinct passing tests. Evidence in `output/calc-next/duplicates-final-dialog-tests.log`.
id_source: "generated"
---
## Summary

Connect Calc Duplicate Records dialog and native range actions

Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.

## Scope

- In scope: Expose the pinned Handle Duplicate Records dialog with native typed record comparisons, selection and undoable cell shifts. Use existing database range discovery and application configuration owners. Port tdf85976 and verify only affected Calc modules.
- Out of scope: unrelated refactors not required for "Connect Calc Duplicate Records dialog and native range actions".

## Plan

Port the pinned Duplicate Records dialog and command with original selection discovery, application option defaults and persistence, field checklist, native mixed cell data, typed request arguments, and Select and Remove actions. Reuse existing marked view and cell shift history owners. Preserve and document demonstrated upstream issues. Use browser-native form controls and the shared Calc modal host.

## Verify Steps

Port tdf85976 using its original ODS and checked fields. Verify native defaults and cancel persistence, typed request ranges and options, typed cell equality, empty and error distinctions, row and column selection and removal, grouped undo, source range discovery and no-data warning. Run targeted Calc database ranges, cell shifts, selection and relevant shared dialog suites only. Check typecheck, scoped lint, format, JSDoc, resources, module boundaries, size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

Calc Handle Duplicate Records uses the original Data menu placement, row and column comparison, header list, field checklist, select and remove actions and no-data warning. The existing worksheet selection owner handles native clipping, cursor expansion and marked duplicates. The options are retained through the original application property group on OK and Cancel, with the native database range overriding the initial header value.

The native range conversion provides double, string and void worksheet values. Comparison keeps the first matching record, treats numeric and string cells separately, and keeps blank cells distinct from formula errors. Removals group the original cell shifts in a single native action. Typed Sfx items and UNO URL properties use the pinned command's parameter identities.

The original tdf85976 ODS passes the upstream dialog assertions and keeps iris records 1, 51 and 101. Additional tests cover numeric and text comparison, distinct formula errors, column shifts, application option lifetime, warning dismissal and the original cross-sheet typed request. CALC-1040 through CALC-1042 document preserved source behavior. The browser modal retains the shared disabled Help control.

- Commands `npm run typecheck`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:calc-resources`, scoped ESLint, Prettier, JSDoc and `git diff --check`. Result pass.
- Command `tsx output/calc-next/duplicates-provenance.ts`. Result pass. One capability record, 45 markers and 14 runtime modules with zero semantic violations.
- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-duplicate-records calc-data-form calc-consolidation calc-database-range calc-advanced-filter calc-cell-shift-dialog calc-column-edit selection-pattern cellvalue document.rows calc-sort-lists ui-resources`. Result 78 passed across 15 related suites. The command started before the final no-data warning Escape handler. Its warning Escape assertion failed against the earlier dialog transform. Evidence in `output/calc-next/duplicates-final-tests.log`.
- Command `vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose calc-duplicate-records`. Result pass, all 7 scenarios on the final dialog, including Escape. Combined verification covers 79 distinct passing tests. Evidence in `output/calc-next/duplicates-final-dialog-tests.log`.
