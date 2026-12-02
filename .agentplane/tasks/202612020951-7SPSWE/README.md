---
id: "202612020951-7SPSWE"
title: "Connect Calc sheet direction to menus, grid and history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202611291148-1HCBQE"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T09:51:28.323Z"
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
    body: "Start: bind sheet direction, layout and selected-sheet history."
events:
  -
    type: "status"
    at: "2026-12-02T09:51:28.912Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: bind sheet direction, layout and selected-sheet history."
doc_version: 3
doc_updated_at: "2026-12-02T09:51:28.912Z"
doc_updated_by: "CODER"
description: "Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo."
sections:
  Summary: |-
    Connect Calc sheet direction to menus, grid and history

    Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo.
  Scope: |-
    - In scope: Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo.
    - Out of scope: unrelated refactors not required for "Connect Calc sheet direction to menus, grid and history".
  Plan: "Use the native view slot and document function for grouped SheetRightToLeft. Keep its pinned always-enabled CTL policy and record relevant upstream anomalies. Map the existing logical grid positions and visible panes to native browser RTL placement, scroll direction, hit testing and keyboard movement, including rendered notes, drawing overlays and other geometry consumers where present. Verify the existing ODS direction owner and preserve LTR behavior. Repair the local Graphify interpreter if needed for the required closeout."
  Verify Steps: "Verify the live menu and tab popup checkbox, differing selected sheet directions and one Flip sheet history entry, mirrored headers and cells, hit testing, horizontal key direction, scrolling and pane geometries, and ODS persistence with one-worker Calc tests. Run Office types, scoped formatting, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance."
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

Connect Calc sheet direction to menus, grid and history

Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo.

## Scope

- In scope: Bind native SheetRightToLeft to selected sheets and their layout. Mirror the browser worksheet grid including headers, horizontal navigation and panes. Keep sheet-level layout in the existing document and ODS owners and retain original grouped undo.
- Out of scope: unrelated refactors not required for "Connect Calc sheet direction to menus, grid and history".

## Plan

Use the native view slot and document function for grouped SheetRightToLeft. Keep its pinned always-enabled CTL policy and record relevant upstream anomalies. Map the existing logical grid positions and visible panes to native browser RTL placement, scroll direction, hit testing and keyboard movement, including rendered notes, drawing overlays and other geometry consumers where present. Verify the existing ODS direction owner and preserve LTR behavior. Repair the local Graphify interpreter if needed for the required closeout.

## Verify Steps

Verify the live menu and tab popup checkbox, differing selected sheet directions and one Flip sheet history entry, mirrored headers and cells, hit testing, horizontal key direction, scrolling and pane geometries, and ODS persistence with one-worker Calc tests. Run Office types, scoped formatting, lint and JSDoc, routing, dependencies, file size, Calc inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
