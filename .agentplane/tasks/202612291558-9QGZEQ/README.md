---
id: "202612291558-9QGZEQ"
title: "Align Calc Goal Seek and Solver reference editing"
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
  updated_at: "2026-12-29T15:58:49.154Z"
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
    body: "Start: Audit existing Calc Goal Seek and Solver reference picker surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T15:58:49.518Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc Goal Seek and Solver reference picker surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T15:58:49.518Z"
doc_updated_by: "CODER"
description: "Compare existing Goal Seek and Solver controls with pinned Calc, fix confirmed differences in reference entry, focus, keyboard and compact layouts and verify through targeted tests."
sections:
  Summary: |-
    Align Calc Goal Seek and Solver reference editing

    Compare existing Goal Seek and Solver controls with pinned Calc, fix confirmed differences in reference entry, focus, keyboard and compact layouts and verify through targeted tests.
  Scope: |-
    - In scope: Compare existing Goal Seek and Solver controls with pinned Calc, fix confirmed differences in reference entry, focus, keyboard and compact layouts and verify through targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc Goal Seek and Solver reference editing".
  Plan: "Inspect Calc Goal Seek and Solver reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc Goal Seek and Solver reference picker dialog with shared UI and pinned Calc reference handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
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

Align Calc Goal Seek and Solver reference editing

Compare existing Goal Seek and Solver controls with pinned Calc, fix confirmed differences in reference entry, focus, keyboard and compact layouts and verify through targeted tests.

## Scope

- In scope: Compare existing Goal Seek and Solver controls with pinned Calc, fix confirmed differences in reference entry, focus, keyboard and compact layouts and verify through targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc Goal Seek and Solver reference editing".

## Plan

Inspect Calc Goal Seek and Solver reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc Goal Seek and Solver reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
