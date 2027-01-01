---
id: "202701011503-H5F3RV"
title: "Audit Writer Shift-click across table cells"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T15:03:57.629Z"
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
    body: "Start: Compare cross-cell Shift presses with anchored table cursor behavior. Reproduce selection drift, fix confirmed discrepancies and verify formatting in both directions."
events:
  -
    type: "status"
    at: "2027-01-01T15:03:58.041Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare cross-cell Shift presses with anchored table cursor behavior. Reproduce selection drift, fix confirmed discrepancies and verify formatting in both directions."
doc_version: 3
doc_updated_at: "2027-01-01T15:03:58.041Z"
doc_updated_by: "CODER"
description: "Compare Writer pointer selection across table cells against native anchoring and rectangle semantics. Verify the next formatting command and correct observed discrepancies without adding UI."
sections:
  Summary: |-
    Audit Writer Shift-click across table cells

    Compare Writer pointer selection across table cells against native anchoring and rectangle semantics. Verify the next formatting command and correct observed discrepancies without adding UI.
  Scope: "Connected Writer table selection during Shift clicks, including selection reversal, shrinkage and formatting. No new commands, file or dialog work."
  Plan: "Compare cross-cell Shift presses with anchored table cursor behavior. Reproduce selection drift, fix confirmed discrepancies and verify formatting in both directions."
  Verify Steps: "Trace native SttSelect and table cursor logic, then targeted Chrome and unit checks, scoped TypeScript, lint, format, Vite build and diff checks."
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

Audit Writer Shift-click across table cells

Compare Writer pointer selection across table cells against native anchoring and rectangle semantics. Verify the next formatting command and correct observed discrepancies without adding UI.

## Scope

Connected Writer table selection during Shift clicks, including selection reversal, shrinkage and formatting. No new commands, file or dialog work.

## Plan

Compare cross-cell Shift presses with anchored table cursor behavior. Reproduce selection drift, fix confirmed discrepancies and verify formatting in both directions.

## Verify Steps

Trace native SttSelect and table cursor logic, then targeted Chrome and unit checks, scoped TypeScript, lint, format, Vite build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
