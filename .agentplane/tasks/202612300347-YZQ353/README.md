---
id: "202612300347-YZQ353"
title: "Check Calc keyboard travel across merged and hidden cells"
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
  updated_at: "2026-12-30T03:48:13.148Z"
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
    body: "Start: Check Calc keyboard movement through hidden and merged cells."
events:
  -
    type: "status"
    at: "2026-12-30T03:48:13.507Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc keyboard movement through hidden and merged cells."
doc_version: 3
doc_updated_at: "2026-12-30T03:48:13.507Z"
doc_updated_by: "CODER"
description: "Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches."
sections:
  Summary: |-
    Check Calc keyboard travel across merged and hidden cells

    Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches.
  Scope: |-
    - In scope: Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches.
    - Out of scope: unrelated refactors not required for "Check Calc keyboard travel across merged and hidden cells".
  Plan: "Trace Calc arrow movements through merged ranges with hidden rows or columns. Reproduce and repair discrepancies and cover boundary movements."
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

Check Calc keyboard travel across merged and hidden cells

Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches.

## Scope

- In scope: Compare arrow navigation through hidden rows and columns around merged ranges against pinned Calc and repair confirmed mismatches.
- Out of scope: unrelated refactors not required for "Check Calc keyboard travel across merged and hidden cells".

## Plan

Trace Calc arrow movements through merged ranges with hidden rows or columns. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
