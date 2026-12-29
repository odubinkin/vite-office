---
id: "202612291030-VWQHMB"
title: "Check Calc keyboard travel across hidden and merged cells"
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
  updated_at: "2026-12-29T10:31:09.414Z"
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
    body: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
events:
  -
    type: "status"
    at: "2026-12-29T10:31:10.406Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
doc_version: 3
doc_updated_at: "2026-12-29T10:31:10.406Z"
doc_updated_by: "CODER"
description: "Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests."
sections:
  Summary: |-
    Check Calc keyboard travel across hidden and merged cells

    Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests.
  Scope: |-
    - In scope: Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests.
    - Out of scope: unrelated refactors not required for "Check Calc keyboard travel across hidden and merged cells".
  Plan: "Trace keyboard navigation through Calc commands, reproduce hidden or merged cell discrepancies, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Calc selection handling. Run targeted Calc regression tests for cursor and selection travel, scoped ESLint, Prettier and git diff --check."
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

Check Calc keyboard travel across hidden and merged cells

Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests.

## Scope

- In scope: Compare connected Calc cursor and selection movement with pinned upstream on hidden and merged grid edges. Correct verified discrepancies and cover them with focused tests.
- Out of scope: unrelated refactors not required for "Check Calc keyboard travel across hidden and merged cells".

## Plan

Trace keyboard navigation through Calc commands, reproduce hidden or merged cell discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Calc selection handling. Run targeted Calc regression tests for cursor and selection travel, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
