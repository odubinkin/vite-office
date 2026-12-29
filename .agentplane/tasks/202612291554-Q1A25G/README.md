---
id: "202612291554-Q1A25G"
title: "Align Calc print range editing and picker behavior"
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
  updated_at: "2026-12-29T15:54:21.962Z"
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
    body: "Start: Audit existing Calc print range reference picker surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T15:54:22.320Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc print range reference picker surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T15:54:22.320Z"
doc_updated_by: "CODER"
description: "Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests."
sections:
  Summary: |-
    Align Calc print range editing and picker behavior

    Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests.
  Scope: |-
    - In scope: Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc print range editing and picker behavior".
  Plan: "Inspect Calc print range reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc print range reference picker dialog with shared UI and pinned Calc reference handling.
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

Align Calc print range editing and picker behavior

Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests.

## Scope

- In scope: Compare the connected print ranges dialog with pinned Calc, audit range replacement, keyboard focus, icon buttons and compact layout. Fix confirmed discrepancies and add targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc print range editing and picker behavior".

## Plan

Inspect Calc print range reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc print range reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
