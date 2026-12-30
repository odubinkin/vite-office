---
id: "202612300353-JG1VEC"
title: "Align Calc formula Home and End selection with native cursor travel"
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
  updated_at: "2026-12-30T03:53:56.759Z"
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
    body: "Start: Check Calc formula endpoints on Home and End."
events:
  -
    type: "status"
    at: "2026-12-30T03:53:57.129Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc formula endpoints on Home and End."
doc_version: 3
doc_updated_at: "2026-12-30T03:53:57.129Z"
doc_updated_by: "CODER"
description: "Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths."
sections:
  Summary: |-
    Align Calc formula Home and End selection with native cursor travel

    Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths.
  Scope: |-
    - In scope: Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths.
    - Out of scope: unrelated refactors not required for "Align Calc formula Home and End selection with native cursor travel".
  Plan: "Trace Calc formula Home and End through merged ranges and hidden cells. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc formula Home and End selection with native cursor travel

Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths.

## Scope

- In scope: Check formula reference endpoints at worksheet boundaries and merges for Home and End commands with and without Shift. Repair differences in existing keyboard paths.
- Out of scope: unrelated refactors not required for "Align Calc formula Home and End selection with native cursor travel".

## Plan

Trace Calc formula Home and End through merged ranges and hidden cells. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
