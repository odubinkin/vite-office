---
id: "202701011431-2G8D9M"
title: "Audit Calc formula reference dragging across headers and panes"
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
  updated_at: "2027-01-01T14:31:18.177Z"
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
    body: "Start: Compare header drag hit testing with native reference tracking, reproduce divergence, correct the browser projection and verify both axes."
events:
  -
    type: "status"
    at: "2027-01-01T14:31:18.560Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare header drag hit testing with native reference tracking, reproduce divergence, correct the browser projection and verify both axes."
doc_version: 3
doc_updated_at: "2027-01-01T14:31:18.560Z"
doc_updated_by: "CODER"
description: "Verify existing Calc formula header tracking, range direction and pane behavior against pinned upstream and repair observed discrepancies."
sections:
  Summary: |-
    Audit Calc formula reference dragging across headers and panes

    Verify existing Calc formula header tracking, range direction and pane behavior against pinned upstream and repair observed discrepancies.
  Scope: "Existing Calc formula reference header gestures on both axes, including reverse movement and frozen panes. No new UI or dialog changes."
  Plan: "Compare header drag hit testing with native reference tracking, reproduce divergence, correct the browser projection and verify both axes."
  Verify Steps: "Trace ScHeaderControl::MouseMove and GetMousePos, then run targeted Calc unit and Chrome scenarios, scoped TS, lint, format, build and diff checks."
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

Audit Calc formula reference dragging across headers and panes

Verify existing Calc formula header tracking, range direction and pane behavior against pinned upstream and repair observed discrepancies.

## Scope

Existing Calc formula reference header gestures on both axes, including reverse movement and frozen panes. No new UI or dialog changes.

## Plan

Compare header drag hit testing with native reference tracking, reproduce divergence, correct the browser projection and verify both axes.

## Verify Steps

Trace ScHeaderControl::MouseMove and GetMousePos, then run targeted Calc unit and Chrome scenarios, scoped TS, lint, format, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
