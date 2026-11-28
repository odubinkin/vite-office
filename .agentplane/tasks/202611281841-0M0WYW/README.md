---
id: "202611281841-0M0WYW"
title: "Connect Calc comment insertion and inline caption editing"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-28T18:41:11.913Z"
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
    at: "2026-11-28T18:41:12.532Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-28T18:41:12.532Z"
doc_updated_by: "CODER"
description: "Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them."
sections:
  Summary: |-
    Connect Calc comment insertion and inline caption editing

    Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them.
  Scope: |-
    - In scope: Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them.
    - Out of scope: unrelated refactors not required for "Connect Calc comment insertion and inline caption editing".
  Plan: "Port typed note replacement and native caption edit completion, bind Insert/Edit Comment to an in-grid editing session, and verify menu, rich values, Undo/Redo, protection, and ODS using focused modules."
  Verify Steps: |-
    Trace pinned cell shell, FuText and ReplaceNoteTextOperation.
    Run only affected Calc note and editing tests with one worker. Cover menus, in-grid editor exit, empty notes, typed arguments, protected cells, Undo/Redo, rich-caption retention and ODS reopen.
    Verify Office types and scoped lint, format, JSDoc, provenance, inventory and routing checks.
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

Connect Calc comment insertion and inline caption editing

Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them.

## Scope

- In scope: Bind InsertAnnotation and EditAnnotation to the native grid caption editor and typed ReplaceNote path. Share actual note ownership, editability, stamp, drawing-independent undo snapshots, existing menu placements and resilient browser focus. Preserve existing rich caption text values and comment metadata where the native edit path retains them.
- Out of scope: unrelated refactors not required for "Connect Calc comment insertion and inline caption editing".

## Plan

Port typed note replacement and native caption edit completion, bind Insert/Edit Comment to an in-grid editing session, and verify menu, rich values, Undo/Redo, protection, and ODS using focused modules.

## Verify Steps

Trace pinned cell shell, FuText and ReplaceNoteTextOperation.
Run only affected Calc note and editing tests with one worker. Cover menus, in-grid editor exit, empty notes, typed arguments, protected cells, Undo/Redo, rich-caption retention and ODS reopen.
Verify Office types and scoped lint, format, JSDoc, provenance, inventory and routing checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
