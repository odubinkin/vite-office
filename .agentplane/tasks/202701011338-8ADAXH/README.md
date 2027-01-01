---
id: "202701011338-8ADAXH"
title: "Audit Writer formula entry with preselected table cells"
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
  updated_at: "2027-01-01T13:38:35.522Z"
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
    body: "Start: Reproduce selection-dependent address and edit behavior, match proven native semantics and validate both drag directions."
events:
  -
    type: "status"
    at: "2027-01-01T13:38:35.884Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce selection-dependent address and edit behavior, match proven native semantics and validate both drag directions."
doc_version: 3
doc_updated_at: "2027-01-01T13:38:35.884Z"
doc_updated_by: "CODER"
description: "Check the existing F2 command with a table selection against native target, cancel and accept handling. Correct proven discrepancies with focused tests."
sections:
  Summary: |-
    Audit Writer formula entry with preselected table cells

    Check the existing F2 command with a table selection against native target, cancel and accept handling. Correct proven discrepancies with focused tests.
  Scope: "Writer F2 on selected table cells, displayed address, cancel and apply behavior."
  Plan: "Reproduce selection-dependent address and edit behavior, match proven native semantics and validate both drag directions."
  Verify Steps: "Compare pinned InputWindow, cursor and delete paths. Target Chrome, Vitest, build, scoped TypeScript, lint, format and diff checks."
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

Audit Writer formula entry with preselected table cells

Check the existing F2 command with a table selection against native target, cancel and accept handling. Correct proven discrepancies with focused tests.

## Scope

Writer F2 on selected table cells, displayed address, cancel and apply behavior.

## Plan

Reproduce selection-dependent address and edit behavior, match proven native semantics and validate both drag directions.

## Verify Steps

Compare pinned InputWindow, cursor and delete paths. Target Chrome, Vitest, build, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
