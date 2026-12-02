---
id: "202612021258-FK67VB"
title: "Connect the Calc Name Box range picker and navigation"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T12:58:23.705Z"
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
    body: "Start: connect the native Calc position box range menu and named-range dispatch contracts."
events:
  -
    type: "status"
    at: "2026-12-02T12:58:24.420Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Calc position box range menu and named-range dispatch contracts."
doc_version: 3
doc_updated_at: "2026-12-02T12:58:24.420Z"
doc_updated_by: "CODER"
description: "Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts."
sections:
  Summary: |-
    Connect the Calc Name Box range picker and navigation

    Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts.
  Scope: |-
    - In scope: Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts.
    - Out of scope: unrelated refactors not required for "Connect the Calc Name Box range picker and navigation".
  Plan: |-
    1. Port the range-mode ScPosWnd lookup, position and scope contracts from inputwin.cxx and the required range helper, sharing the existing named-range display list and real document state. Preserve typed A1, rows, sheets and definition; enable the existing database ranges in the same precedence.
    2. Connect the editable position-box popup with Manage Names and ordered valid global/sheet-local choices. Use the existing popup, view, and dialog owners and verify keyboard, tooltip and focus behavior. The native recent-functions model is outside this named-range task.
    3. Port affected pinned UI witnesses and run one-worker touched tests and repository static/provenance gates. Record findings and finish through AgentPlane and Graphify.
  Verify Steps: "Run focused Calc workbench, formula bar, navigator, named range, database range, selection, and relative-position tests with one worker. Verify native list order, reference-only filtering, local/global collisions and sheet scope, relative range selection from tdf145077, Manage Names focus and cancellation, typed database range precedence, name definition, and keyboard dismissal. Run office typecheck, path lint/format/JSDoc, scoped pinned provenance/runtime semantics, Calc inventory and resources, module boundaries, file size and policy routing. Do not run the full suite."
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

Connect the Calc Name Box range picker and navigation

Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts.

## Scope

- In scope: Add ScPosWnd selection-mode popup, named-range navigation and Manage Names dispatch, including scope, relative address, database range and focus contracts.
- Out of scope: unrelated refactors not required for "Connect the Calc Name Box range picker and navigation".

## Plan

1. Port the range-mode ScPosWnd lookup, position and scope contracts from inputwin.cxx and the required range helper, sharing the existing named-range display list and real document state. Preserve typed A1, rows, sheets and definition; enable the existing database ranges in the same precedence.
2. Connect the editable position-box popup with Manage Names and ordered valid global/sheet-local choices. Use the existing popup, view, and dialog owners and verify keyboard, tooltip and focus behavior. The native recent-functions model is outside this named-range task.
3. Port affected pinned UI witnesses and run one-worker touched tests and repository static/provenance gates. Record findings and finish through AgentPlane and Graphify.

## Verify Steps

Run focused Calc workbench, formula bar, navigator, named range, database range, selection, and relative-position tests with one worker. Verify native list order, reference-only filtering, local/global collisions and sheet scope, relative range selection from tdf145077, Manage Names focus and cancellation, typed database range precedence, name definition, and keyboard dismissal. Run office typecheck, path lint/format/JSDoc, scoped pinned provenance/runtime semantics, Calc inventory and resources, module boundaries, file size and policy routing. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
