---
id: "202701011024-XEHT70"
title: "Verify Calc block jumps across hidden data in the grid"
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
  updated_at: "2027-01-01T10:24:23.996Z"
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
    body: "Start: Compare the grid with ucalc vertical and horizontal data jumps, verify endpoints and visibility through real commands, address any mismatch and record results."
events:
  -
    type: "status"
    at: "2027-01-01T10:24:24.355Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare the grid with ucalc vertical and horizontal data jumps, verify endpoints and visibility through real commands, address any mismatch and record results."
doc_version: 3
doc_updated_at: "2027-01-01T10:24:24.355Z"
doc_updated_by: "CODER"
description: "Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies."
sections:
  Summary: |-
    Verify Calc block jumps across hidden data in the grid

    Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies.
  Scope: |-
    - In scope: Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies.
    - Out of scope: unrelated refactors not required for "Verify Calc block jumps across hidden data in the grid".
  Plan: "Compare the grid with ucalc vertical and horizontal data jumps, verify endpoints and visibility through real commands, address any mismatch and record results."
  Verify Steps: "Run focused Chrome tests for both axes including hidden data, Shift and reverse from limits, Calc cursor and area unit tests, scoped TypeScript, lint, formatting and diff checks. Build if production changes."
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

Verify Calc block jumps across hidden data in the grid

Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies.

## Scope

- In scope: Exercise upstream FindAreaPos cases through real Ctrl arrow and Ctrl Shift arrow commands, including returning from the sheet limits, and correct any observed endpoint or viewport discrepancies.
- Out of scope: unrelated refactors not required for "Verify Calc block jumps across hidden data in the grid".

## Plan

Compare the grid with ucalc vertical and horizontal data jumps, verify endpoints and visibility through real commands, address any mismatch and record results.

## Verify Steps

Run focused Chrome tests for both axes including hidden data, Shift and reverse from limits, Calc cursor and area unit tests, scoped TypeScript, lint, formatting and diff checks. Build if production changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
