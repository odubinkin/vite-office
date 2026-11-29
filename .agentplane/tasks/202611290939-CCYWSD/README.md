---
id: "202611290939-CCYWSD"
title: "Connect Calc data bar and icon set commands and settings"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "conditional-format"
  - "ui"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T09:39:26.226Z"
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
    at: "2026-11-29T09:39:33.729Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T09:49:09.352Z"
doc_updated_by: "CODER"
description: "Expose the native conditional format slots and data bar options dialog, using existing thresholds and persisted rule owners. Port affected upstream UI tests."
sections:
  Summary: |-
    Connect Calc data bar and icon set commands and settings

    Expose the native conditional format slots and data bar options dialog, using existing thresholds and persisted rule owners. Port affected upstream UI tests.
  Scope: "Calc native Data Bar and Icon Set conditional-format dialog slots, native threshold page behavior, and the data bar subsidiary Options dialog with length, axis, positive and negative colors, fill style and value display. Reuse existing model, persistence and history. Include affected UI/core tests, registry and pinned source observations if found."
  Plan: "Use pinned cell shell routing and conditional-format entries. Port data bar options using native thresholds and appearance values. Expose editor from original native slots and preserve existing document history and persistence. Port affected upstream scenarios."
  Verify Steps: "Port original tdf105351 data bar options and iconSet UI workflows through real UNO dispatch. Verify settings acceptance and cancel, live model, Undo/Redo and original ODS roundtrip. Run affected conditional-format and ODS tests with one worker plus Office typecheck, scoped ESLint, Prettier, JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    The direct Data Bar and Icon Set UNO commands open the original All Cells editor with the corresponding rule type. The icon set choice rebuilds the native threshold rows and uses the existing bitmaps for previews. More Options opens the original Data Bar entry, colors, axis, lengths, and visibility groups as a subsidiary dialog. The workbook formatter interprets numeric values, and the original warning closes independently of the options editor. Cancel discards the subsidiary draft, and the original conditional-format operation owns accepted rule history.

    Adapted the pinned tdf105351 and iconSet UI tests. The 4 Gray Arrows test checks the native internal enum, which the pinned UNO projection maps to public value 11. Existing CALC-839 and CALC-844 document native data-bar equality and icon editor resets. Parameterized quick-apply galleries and the overlap prompt are outside these direct-dialog changes. Only affected modules ran with one worker.

    - Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-conditional-format,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-data-bars,ods-icon-sets,ods-statistical-conditions,ods-legacy-conditions}.test.ts src/sc/source/core/data/{fillinfo,conditio.entry,conditional-copy}.test.ts src/sc/source/filter/oox/condformatbuffer.colorscale.test.ts
      Result: pass. Evidence: 63 tests in 10 files. Scope: direct browser workflows, staged options, warning, Undo/Redo, conditional rule behavior and affected ODS and XLSX readers.
    - Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint and Prettier, JSDoc, source provenance and semantics, git diff --check.
      Result: pass. Evidence: 7 authored sources passed scoped JSDoc, 6 runtime owners passed provenance and the Calc inventory reported zero semantic violations.
id_source: "generated"
---
## Summary

Connect Calc data bar and icon set commands and settings

Expose the native conditional format slots and data bar options dialog, using existing thresholds and persisted rule owners. Port affected upstream UI tests.

## Scope

Calc native Data Bar and Icon Set conditional-format dialog slots, native threshold page behavior, and the data bar subsidiary Options dialog with length, axis, positive and negative colors, fill style and value display. Reuse existing model, persistence and history. Include affected UI/core tests, registry and pinned source observations if found.

## Plan

Use pinned cell shell routing and conditional-format entries. Port data bar options using native thresholds and appearance values. Expose editor from original native slots and preserve existing document history and persistence. Port affected upstream scenarios.

## Verify Steps

Port original tdf105351 data bar options and iconSet UI workflows through real UNO dispatch. Verify settings acceptance and cancel, live model, Undo/Redo and original ODS roundtrip. Run affected conditional-format and ODS tests with one worker plus Office typecheck, scoped ESLint, Prettier, JSDoc, dependencies, file size, routing, Calc inventory and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

The direct Data Bar and Icon Set UNO commands open the original All Cells editor with the corresponding rule type. The icon set choice rebuilds the native threshold rows and uses the existing bitmaps for previews. More Options opens the original Data Bar entry, colors, axis, lengths, and visibility groups as a subsidiary dialog. The workbook formatter interprets numeric values, and the original warning closes independently of the options editor. Cancel discards the subsidiary draft, and the original conditional-format operation owns accepted rule history.

Adapted the pinned tdf105351 and iconSet UI tests. The 4 Gray Arrows test checks the native internal enum, which the pinned UNO projection maps to public value 11. Existing CALC-839 and CALC-844 document native data-bar equality and icon editor resets. Parameterized quick-apply galleries and the overlap prompt are outside these direct-dialog changes. Only affected modules ran with one worker.

- Command: vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-conditional-format,calc-workbench}.test.tsx src/sc/source/filter/xml/{ods-data-bars,ods-icon-sets,ods-statistical-conditions,ods-legacy-conditions}.test.ts src/sc/source/core/data/{fillinfo,conditio.entry,conditional-copy}.test.ts src/sc/source/filter/oox/condformatbuffer.colorscale.test.ts
  Result: pass. Evidence: 63 tests in 10 files. Scope: direct browser workflows, staged options, warning, Undo/Redo, conditional rule behavior and affected ODS and XLSX readers.
- Command: npm run typecheck --workspace @vite-office/office, npm run check:dependencies, npm run check:file-size, node .agentplane/policy/check-routing.mjs, npm run inventory:parity:calc, scoped ESLint and Prettier, JSDoc, source provenance and semantics, git diff --check.
  Result: pass. Evidence: 7 authored sources passed scoped JSDoc, 6 runtime owners passed provenance and the Calc inventory reported zero semantic violations.
