---
id: "202612071238-H0PMSZ"
title: "Connect Calc worksheet zoom controls and persisted view geometry"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "view-zoom"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T12:39:45.740Z"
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
    body: "Start: port worksheet zoom state, native controls, and scaled Calc grid geometry."
events:
  -
    type: "status"
    at: "2026-12-07T12:40:15.800Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: port worksheet zoom state, native controls, and scaled Calc grid geometry."
doc_version: 3
doc_updated_at: "2026-12-07T12:40:15.800Z"
doc_updated_by: "CODER"
description: "Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state."
sections:
  Summary: |-
    Connect Calc worksheet zoom controls and persisted view geometry

    Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state.
  Scope: |-
    - In scope: Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state.
    - Out of scope: unrelated refactors not required for "Connect Calc worksheet zoom controls and persisted view geometry".
  Plan: "Connect the original Calc Zoom dialog, View presets, status-bar slider and zoom buttons through the native view zoom items. Implement the original per-sheet and default zoom values, zoom types, synchronized-sheet option and view settings on top of the existing ScViewData and detached sheet owner. Use the same scaled, pixel-rounded geometry for rendered rows and columns, pane boundaries, scrolling and hit testing, with worksheet fit based on marked ranges or the represented native page style. Preserve ODS view settings and the worker transfer. Port the pinned zoom.py tests and verify zoom on split and frozen panes, custom zoom values, undo and document state, and preservation on save and reopen. Run affected tests with one worker and record scoped provenance."
  Verify Steps: |-
    1. Port the pinned zoom.py sequence and verify original slot identity, option state, custom percentages, presets, status controls, cancellation, sheet synchronization and layout. Check scaled selection and device rounding in split or frozen views, and round-trip the named view values through ODS and worker transfer.
    2. Run only affected geometry, view options, zoom and ODS suites with one worker. Run typecheck, scoped lint and formatting, docs, Calc resources, dependencies, file-size checks, scoped provenance and diff checks.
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

Connect Calc worksheet zoom controls and persisted view geometry

Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state.

## Scope

- In scope: Expose native Calc zoom controls in View and the status bar. Preserve native sheet and application zoom options, pane and scroll geometry, source zoom modes and ODS view state.
- Out of scope: unrelated refactors not required for "Connect Calc worksheet zoom controls and persisted view geometry".

## Plan

Connect the original Calc Zoom dialog, View presets, status-bar slider and zoom buttons through the native view zoom items. Implement the original per-sheet and default zoom values, zoom types, synchronized-sheet option and view settings on top of the existing ScViewData and detached sheet owner. Use the same scaled, pixel-rounded geometry for rendered rows and columns, pane boundaries, scrolling and hit testing, with worksheet fit based on marked ranges or the represented native page style. Preserve ODS view settings and the worker transfer. Port the pinned zoom.py tests and verify zoom on split and frozen panes, custom zoom values, undo and document state, and preservation on save and reopen. Run affected tests with one worker and record scoped provenance.

## Verify Steps

1. Port the pinned zoom.py sequence and verify original slot identity, option state, custom percentages, presets, status controls, cancellation, sheet synchronization and layout. Check scaled selection and device rounding in split or frozen views, and round-trip the named view values through ODS and worker transfer.
2. Run only affected geometry, view options, zoom and ODS suites with one worker. Run typecheck, scoped lint and formatting, docs, Calc resources, dependencies, file-size checks, scoped provenance and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
