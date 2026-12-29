---
id: "202612290938-0AYZ97"
title: "Audit Writer table commands on full selections across spans"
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
  updated_at: "2026-12-29T09:38:47.166Z"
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
    at: "2026-12-29T09:38:47.617Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
doc_version: 3
doc_updated_at: "2026-12-29T09:38:47.617Z"
doc_updated_by: "CODER"
description: "Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies."
sections:
  Summary: |-
    Audit Writer table commands on full selections across spans

    Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies.
  Scope: |-
    - In scope: Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer table commands on full selections across spans".
  Plan: "Trace selected table boxes through Writer commands, reproduce covered endpoint discrepancies, correct affected range handling and add targeted regression coverage."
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

Audit Writer table commands on full selections across spans

Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies.

## Scope

- In scope: Compare connected Writer table actions against the pinned source when covered cells hide selection endpoints and correct confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer table commands on full selections across spans".

## Plan

Trace selected table boxes through Writer commands, reproduce covered endpoint discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
