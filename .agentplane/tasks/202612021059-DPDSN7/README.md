---
id: "202612021059-DPDSN7"
title: "Connect the Calc status bar to native worksheet and document state"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612021050-DSH0A7"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T11:00:09.439Z"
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
    body: "Start: connect native Calc status bar fields and actions."
events:
  -
    type: "status"
    at: "2026-12-02T11:00:10.022Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native Calc status bar fields and actions."
doc_version: 3
doc_updated_at: "2026-12-02T11:00:10.022Z"
doc_updated_by: "CODER"
description: "Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior."
sections:
  Summary: |-
    Connect the Calc status bar to native worksheet and document state

    Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.
  Scope: |-
    - In scope: Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.
    - Out of scope: unrelated refactors not required for "Connect the Calc status bar to native worksheet and document state".
  Plan: "Add source status state in the Calc view/domain owners and use the same Sfx slots for browser rendering and interaction. Implement source selection summary and existing configuration persistence, preserve current UI document lifecycle, and record any ambiguous native contracts."
  Verify Steps: "Compare native status order, slots, sheet/range count, function mask defaults and selection aggregation. Exercise live status from the mounted workbench, visibility, navigator and page style actions, calculation state, and selection aggregation over hidden rows and different input cells. Run only related Calc tests and normal scoped static and inventory gates."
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

Connect the Calc status bar to native worksheet and document state

Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.

## Scope

- In scope: Project the native ModifiedStatus, StatusDocPos, RowColSelCount, StatusPageStyle, AutomaticCalculation and Size status entries. Use native Sfx state and actions, application status function defaults, marked range aggregation, and explicit visibility requests. Preserve browser save behavior.
- Out of scope: unrelated refactors not required for "Connect the Calc status bar to native worksheet and document state".

## Plan

Add source status state in the Calc view/domain owners and use the same Sfx slots for browser rendering and interaction. Implement source selection summary and existing configuration persistence, preserve current UI document lifecycle, and record any ambiguous native contracts.

## Verify Steps

Compare native status order, slots, sheet/range count, function mask defaults and selection aggregation. Exercise live status from the mounted workbench, visibility, navigator and page style actions, calculation state, and selection aggregation over hidden rows and different input cells. Run only related Calc tests and normal scoped static and inventory gates.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
