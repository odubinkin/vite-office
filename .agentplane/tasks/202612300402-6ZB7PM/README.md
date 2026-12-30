---
id: "202612300402-6ZB7PM"
title: "Align Calc formula range finder handles and dragging across merged cells"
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
  updated_at: "2026-12-30T04:03:09.847Z"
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
    body: "Start: Check Calc range finder gestures and geometry."
events:
  -
    type: "status"
    at: "2026-12-30T04:03:10.213Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc range finder gestures and geometry."
doc_version: 3
doc_updated_at: "2026-12-30T04:03:10.213Z"
doc_updated_by: "CODER"
description: "Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches."
sections:
  Summary: |-
    Align Calc formula range finder handles and dragging across merged cells

    Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches.
  Scope: |-
    - In scope: Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches.
    - Out of scope: unrelated refactors not required for "Align Calc formula range finder handles and dragging across merged cells".
  Plan: "Trace Calc range finder handles and dragging through merged ranges. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc range finder tests and Chrome drag scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc formula range finder handles and dragging across merged cells

Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches.

## Scope

- In scope: Compare existing range finder painting, hit testing and drag updates with pinned Calc, including merged cells and corner resize. Repair confirmed UI mismatches.
- Out of scope: unrelated refactors not required for "Align Calc formula range finder handles and dragging across merged cells".

## Plan

Trace Calc range finder handles and dragging through merged ranges. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc range finder tests and Chrome drag scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
