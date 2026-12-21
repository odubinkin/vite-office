---
id: "202612211916-MXZW0V"
title: "Audit keyboard travel in Writer and Calc formatting palettes"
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
  updated_at: "2026-12-21T19:16:12.895Z"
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
    body: "Start: inspect Writer and Calc color and border popup keyboard travel."
events:
  -
    type: "status"
    at: "2026-12-21T19:16:13.256Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc color and border popup keyboard travel."
doc_version: 3
doc_updated_at: "2026-12-21T19:16:13.256Z"
doc_updated_by: "CODER"
description: "Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks."
sections:
  Summary: |-
    Audit keyboard travel in Writer and Calc formatting palettes

    Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks.
  Scope: |-
    - In scope: Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks.
    - Out of scope: unrelated refactors not required for "Audit keyboard travel in Writer and Calc formatting palettes".
  Plan: "Check Writer and Calc color and border popup keyboard travel against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SVX palette and border controls and VCL ValueSet key handling. Run targeted shared popup unit and browser checks for both applications. Run scoped lint, typecheck and whitespace validation."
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

Audit keyboard travel in Writer and Calc formatting palettes

Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks.

## Scope

- In scope: Compare existing palette and border selection grids against upstream ValueSet navigation, activation and focus. Fix mismatches in connected controls and run only targeted checks.
- Out of scope: unrelated refactors not required for "Audit keyboard travel in Writer and Calc formatting palettes".

## Plan

Check Writer and Calc color and border popup keyboard travel against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SVX palette and border controls and VCL ValueSet key handling. Run targeted shared popup unit and browser checks for both applications. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
