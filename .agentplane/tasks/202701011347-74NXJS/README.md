---
id: "202701011347-74NXJS"
title: "Audit Writer arrow travel after rectangular cell selection"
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
  updated_at: "2027-01-01T13:48:45.669Z"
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
    body: "Start: Verify release at the active endpoint and subsequent typing after four arrow directions, correct demonstrated differences and guard against selection loss."
events:
  -
    type: "status"
    at: "2027-01-01T13:48:46.031Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify release at the active endpoint and subsequent typing after four arrow directions, correct demonstrated differences and guard against selection loss."
doc_version: 3
doc_updated_at: "2027-01-01T13:48:46.031Z"
doc_updated_by: "CODER"
description: "Compare existing unmodified arrow key behavior after drag selection with pinned Writer and fix verified discrepancies. Check cursor and subsequent typing in focused tests."
sections:
  Summary: |-
    Audit Writer arrow travel after rectangular cell selection

    Compare existing unmodified arrow key behavior after drag selection with pinned Writer and fix verified discrepancies. Check cursor and subsequent typing in focused tests.
  Scope: "Existing Writer arrow travel immediately after selecting multiple cells with the mouse, in both directions."
  Plan: "Verify release at the active endpoint and subsequent typing after four arrow directions, correct demonstrated differences and guard against selection loss."
  Verify Steps: "Compare native MoveCursor and KillPams. Focused Chrome and Writer Vitest tests, scoped TypeScript, lint, format, build and diff checks."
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

Audit Writer arrow travel after rectangular cell selection

Compare existing unmodified arrow key behavior after drag selection with pinned Writer and fix verified discrepancies. Check cursor and subsequent typing in focused tests.

## Scope

Existing Writer arrow travel immediately after selecting multiple cells with the mouse, in both directions.

## Plan

Verify release at the active endpoint and subsequent typing after four arrow directions, correct demonstrated differences and guard against selection loss.

## Verify Steps

Compare native MoveCursor and KillPams. Focused Chrome and Writer Vitest tests, scoped TypeScript, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
