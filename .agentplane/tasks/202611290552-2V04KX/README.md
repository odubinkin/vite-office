---
id: "202611290552-2V04KX"
title: "Complete Calc Detective error tracing and arrow refresh"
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
doc_updated_at: "2026-11-29T05:52:35.505Z"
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
  Findings: ""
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
