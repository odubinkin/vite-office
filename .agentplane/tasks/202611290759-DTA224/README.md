---
id: "202611290759-DTA224"
title: "Connect Writer frame page anchoring in dialogs and native command"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T07:59:22.583Z"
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
    body: "Start: connect the native physical page anchor in the Frame dialogs, direct dispatch and frame history."
events:
  -
    type: "status"
    at: "2026-11-29T07:59:42.456Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native physical page anchor in the Frame dialogs, direct dispatch and frame history."
doc_version: 3
doc_updated_at: "2026-11-29T07:59:42.456Z"
doc_updated_by: "CODER"
description: "Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior."
sections:
  Summary: |-
    Connect Writer frame page anchoring in dialogs and native command

    Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior.
  Scope: |-
    - In scope: Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior.
    - Out of scope: unrelated refactors not required for "Connect Writer frame page anchoring in dialogs and native command".
  Plan: "Expose the upstream Page radio and page relation maps in the shared Frame Position and Size dialog. Preserve unchanged attributes and resolve new anchors from the physical page in the shell. Connect the standalone native command while preserving ordinary Writer context-menu placement, implement page margin and mirror reference geometry, and permit existing native removal of page-bound text frames. Verify using targeted shell, layout, resource and Chromium tests."
  Verify Steps: |-
    1. Verify new page-anchored insertion, selected-frame reanchoring through both the dialog and native command, current physical page resolution, no-op dialog edits, and one-step Undo/Redo.
    2. Verify the source page relations and mirroring, removal and restoration of a page-bound frame, and real browser Frame dialog controls. Confirm the ordinary Writer anchor menu keeps its pinned placement.
    3. Run focused Writer and Chromium tests, generated resources, production build and static checks. Full suite is excluded.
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

Connect Writer frame page anchoring in dialogs and native command

Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior.

## Scope

- In scope: Complete the ordinary Writer native Frame page anchor choice, relation maps and page reference geometry. Use actual physical page context in Insert Frame and selected Properties, and expose the original direct SetAnchorToPage slot without adding a Writer popup menu item. Extend page-frame deletion admission and verify history and browser behavior.
- Out of scope: unrelated refactors not required for "Connect Writer frame page anchoring in dialogs and native command".

## Plan

Expose the upstream Page radio and page relation maps in the shared Frame Position and Size dialog. Preserve unchanged attributes and resolve new anchors from the physical page in the shell. Connect the standalone native command while preserving ordinary Writer context-menu placement, implement page margin and mirror reference geometry, and permit existing native removal of page-bound text frames. Verify using targeted shell, layout, resource and Chromium tests.

## Verify Steps

1. Verify new page-anchored insertion, selected-frame reanchoring through both the dialog and native command, current physical page resolution, no-op dialog edits, and one-step Undo/Redo.
2. Verify the source page relations and mirroring, removal and restoration of a page-bound frame, and real browser Frame dialog controls. Confirm the ordinary Writer anchor menu keeps its pinned placement.
3. Run focused Writer and Chromium tests, generated resources, production build and static checks. Full suite is excluded.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
