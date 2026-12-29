---
id: "202612291005-F4HC3A"
title: "Audit plain text copies of Writer table selections"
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
  updated_at: "2026-12-29T10:05:43.262Z"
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
    at: "2026-12-29T10:05:45.163Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Writer table command selection boundaries using pinned sources and targeted regressions."
doc_version: 3
doc_updated_at: "2026-12-29T10:05:45.163Z"
doc_updated_by: "CODER"
description: "Trace existing text clipboard export through Writer table content including nested cells, fix confirmed differences against pinned Writer and add focused checks."
sections:
  Summary: |-
    Audit plain text copies of Writer table selections

    Trace existing text clipboard export through Writer table content including nested cells, fix confirmed differences against pinned Writer and add focused checks.
  Scope: |-
    - In scope: Trace existing text clipboard export through Writer table content including nested cells, fix confirmed differences against pinned Writer and add focused checks.
    - Out of scope: unrelated refactors not required for "Audit plain text copies of Writer table selections".
  Plan: "Trace selected table boxes through Writer text transfer, reproduce plain text clipboard discrepancies, correct affected range handling and add targeted regression coverage."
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

Audit plain text copies of Writer table selections

Trace existing text clipboard export through Writer table content including nested cells, fix confirmed differences against pinned Writer and add focused checks.

## Scope

- In scope: Trace existing text clipboard export through Writer table content including nested cells, fix confirmed differences against pinned Writer and add focused checks.
- Out of scope: unrelated refactors not required for "Audit plain text copies of Writer table selections".

## Plan

Trace selected table boxes through Writer text transfer, reproduce plain text clipboard discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Writer selection handling. Run targeted Writer regression tests for whole and partial selection behavior, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
