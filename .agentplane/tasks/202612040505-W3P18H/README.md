---
id: "202612040505-W3P18H"
title: "Connect Calc Data Form worksheet record editing"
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
  - "data-form"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T05:05:17.781Z"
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
    body: "Start: connect the original Calc Data Form UI to native worksheet record access and history."
events:
  -
    type: "status"
    at: "2026-12-04T05:05:19.201Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Calc Data Form UI to native worksheet record access and history."
doc_version: 3
doc_updated_at: "2026-12-04T05:05:19.201Z"
doc_updated_by: "CODER"
description: "Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites."
sections:
  Summary: |-
    Connect Calc Data Form worksheet record editing

    Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.
  Scope: |-
    - In scope: Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.
    - Out of scope: unrelated refactors not required for "Connect Calc Data Form worksheet record editing".
  Plan: "Port the native ScDataFormDlg and SID_DATA_FORM lifecycle. Use the original worksheet string getter, range detection and row mutation owners, preserve the source scroll, record editing, deletion and history state transitions, and expose native browser controls in the existing Calc modal host. Document verified suspected upstream issues and preserve their behavior. Reuse the shared scalar getter in existing consolidation and merge paths."
  Verify Steps: "Port the pinned blank-sheet A1:A10 Data Form dialog UI test. Verify explicit and cursor-discovered ranges, hidden columns, field editing, record scrolling, New, Previous, Next, Restore, Delete, and native Undo and Redo outcomes. Run affected Calc suites for Data Form, scalar input, row deletion, consolidation, worksheet dialogs and clipboard undo. Verify typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace."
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

Connect Calc Data Form worksheet record editing

Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.

## Scope

- In scope: Expose the pinned ScDataFormDlg through the Data menu and existing native worksheet scalar and row owners. Implement the original range inference, record navigation, New and Restore, deletion and history contracts. Port the pinned Data Form UITest and test only affected Calc suites.
- Out of scope: unrelated refactors not required for "Connect Calc Data Form worksheet record editing".

## Plan

Port the native ScDataFormDlg and SID_DATA_FORM lifecycle. Use the original worksheet string getter, range detection and row mutation owners, preserve the source scroll, record editing, deletion and history state transitions, and expose native browser controls in the existing Calc modal host. Document verified suspected upstream issues and preserve their behavior. Reuse the shared scalar getter in existing consolidation and merge paths.

## Verify Steps

Port the pinned blank-sheet A1:A10 Data Form dialog UI test. Verify explicit and cursor-discovered ranges, hidden columns, field editing, record scrolling, New, Previous, Next, Restore, Delete, and native Undo and Redo outcomes. Run affected Calc suites for Data Form, scalar input, row deletion, consolidation, worksheet dialogs and clipboard undo. Verify typecheck, scoped lint, format, JSDoc, Calc resources, module boundaries, size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
