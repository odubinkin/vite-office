---
id: "202701011329-REJBZP"
title: "Audit Writer formula references across tables and body text"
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
  updated_at: "2027-01-01T13:29:52.537Z"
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
    body: "Start: Exercise body and second-table picks in the mounted editor, correct verified discrepancies and validate formula target restoration."
events:
  -
    type: "status"
    at: "2027-01-01T13:29:52.902Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise body and second-table picks in the mounted editor, correct verified discrepancies and validate formula target restoration."
doc_version: 3
doc_updated_at: "2027-01-01T13:29:52.902Z"
doc_updated_by: "CODER"
description: "Check mounted Writer formula entry from body text and across tables against pinned native selection and focus behavior. Fix proven differences only."
sections:
  Summary: |-
    Audit Writer formula references across tables and body text

    Check mounted Writer formula entry from body text and across tables against pinned native selection and focus behavior. Fix proven differences only.
  Scope: "Writer formula bar operand handling and focus across document body and tables. No command expansion."
  Plan: "Exercise body and second-table picks in the mounted editor, correct verified discrepancies and validate formula target restoration."
  Verify Steps: "Compare pinned SelTableCellsNotify and UpdateRange. Target Chrome, Vitest, Vite, scoped TypeScript, ESLint, Prettier and diff checks."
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

Audit Writer formula references across tables and body text

Check mounted Writer formula entry from body text and across tables against pinned native selection and focus behavior. Fix proven differences only.

## Scope

Writer formula bar operand handling and focus across document body and tables. No command expansion.

## Plan

Exercise body and second-table picks in the mounted editor, correct verified discrepancies and validate formula target restoration.

## Verify Steps

Compare pinned SelTableCellsNotify and UpdateRange. Target Chrome, Vitest, Vite, scoped TypeScript, ESLint, Prettier and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
