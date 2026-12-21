---
id: "202612212115-54X5VV"
title: "Align Calc sheet wheel scrolling with upstream"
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
  updated_at: "2026-12-21T21:15:15.946Z"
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
    body: "Start: inspect Calc wheel scrolling and cursor stability in normal, frozen and split grids."
events:
  -
    type: "status"
    at: "2026-12-21T21:15:16.303Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc wheel scrolling and cursor stability in normal, frozen and split grids."
doc_version: 3
doc_updated_at: "2026-12-21T21:15:16.303Z"
doc_updated_by: "CODER"
description: "Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks."
sections:
  Summary: |-
    Align Calc sheet wheel scrolling with upstream

    Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks.
  Scope: |-
    - In scope: Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks.
    - Out of scope: unrelated refactors not required for "Align Calc sheet wheel scrolling with upstream".
  Plan: "Check Calc wheel scrolling and cursor stability in normal, frozen and split grids against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc wheel event routing and physical to logical viewport mapping. Run targeted Calc viewport unit and Chrome grid wheel tests. Run scoped lint, typecheck and whitespace validation."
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

Align Calc sheet wheel scrolling with upstream

Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks.

## Scope

- In scope: Trace wheel handling against native Calc for normal, frozen and split grids. Fix excessive travel and verify wheel direction, zoom, pane and cursor behavior with focused checks.
- Out of scope: unrelated refactors not required for "Align Calc sheet wheel scrolling with upstream".

## Plan

Check Calc wheel scrolling and cursor stability in normal, frozen and split grids against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc wheel event routing and physical to logical viewport mapping. Run targeted Calc viewport unit and Chrome grid wheel tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
