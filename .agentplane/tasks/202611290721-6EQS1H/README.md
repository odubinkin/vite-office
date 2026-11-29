---
id: "202611290721-6EQS1H"
title: "Connect interactive text frame insertion in Writer"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202611290708-ZE0SVE"
tags:
  - "code"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T07:21:50.505Z"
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
    at: "2026-11-29T07:21:56.273Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T07:21:56.273Z"
doc_updated_by: "CODER"
description: "Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests."
sections:
  Summary: |-
    Connect interactive text frame insertion in Writer

    Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests.
  Scope: |-
    - In scope: Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests.
    - Out of scope: unrelated refactors not required for "Connect interactive text frame insertion in Writer".
  Plan: "Bind InsertFrameInteract in the generated Insert > Frame menu. Keep the transient mode in SwEditWin and browser rectangle/anchor conversion in the DOM edit-window adapter. Insert a native paragraph frame with the dragged size, position and parallel wrap, use the native centered default and selected-table branches, and verify cancellation and one history action through focused tests."
  Verify Steps: |-
    1. Use the original Insert > Frame menu to start frame drawing. Verify preview, reverse drag, cancellation and no document mutation until a rectangle is committed.
    2. Verify anchored geometry, modifier default, complete selected table conversion and original frame identity on Undo/Redo.
    3. Run scoped Writer and Chromium tests, build, resources and static checks.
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

Connect interactive text frame insertion in Writer

Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests.

## Scope

- In scope: Expose the pinned InsertFrameInteract menu placement and edit-window drawing mode. Connect native paragraph anchored rectangle placement, cancellation, modifier default and complete table selection through one Writer frame history action. Verify actual Chromium pointer gestures and targeted native tests.
- Out of scope: unrelated refactors not required for "Connect interactive text frame insertion in Writer".

## Plan

Bind InsertFrameInteract in the generated Insert > Frame menu. Keep the transient mode in SwEditWin and browser rectangle/anchor conversion in the DOM edit-window adapter. Insert a native paragraph frame with the dragged size, position and parallel wrap, use the native centered default and selected-table branches, and verify cancellation and one history action through focused tests.

## Verify Steps

1. Use the original Insert > Frame menu to start frame drawing. Verify preview, reverse drag, cancellation and no document mutation until a rectangle is committed.
2. Verify anchored geometry, modifier default, complete selected table conversion and original frame identity on Undo/Redo.
3. Run scoped Writer and Chromium tests, build, resources and static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
