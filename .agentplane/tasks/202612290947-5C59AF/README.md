---
id: "202612290947-5C59AF"
title: "Check Writer clipboard handling of selected table ranges with spans"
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
  updated_at: "2026-12-29T09:47:43.688Z"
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
    body: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
events:
  -
    type: "status"
    at: "2026-12-29T09:47:45.942Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
doc_version: 3
doc_updated_at: "2026-12-29T09:47:45.942Z"
doc_updated_by: "CODER"
description: "Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions."
sections:
  Summary: |-
    Check Writer clipboard handling of selected table ranges with spans

    Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions.
  Scope: |-
    - In scope: Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions.
    - Out of scope: unrelated refactors not required for "Check Writer clipboard handling of selected table ranges with spans".
  Plan: "Trace selected table boxes through Writer transfers, reproduce clipboard discrepancies, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check."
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

Check Writer clipboard handling of selected table ranges with spans

Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions.

## Scope

- In scope: Trace existing table selection transfers in Writer, compare with pinned upstream and fix confirmed range or content discrepancies with targeted regressions.
- Out of scope: unrelated refactors not required for "Check Writer clipboard handling of selected table ranges with spans".

## Plan

Trace selected table boxes through Writer transfers, reproduce clipboard discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
