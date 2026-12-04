---
id: "202612040123-GM1T3K"
title: "Connect Calc whole-row commands and undo to native menus"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612040109-0YX5RV"
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T01:23:46.713Z"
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
    at: "2026-12-04T01:24:06.230Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T01:24:06.230Z"
doc_updated_by: "CODER"
description: "Expose Insert Rows Above, Insert Rows Below and Delete Rows through the native Calc menu and row-header popup. Preserve selected sheet admission, merge handling, sparse formula/reference and deleted-row undo, and command state."
sections:
  Summary: |-
    Connect Calc whole-row commands and undo to native menus

    Expose Insert Rows Above, Insert Rows Below and Delete Rows through the native Calc menu and row-header popup. Preserve selected sheet admission, merge handling, sparse formula/reference and deleted-row undo, and command state.
  Scope: "Bind native whole-row insertion above/below and deletion to ScDocFunc and the existing Sfx browser dispatcher. Use upstream Sheet menu and row-header popup resources. Integrate original selection and sheet ownership, vertical merge resizing and sparse undo documents with actual contents and reference metadata. Leave horizontal and partial-cell shift dialogs to their separate owner."
  Plan: "Implement whole-row operation, selection paths and inverse undo with sparse source references and deleted rows. Wire native slots and source-generated surfaces. Verify activated menu and popup, selection, merged rows, reference and content restoration, undo and redo."
  Verify Steps: |-
    1. Run focused Calc browser and core tests for row insertion, deletion, merge handling, undo, redo, menu placement and reference preservation.
    2. Check the pinned generated Calc UI resources and run typecheck, scoped lint and format, JSDoc, file-size, boundaries, source provenance and diff checks.
    3. Verify command scope and original undo and popup contracts in the actual implementation.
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

Connect Calc whole-row commands and undo to native menus

Expose Insert Rows Above, Insert Rows Below and Delete Rows through the native Calc menu and row-header popup. Preserve selected sheet admission, merge handling, sparse formula/reference and deleted-row undo, and command state.

## Scope

Bind native whole-row insertion above/below and deletion to ScDocFunc and the existing Sfx browser dispatcher. Use upstream Sheet menu and row-header popup resources. Integrate original selection and sheet ownership, vertical merge resizing and sparse undo documents with actual contents and reference metadata. Leave horizontal and partial-cell shift dialogs to their separate owner.

## Plan

Implement whole-row operation, selection paths and inverse undo with sparse source references and deleted rows. Wire native slots and source-generated surfaces. Verify activated menu and popup, selection, merged rows, reference and content restoration, undo and redo.

## Verify Steps

1. Run focused Calc browser and core tests for row insertion, deletion, merge handling, undo, redo, menu placement and reference preservation.
2. Check the pinned generated Calc UI resources and run typecheck, scoped lint and format, JSDoc, file-size, boundaries, source provenance and diff checks.
3. Verify command scope and original undo and popup contracts in the actual implementation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
