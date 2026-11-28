---
id: "202611281806-MZ1P5E"
title: "Connect Writer table cell protection commands and Navigator state"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify:
  - "Run affected table box format, table history, Writer shell and Navigator tests, the ODT table values test, and one focused Chromium cell protection flow. Run TypeScript, Vite build, Writer resource validation, changed-source lint and format, dependency validation and scoped provenance. No full test suite."
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T18:06:48.664Z"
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
    at: "2026-11-28T18:06:53.442Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-28T18:06:53.442Z"
doc_updated_by: "CODER"
description: "Expose the existing native box protection item and selection through Writer table shell Protect and Unset Cells Read-only commands and the Navigator table protection state and unprotect action. Reuse document table attribute undo and box format ownership, preserve ODT protection and cursor behavior, and verify only affected Writer modules and one browser flow."
sections:
  Summary: |-
    Connect Writer table cell protection commands and Navigator state

    Expose the existing native box protection item and selection through Writer table shell Protect and Unset Cells Read-only commands and the Navigator table protection state and unprotect action. Reuse document table attribute undo and box format ownership, preserve ODT protection and cursor behavior, and verify only affected Writer modules and one browser flow.
  Scope: |-
    - In scope: Expose the existing native box protection item and selection through Writer table shell Protect and Unset Cells Read-only commands and the Navigator table protection state and unprotect action. Reuse document table attribute undo and box format ownership, preserve ODT protection and cursor behavior, and verify only affected Writer modules and one browser flow.
    - Out of scope: unrelated refactors not required for "Connect Writer table cell protection commands and Navigator state".
  Plan: "Confirm the pinned document, frame shell, table shell and Navigator protection flow. Reuse the existing content protection bit, actual selection and SwUndoAttrTable. Connect Protect and Unset Cells Read-only in the table shell, and surface native protection state and table-wide unprotect in Navigator. Verify only the affected modules and one Chromium flow."
  Verify Steps: "Run affected table box format, table attribute history, Writer shell and Navigator tests and ODT table values tests. Cover selected and whole-table changes, mixed and full protection, selection admission, shell slot state, ODT persistence and Undo/Redo. Run one focused Chromium flow for table and Navigator actions. Run TypeScript, Vite build, Writer resource checks, changed-source lint and format, module boundaries and scoped provenance."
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

Connect Writer table cell protection commands and Navigator state

Expose the existing native box protection item and selection through Writer table shell Protect and Unset Cells Read-only commands and the Navigator table protection state and unprotect action. Reuse document table attribute undo and box format ownership, preserve ODT protection and cursor behavior, and verify only affected Writer modules and one browser flow.

## Scope

- In scope: Expose the existing native box protection item and selection through Writer table shell Protect and Unset Cells Read-only commands and the Navigator table protection state and unprotect action. Reuse document table attribute undo and box format ownership, preserve ODT protection and cursor behavior, and verify only affected Writer modules and one browser flow.
- Out of scope: unrelated refactors not required for "Connect Writer table cell protection commands and Navigator state".

## Plan

Confirm the pinned document, frame shell, table shell and Navigator protection flow. Reuse the existing content protection bit, actual selection and SwUndoAttrTable. Connect Protect and Unset Cells Read-only in the table shell, and surface native protection state and table-wide unprotect in Navigator. Verify only the affected modules and one Chromium flow.

## Verify Steps

Run affected table box format, table attribute history, Writer shell and Navigator tests and ODT table values tests. Cover selected and whole-table changes, mixed and full protection, selection admission, shell slot state, ODT persistence and Undo/Redo. Run one focused Chromium flow for table and Navigator actions. Run TypeScript, Vite build, Writer resource checks, changed-source lint and format, module boundaries and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
