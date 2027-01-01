---
id: "202701011357-XA342G"
title: "Audit Calc merged cell paint and editing inside frozen rows"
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
  updated_at: "2027-01-01T13:57:43.571Z"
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
    body: "Start: Measure painted merge coverage after freezing and scrolling, verify editing at covered positions, fix confirmed problems and test related pane interactions."
events:
  -
    type: "status"
    at: "2027-01-01T13:57:43.932Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Measure painted merge coverage after freezing and scrolling, verify editing at covered positions, fix confirmed problems and test related pane interactions."
doc_version: 3
doc_updated_at: "2027-01-01T13:57:43.932Z"
doc_updated_by: "CODER"
description: "Check vertical merges in frozen panes after scrolling, including visible content, hit testing and double-click editing. Match native pane behavior and cover proven differences."
sections:
  Summary: |-
    Audit Calc merged cell paint and editing inside frozen rows

    Check vertical merges in frozen panes after scrolling, including visible content, hit testing and double-click editing. Match native pane behavior and cover proven differences.
  Scope: "Existing Calc vertical merges inside frozen rows and columns, rendered coverage and pointer editing after scrolling."
  Plan: "Measure painted merge coverage after freezing and scrolling, verify editing at covered positions, fix confirmed problems and test related pane interactions."
  Verify Steps: "Check native merge dimensions and pointer mapping. Target Calc Chrome pixel and interaction checks, Vitest, Vite, scoped TypeScript, lint, format and diff checks."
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

Audit Calc merged cell paint and editing inside frozen rows

Check vertical merges in frozen panes after scrolling, including visible content, hit testing and double-click editing. Match native pane behavior and cover proven differences.

## Scope

Existing Calc vertical merges inside frozen rows and columns, rendered coverage and pointer editing after scrolling.

## Plan

Measure painted merge coverage after freezing and scrolling, verify editing at covered positions, fix confirmed problems and test related pane interactions.

## Verify Steps

Check native merge dimensions and pointer mapping. Target Calc Chrome pixel and interaction checks, Vitest, Vite, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
