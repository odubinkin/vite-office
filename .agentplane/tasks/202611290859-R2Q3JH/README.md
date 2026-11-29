---
id: "202611290859-R2Q3JH"
title: "Connect Writer paragraph and list styles to the Styles sidebar"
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
  updated_at: "2026-11-29T08:59:26.081Z"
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
    body: "Start: connect DesignerDialog and original paragraph, frame and list-style family state to the Styles sidebar."
events:
  -
    type: "status"
    at: "2026-11-29T08:59:30.922Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect DesignerDialog and original paragraph, frame and list-style family state to the Styles sidebar."
doc_version: 3
doc_updated_at: "2026-11-29T08:59:30.922Z"
doc_updated_by: "CODER"
description: "Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior."
sections:
  Summary: |-
    Connect Writer paragraph and list styles to the Styles sidebar

    Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior.
  Scope: |-
    - In scope: Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior.
    - Out of scope: unrelated refactors not required for "Connect Writer paragraph and list styles to the Styles sidebar".
  Plan: "Restore the pinned DesignerDialog and ViewSidebarStyles menu commands and route sidebar state through the existing owner. Generalize the Styles list to the represented paragraph, frame and numbering families and reuse native pool and style state. Route named list styles through the existing core list mechanisms. Verify ordinary browser entry, menu behavior and document history/filter state."
  Verify Steps: |-
    1. Verify native Open Styles commands in both original menus, with first activation, repeated activation, dock closure, and retained sidebar selection. Exercise all represented families from the dock.
    2. Verify paragraph and named numbering style dispatch, number-off, family selection state, protected/read-only admission, list identity, Undo/Redo, and ODT/Worker persistence where applicable.
    3. Run focused Writer, shared sidebar, resource, and Chromium tests and production/static checks. Exclude the full suite.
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

Connect Writer paragraph and list styles to the Styles sidebar

Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior.

## Scope

- In scope: Expose original Manage Styles entry points and the existing paragraph and numbering style mechanisms through native style family state, applying list styles on the actual document and preserving the shared sidebar activation behavior.
- Out of scope: unrelated refactors not required for "Connect Writer paragraph and list styles to the Styles sidebar".

## Plan

Restore the pinned DesignerDialog and ViewSidebarStyles menu commands and route sidebar state through the existing owner. Generalize the Styles list to the represented paragraph, frame and numbering families and reuse native pool and style state. Route named list styles through the existing core list mechanisms. Verify ordinary browser entry, menu behavior and document history/filter state.

## Verify Steps

1. Verify native Open Styles commands in both original menus, with first activation, repeated activation, dock closure, and retained sidebar selection. Exercise all represented families from the dock.
2. Verify paragraph and named numbering style dispatch, number-off, family selection state, protected/read-only admission, list identity, Undo/Redo, and ODT/Worker persistence where applicable.
3. Run focused Writer, shared sidebar, resource, and Chromium tests and production/static checks. Exclude the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
