---
id: "202612291122-EVZ9XM"
title: "Align Writer table selection travel across page fragments"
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
  updated_at: "2026-12-29T11:22:55.527Z"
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
    body: "Start: Reproduce and correct Writer split table tracking in existing arrow navigation."
events:
  -
    type: "status"
    at: "2026-12-29T11:22:55.942Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer split table tracking in existing arrow navigation."
doc_version: 3
doc_updated_at: "2026-12-29T11:22:55.942Z"
doc_updated_by: "CODER"
description: "Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations."
sections:
  Summary: |-
    Align Writer table selection travel across page fragments

    Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations.
  Scope: |-
    - In scope: Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations.
    - Out of scope: unrelated refactors not required for "Align Writer table selection travel across page fragments".
  Plan: "Compare Writer split table transitions to pinned Writer, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close."
  Verify Steps: |-
    1. Compare arrow travel with pinned Writer cursor and layout source.
    2. Run targeted Writer navigation tests including a table boundary regression.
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

Align Writer table selection travel across page fragments

Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations.

## Scope

- In scope: Compare Shift arrow movement through continued table boxes with pinned Writer. Correct existing selection and caret behavior and verify rendered destinations.
- Out of scope: unrelated refactors not required for "Align Writer table selection travel across page fragments".

## Plan

Compare Writer split table transitions to pinned Writer, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close.

## Verify Steps

1. Compare arrow travel with pinned Writer cursor and layout source.
2. Run targeted Writer navigation tests including a table boundary regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
