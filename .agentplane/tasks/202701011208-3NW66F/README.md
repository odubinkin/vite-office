---
id: "202701011208-3NW66F"
title: "Audit Calc arrow travel across merged selections"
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
  updated_at: "2027-01-01T12:10:37.712Z"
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
    body: "Start: Compare Calc arrow navigation and merged selection reversals with native view behavior."
events:
  -
    type: "status"
    at: "2027-01-01T12:10:38.104Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc arrow navigation and merged selection reversals with native view behavior."
doc_version: 3
doc_updated_at: "2027-01-01T12:10:38.104Z"
doc_updated_by: "CODER"
description: "Check normal and extending arrow movement through merged and hidden cells against pinned Calc. Repair observed discrepancies in connected grid navigation."
sections:
  Summary: |-
    Audit Calc arrow travel across merged selections

    Check normal and extending arrow movement through merged and hidden cells against pinned Calc. Repair observed discrepancies in connected grid navigation.
  Scope: "Existing Calc keyboard selection and merged cell traversal, Calc view or controller and focused grid tests. No command expansion."
  Plan: "Derive merged block edge cases from native MarkCursor and ExpandBlock, exercise keyboard reversals across neighboring merges and hidden cells, correct any verified discrepancies and retain regression checks."
  Verify Steps: "Compare pinned tabview2.cxx and tabview3.cxx. Run Chrome Calc selection scenarios against a Vite build and scoped TypeScript, ESLint, Prettier and git diff --check. Run focused view tests if production changes."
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

Audit Calc arrow travel across merged selections

Check normal and extending arrow movement through merged and hidden cells against pinned Calc. Repair observed discrepancies in connected grid navigation.

## Scope

Existing Calc keyboard selection and merged cell traversal, Calc view or controller and focused grid tests. No command expansion.

## Plan

Derive merged block edge cases from native MarkCursor and ExpandBlock, exercise keyboard reversals across neighboring merges and hidden cells, correct any verified discrepancies and retain regression checks.

## Verify Steps

Compare pinned tabview2.cxx and tabview3.cxx. Run Chrome Calc selection scenarios against a Vite build and scoped TypeScript, ESLint, Prettier and git diff --check. Run focused view tests if production changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
