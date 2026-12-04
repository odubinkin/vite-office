---
id: "202612040228-JG9075"
title: "Connect native Calc Insert Cells and Delete Cells dialogs"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612040211-G5XJGB"
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T02:29:12.736Z"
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
    body: "Start: connect native structural shift dialogs and typed commands."
events:
  -
    type: "status"
    at: "2026-12-04T02:29:13.395Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native structural shift dialogs and typed commands."
doc_version: 3
doc_updated_at: "2026-12-04T02:29:13.395Z"
doc_updated_by: "CODER"
description: "Expose original Insert Cell and Delete Cell menu routes, typed Flags arguments and native direction and count controls. Connect bounded shifts through the existing structural document and history owners and preserve row, column and named reference behavior."
sections:
  Summary: |-
    Connect native Calc Insert Cells and Delete Cells dialogs

    Expose original Insert Cell and Delete Cell menu routes, typed Flags arguments and native direction and count controls. Connect bounded shifts through the existing structural document and history owners and preserve row, column and named reference behavior.
  Scope: "Implement source Insert Cells and Delete Cells radio dialogs and typed Flags routes including direct down/right commands and whole row/column shortcuts. Bind partial movement admission, merges, source row/column stores, and scoped reference and contents undo through existing structural operation owners. Keep drawing-layer services and linked-range resize as separate follow-ons."
  Plan: "Map native InsertCells and DeleteCells dialog sources, slots, command dispatch, merge rules and model history. Add the source dialog state and browser presentation. Generalize structural operations to bounded perpendicular strips with original admission, merge and undo rules. Run focused native regression ports and the declared static checks."
  Verify Steps: "1. Run targeted Calc browser and model tests for original dialogs, choice and count behavior, Flags dispatch, partial cell shifts, merges, reference updates, undo and redo. 2. Verify pinned resources, Office typecheck, scoped lint, Prettier, JSDoc, file size, boundaries, provenance and diff checks. 3. Compare original command and dialog structure, default selection, validation and effect scopes with the pinned sources."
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

Connect native Calc Insert Cells and Delete Cells dialogs

Expose original Insert Cell and Delete Cell menu routes, typed Flags arguments and native direction and count controls. Connect bounded shifts through the existing structural document and history owners and preserve row, column and named reference behavior.

## Scope

Implement source Insert Cells and Delete Cells radio dialogs and typed Flags routes including direct down/right commands and whole row/column shortcuts. Bind partial movement admission, merges, source row/column stores, and scoped reference and contents undo through existing structural operation owners. Keep drawing-layer services and linked-range resize as separate follow-ons.

## Plan

Map native InsertCells and DeleteCells dialog sources, slots, command dispatch, merge rules and model history. Add the source dialog state and browser presentation. Generalize structural operations to bounded perpendicular strips with original admission, merge and undo rules. Run focused native regression ports and the declared static checks.

## Verify Steps

1. Run targeted Calc browser and model tests for original dialogs, choice and count behavior, Flags dispatch, partial cell shifts, merges, reference updates, undo and redo. 2. Verify pinned resources, Office typecheck, scoped lint, Prettier, JSDoc, file size, boundaries, provenance and diff checks. 3. Compare original command and dialog structure, default selection, validation and effect scopes with the pinned sources.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
