---
id: "202612291258-MRPB2R"
title: "Audit Calc cursor travel across merged and hidden cells"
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
  updated_at: "2026-12-29T12:59:23.063Z"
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
    body: "Start: Reproduce and correct Calc merged and hidden cell tracking in existing arrow navigation."
events:
  -
    type: "status"
    at: "2026-12-29T12:59:24.674Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc merged and hidden cell tracking in existing arrow navigation."
doc_version: 3
doc_updated_at: "2026-12-29T12:59:24.674Z"
doc_updated_by: "CODER"
description: "Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions."
sections:
  Summary: |-
    Audit Calc cursor travel across merged and hidden cells

    Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions.
  Scope: |-
    - In scope: Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel across merged and hidden cells".
  Plan: "Compare Calc cell transitions to pinned ScTabView, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close."
  Verify Steps: |-
    1. Compare arrow travel with pinned Calc cursor and merge source.
    2. Run targeted Calc navigation tests including merged or hidden cell regressions.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Audit Calc cursor travel across merged and hidden cells

Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions.

## Scope

- In scope: Compare existing Calc cursor movement around merged cells and hidden rows and columns with pinned ScTabView. Correct confirmed differences and verify with targeted regressions.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel across merged and hidden cells".

## Plan

Compare Calc cell transitions to pinned ScTabView, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close.

## Verify Steps

1. Compare arrow travel with pinned Calc cursor and merge source.
2. Run targeted Calc navigation tests including merged or hidden cell regressions.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
