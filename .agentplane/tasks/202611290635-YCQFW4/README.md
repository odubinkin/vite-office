---
id: "202611290635-YCQFW4"
title: "Connect Writer text frame insertion to the native Frame dialog"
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
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:36:00.162Z"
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
    at: "2026-11-29T06:36:03.403Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T06:36:12.893Z"
doc_updated_by: "CODER"
description: "Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route."
sections:
  Summary: |-
    Connect Writer text frame insertion to the native Frame dialog

    Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route.
  Scope: |-
    - In scope: Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route.
    - Out of scope: unrelated refactors not required for "Connect Writer text frame insertion to the native Frame dialog".
  Plan: "Reuse the native FrameDialog from the InsertFrame text slot. Seed the pooled 20 mm by 5 mm minimum and To Character anchor. Wire native frame insertion and editable same-paragraph transfer with one Writer history entry. Exercise the upstream default regressions and the generated Insert menu via targeted tests."
  Verify Steps: |-
    1. Use the generated Insert menu to open Frame, cancel without a change, and accept the default 2 cm width and To Character anchor.
    2. Verify selection transfer with the original formatting and cursor direction, and undo/redo the same frame identity. Exercise represented insertion arguments and disabled states.
    3. Run targeted Writer frame tests, resource parity, production build, and scoped lint/provenance checks.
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

Connect Writer text frame insertion to the native Frame dialog

Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route.

## Scope

- In scope: Wire InsertFrame through the shared Frame dialog, pooled frame defaults, supported native text selection transfer, and reversible layout ownership. Port the pinned dialog default regressions and verify the menu route.
- Out of scope: unrelated refactors not required for "Connect Writer text frame insertion to the native Frame dialog".

## Plan

Reuse the native FrameDialog from the InsertFrame text slot. Seed the pooled 20 mm by 5 mm minimum and To Character anchor. Wire native frame insertion and editable same-paragraph transfer with one Writer history entry. Exercise the upstream default regressions and the generated Insert menu via targeted tests.

## Verify Steps

1. Use the generated Insert menu to open Frame, cancel without a change, and accept the default 2 cm width and To Character anchor.
2. Verify selection transfer with the original formatting and cursor direction, and undo/redo the same frame identity. Exercise represented insertion arguments and disabled states.
3. Run targeted Writer frame tests, resource parity, production build, and scoped lint/provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
