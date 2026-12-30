---
id: "202612300124-F05CGN"
title: "Audit Calc cursor and selection travel across merged and hidden cells"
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
  updated_at: "2026-12-30T01:25:27.050Z"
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
    body: "Start: Verify native selection edge movement across hidden runs and correct any lost visible progress."
events:
  -
    type: "status"
    at: "2026-12-30T01:25:27.414Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify native selection edge movement across hidden runs and correct any lost visible progress."
doc_version: 3
doc_updated_at: "2026-12-30T01:25:27.414Z"
doc_updated_by: "CODER"
description: "Compare existing worksheet arrow and selection navigation with pinned ScTabView. Reproduce and correct discrepancies in cell travel, checking keyboard outcomes in Calc."
sections:
  Summary: |-
    Audit Calc cursor and selection travel across merged and hidden cells

    Compare existing worksheet arrow and selection navigation with pinned ScTabView. Reproduce and correct discrepancies in cell travel, checking keyboard outcomes in Calc.
  Scope: "Calc ScTabView selection motion, tabview protection regression tests and browser sheet keyboard scenarios. Preserve ordinary cursor, merge and protected cell boundaries."
  Plan: "Retain intermediate visible progress on Shift moves when a hidden edge blocks further travel. Cover both axes, start and end boundaries, arrow reversal and neighboring merged ranges."
  Verify Steps: "Compare pinned tabview2.cxx and tabview3.cxx. Run targeted Calc selection and cursor units, Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc cursor and selection travel across merged and hidden cells

Compare existing worksheet arrow and selection navigation with pinned ScTabView. Reproduce and correct discrepancies in cell travel, checking keyboard outcomes in Calc.

## Scope

Calc ScTabView selection motion, tabview protection regression tests and browser sheet keyboard scenarios. Preserve ordinary cursor, merge and protected cell boundaries.

## Plan

Retain intermediate visible progress on Shift moves when a hidden edge blocks further travel. Cover both axes, start and end boundaries, arrow reversal and neighboring merged ranges.

## Verify Steps

Compare pinned tabview2.cxx and tabview3.cxx. Run targeted Calc selection and cursor units, Chrome navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
