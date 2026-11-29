---
id: "202611290552-2V04KX"
title: "Complete Calc Detective error tracing and arrow refresh"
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
  updated_at: "2026-11-29T05:52:30.096Z"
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
    at: "2026-11-29T05:52:35.505Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T06:13:27.616Z"
doc_updated_by: "CODER"
description: "Connect Show Errors, Refresh Traces and AutoRefresh to the native ordered Detective operation list, drawing undo, document change handling, and Worker and ODS persistence. Keep the application option independent of documents and preserve drawing-only arrows without a replay list."
sections:
  Summary: |-
    Complete Calc Detective error tracing and arrow refresh

    Connect Show Errors, Refresh Traces and AutoRefresh to the native ordered Detective operation list, drawing undo, document change handling, and Worker and ODS persistence. Keep the application option independent of documents and preserve drawing-only arrows without a replay list.
  Scope: |-
    - In scope: Connect Show Errors, Refresh Traces and AutoRefresh to the native ordered Detective operation list, drawing undo, document change handling, and Worker and ODS persistence. Keep the application option independent of documents and preserve drawing-only arrows without a replay list.
    - Out of scope: unrelated refactors not required for "Complete Calc Detective error tracing and arrow refresh".
  Plan: "Port the pinned ShowError traversal and ScDetOpList document contract, including structural anchor updates and detection of stale traces. Replay recorded operations into sheet drawing pages, merge automatic drawing undo with the initiating edit, and expose the native Show Errors, Refresh and AutoRefresh slot states via ScDocFunc, ScDocShell and ScModule. Preserve ordered operations in ODS and Worker transfer. Add focused error, refresh and history coverage, update affected provenance and document suspicious source behavior. Fill mode is a separate input feature."
  Verify Steps: "Inspect the pinned detfunc, detdata, docfunc, docsh, native slot state, undo and ODS operation serialization. Run affected Calc trace, drawing, formula, undo, sheet structure, grid and ODS tests with one worker, including the upstream auditing refresh case, successful and unsuccessful error traces, replay ordering and circles, auto option and Undo/Redo, transfer and reopening. Verify Office types, scoped lint, format and JSDoc, file size, module boundaries, routing and affected Calc inventory and source provenance. Do not run the full suite."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    The error, manual refresh and automatic refresh commands follow the pinned Detective traversal, ordered document operations, drawing refresh and slot state. Automatic updates share an undo action with the triggering edits. The Calc input preference uses the native default and the platform application configuration. ODS and Worker reconstruction retain the operation order even when a recorded cell is empty. ODS retains validation circles and arrow shapes alongside replay data.

    - Command: `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/source/core/tool/{detdata,detfunc.trace,detfunc,range-formula}.test.ts src/sc/source/core/data/{listener-context,document.sheet-names}.test.ts src/sc/source/ui/view/format-boundaries.test.ts src/svl/source/undo/undo.test.ts src/sc/browser/presentation/{calc-detective-refresh,calc-detective-traces,calc-detective,calc-sheet-commands,calc-cell-clipboard}.test.tsx src/sc/source/filter/xml/{ods-sparse-export,ods-cell-notes}.test.ts`.
    - Result: pass.
    - Evidence: 106 tests in 15 files. The upstream XDocumentAuditing::testRefreshArrows flow is covered with a cross-sheet formula change and the native application toggle.
    - Scope: Error traversal, replay entries, sheet reference changes, drawing groups, shared undo, Calc input and ODS.

    - Command: `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/source/core/tool/{detdata,detfunc.trace}.test.ts src/sc/browser/controller/calc-view-controller.test.ts src/sc/browser/presentation/{calc-detective-refresh,calc-detective-traces,calc-detective,calc-sheet-commands}.test.tsx src/sc/source/filter/xml/ods-sparse-export.test.ts`.
    - Result: pass.
    - Evidence: 28 tests in 8 files after config persistence and sparse export refinements. The targeted regression checks both bounds and content traversals of operation-only cells, reopening the original replay sequence.
    - Scope: Final affected trace, browser command, structural undo and ODS paths.

    - Command: `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier, diff and JSDoc checks, `npm run check:dependencies`, `node .agentplane/policy/check-routing.mjs`, `npm run check:file-size`, `npm run inventory:parity:calc` and scoped source provenance.
    - Result: pass.
    - Evidence: 35 production and test sources passed JSDoc, Calc inventory reported zero semantic violations, and 29 affected module provenance entries passed.
    - Scope: Changed sources and Calc and shared registry evidence.

    CALC-905 through CALC-907 describe pinned edge cases preserved in the implementation. The distinct Detective fill input mode remains outside this task. No full test suite was run.
id_source: "generated"
---
## Summary

Complete Calc Detective error tracing and arrow refresh

Connect Show Errors, Refresh Traces and AutoRefresh to the native ordered Detective operation list, drawing undo, document change handling, and Worker and ODS persistence. Keep the application option independent of documents and preserve drawing-only arrows without a replay list.

## Scope

- In scope: Connect Show Errors, Refresh Traces and AutoRefresh to the native ordered Detective operation list, drawing undo, document change handling, and Worker and ODS persistence. Keep the application option independent of documents and preserve drawing-only arrows without a replay list.
- Out of scope: unrelated refactors not required for "Complete Calc Detective error tracing and arrow refresh".

## Plan

Port the pinned ShowError traversal and ScDetOpList document contract, including structural anchor updates and detection of stale traces. Replay recorded operations into sheet drawing pages, merge automatic drawing undo with the initiating edit, and expose the native Show Errors, Refresh and AutoRefresh slot states via ScDocFunc, ScDocShell and ScModule. Preserve ordered operations in ODS and Worker transfer. Add focused error, refresh and history coverage, update affected provenance and document suspicious source behavior. Fill mode is a separate input feature.

## Verify Steps

Inspect the pinned detfunc, detdata, docfunc, docsh, native slot state, undo and ODS operation serialization. Run affected Calc trace, drawing, formula, undo, sheet structure, grid and ODS tests with one worker, including the upstream auditing refresh case, successful and unsuccessful error traces, replay ordering and circles, auto option and Undo/Redo, transfer and reopening. Verify Office types, scoped lint, format and JSDoc, file size, module boundaries, routing and affected Calc inventory and source provenance. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

The error, manual refresh and automatic refresh commands follow the pinned Detective traversal, ordered document operations, drawing refresh and slot state. Automatic updates share an undo action with the triggering edits. The Calc input preference uses the native default and the platform application configuration. ODS and Worker reconstruction retain the operation order even when a recorded cell is empty. ODS retains validation circles and arrow shapes alongside replay data.

- Command: `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/source/core/tool/{detdata,detfunc.trace,detfunc,range-formula}.test.ts src/sc/source/core/data/{listener-context,document.sheet-names}.test.ts src/sc/source/ui/view/format-boundaries.test.ts src/svl/source/undo/undo.test.ts src/sc/browser/presentation/{calc-detective-refresh,calc-detective-traces,calc-detective,calc-sheet-commands,calc-cell-clipboard}.test.tsx src/sc/source/filter/xml/{ods-sparse-export,ods-cell-notes}.test.ts`.
- Result: pass.
- Evidence: 106 tests in 15 files. The upstream XDocumentAuditing::testRefreshArrows flow is covered with a cross-sheet formula change and the native application toggle.
- Scope: Error traversal, replay entries, sheet reference changes, drawing groups, shared undo, Calc input and ODS.

- Command: `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --maxWorkers 1 src/sc/source/core/tool/{detdata,detfunc.trace}.test.ts src/sc/browser/controller/calc-view-controller.test.ts src/sc/browser/presentation/{calc-detective-refresh,calc-detective-traces,calc-detective,calc-sheet-commands}.test.tsx src/sc/source/filter/xml/ods-sparse-export.test.ts`.
- Result: pass.
- Evidence: 28 tests in 8 files after config persistence and sparse export refinements. The targeted regression checks both bounds and content traversals of operation-only cells, reopening the original replay sequence.
- Scope: Final affected trace, browser command, structural undo and ODS paths.

- Command: `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier, diff and JSDoc checks, `npm run check:dependencies`, `node .agentplane/policy/check-routing.mjs`, `npm run check:file-size`, `npm run inventory:parity:calc` and scoped source provenance.
- Result: pass.
- Evidence: 35 production and test sources passed JSDoc, Calc inventory reported zero semantic violations, and 29 affected module provenance entries passed.
- Scope: Changed sources and Calc and shared registry evidence.

CALC-905 through CALC-907 describe pinned edge cases preserved in the implementation. The distinct Detective fill input mode remains outside this task. No full test suite was run.
