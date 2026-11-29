---
id: "202611290721-9MNN55"
title: "Connect Calc Define and Select Database Range dialogs"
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
  updated_at: "2026-11-29T07:21:39.513Z"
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
    body: "Start: connect native named database ranges and their selection and definition dialogs."
events:
  -
    type: "status"
    at: "2026-11-29T07:21:39.877Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native named database ranges and their selection and definition dialogs."
doc_version: 3
doc_updated_at: "2026-11-29T07:21:39.877Z"
doc_updated_by: "CODER"
description: "Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo."
sections:
  Summary: |-
    Connect Calc Define and Select Database Range dialogs

    Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo.
  Scope: |-
    - In scope: Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo.
    - Out of scope: unrelated refactors not required for "Connect Calc Define and Select Database Range dialogs".
  Plan: "Wire the native database range Define and Select commands. Expose the source modeless reference dialog with a private cloned collection, name and range validation, header, totals, resize, format and imported-data defaults, explicit Add/Modify/Remove, confirmation and Cancel. Commit named range snapshots and removal areas using ScDBDocFunc and ScUndoDBData, preserving native indexes, descriptor ownership and any anonymous ranges. Reuse the existing formula compiler hybrid/rebinding scope for database names and reconnect affected listeners. Project the original Select Database Range modal and typed name request through the current frame and native view marks. The scope is the represented named database range model. Imported connection providers, editing styled Excel table definitions, filter/query execution and shared-document services remain separate."
  Verify Steps: "Read pinned dbnamdlg.cxx, definedatabaserangedialog.ui, selectrange.ui, dbdocfun.cxx, undodat.cxx, cellsh2.cxx, dbfunc.cxx, preprocessing in column4.cxx and tdf119954.py. Verify both menus, defaults, range picking, draft isolation/confirmation/Cancel, case-insensitive names, re-edit and removal, formula indexes and dependency rebind, Undo/Redo, descriptor and ODS persistence, typed SelectDB and selection across sheets. Run only relevant Calc dialog, named database/formula and persistence cases with one worker. Run Office types, scoped lint/format/JSDoc, module boundaries, authored file sizes, policy routing, Calc inventory, and scoped source provenance/semantics. Do not run the full suite."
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

Connect Calc Define and Select Database Range dialogs

Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo.

## Scope

- In scope: Expose the existing Calc named database collection and formula binding through the pinned Define Database Range and Select Database Range commands. Add native dialog-local staging, modeless range selection, descriptors, index-preserving commit and database definition Undo/Redo.
- Out of scope: unrelated refactors not required for "Connect Calc Define and Select Database Range dialogs".

## Plan

Wire the native database range Define and Select commands. Expose the source modeless reference dialog with a private cloned collection, name and range validation, header, totals, resize, format and imported-data defaults, explicit Add/Modify/Remove, confirmation and Cancel. Commit named range snapshots and removal areas using ScDBDocFunc and ScUndoDBData, preserving native indexes, descriptor ownership and any anonymous ranges. Reuse the existing formula compiler hybrid/rebinding scope for database names and reconnect affected listeners. Project the original Select Database Range modal and typed name request through the current frame and native view marks. The scope is the represented named database range model. Imported connection providers, editing styled Excel table definitions, filter/query execution and shared-document services remain separate.

## Verify Steps

Read pinned dbnamdlg.cxx, definedatabaserangedialog.ui, selectrange.ui, dbdocfun.cxx, undodat.cxx, cellsh2.cxx, dbfunc.cxx, preprocessing in column4.cxx and tdf119954.py. Verify both menus, defaults, range picking, draft isolation/confirmation/Cancel, case-insensitive names, re-edit and removal, formula indexes and dependency rebind, Undo/Redo, descriptor and ODS persistence, typed SelectDB and selection across sheets. Run only relevant Calc dialog, named database/formula and persistence cases with one worker. Run Office types, scoped lint/format/JSDoc, module boundaries, authored file sizes, policy routing, Calc inventory, and scoped source provenance/semantics. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
