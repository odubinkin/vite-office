---
id: "202611290500-QBE5WW"
title: "Connect Calc Validity rule dialog and marked-cell application"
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
  updated_at: "2026-11-29T05:00:13.879Z"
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
    body: "Start: expose native Calc validation rule authoring through the existing selected-cell attributes."
events:
  -
    type: "status"
    at: "2026-11-29T05:00:14.238Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: expose native Calc validation rule authoring through the existing selected-cell attributes."
doc_version: 3
doc_updated_at: "2026-11-29T05:00:14.238Z"
doc_updated_by: "CODER"
description: "Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope."
sections:
  Summary: |-
    Connect Calc Validity rule dialog and marked-cell application

    Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope.
  Scope: |-
    - In scope: Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope.
    - Out of scope: unrelated refactors not required for "Connect Calc Validity rule dialog and marked-cell application".
  Plan: "Port the native validation dialog item contract and source transformations in cellsh2, validate, and viewfun2. Register the two source commands and three dialog pages with existing picker, style, focus and dialog services. Apply the rule through document-owned validation and native attribute history. Verify affected dialog, selection, grid and ODS paths with one worker, plus scoped static and provenance checks."
  Verify Steps: |-
    Trace pinned ScCellShell, ScValidationDlg pages, ScViewFunc::SetValidation, and validation UI tests.
    Run only affected Calc validation dialog, selection, history and ODS tests with one worker. Cover initial values, literal/date/time transforms, current-rule reopen, reference picking, messages, cancel, selected ranges, undo and ODS.
    Run Office typecheck, scoped lint, format and JSDoc, Calc inventory and provenance, file size, module boundaries and routing checks.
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

Connect Calc Validity rule dialog and marked-cell application

Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope.

## Scope

- In scope: Expose native Validity and Current Validation commands, original Criteria, Input Help and Error Alert pages, range picking, document-owned rule definitions, and native undoable application on the marked cells. Keep entry alert execution in its distinct input-handler scope.
- Out of scope: unrelated refactors not required for "Connect Calc Validity rule dialog and marked-cell application".

## Plan

Port the native validation dialog item contract and source transformations in cellsh2, validate, and viewfun2. Register the two source commands and three dialog pages with existing picker, style, focus and dialog services. Apply the rule through document-owned validation and native attribute history. Verify affected dialog, selection, grid and ODS paths with one worker, plus scoped static and provenance checks.

## Verify Steps

Trace pinned ScCellShell, ScValidationDlg pages, ScViewFunc::SetValidation, and validation UI tests.
Run only affected Calc validation dialog, selection, history and ODS tests with one worker. Cover initial values, literal/date/time transforms, current-rule reopen, reference picking, messages, cancel, selected ranges, undo and ODS.
Run Office typecheck, scoped lint, format and JSDoc, Calc inventory and provenance, file size, module boundaries and routing checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
