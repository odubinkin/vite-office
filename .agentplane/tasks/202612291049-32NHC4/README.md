---
id: "202612291049-32NHC4"
title: "Audit Calc reference outline mouse interaction"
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
  updated_at: "2026-12-29T10:49:50.776Z"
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
    at: "2026-12-29T10:49:51.377Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Calc table command selection boundaries using pinned sources and targeted regressions."
doc_version: 3
doc_updated_at: "2026-12-29T10:49:51.377Z"
doc_updated_by: "CODER"
description: "Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests."
sections:
  Summary: |-
    Audit Calc reference outline mouse interaction

    Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests.
  Scope: |-
    - In scope: Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Calc reference outline mouse interaction".
  Plan: "Trace range finder mouse interaction through Calc commands, reproduce reference outline discrepancies, correct affected range handling and add targeted regression coverage."
  Verify Steps: "Compare against pinned Calc selection handling. Run targeted Calc regression tests for reference hit testing and drag behavior, scoped ESLint, Prettier and git diff --check."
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

Audit Calc reference outline mouse interaction

Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests.

## Scope

- In scope: Compare existing Calc range finder outline hit testing and drag behavior for merged and mirrored sheets with pinned upstream. Fix confirmed discrepancies and verify through targeted tests.
- Out of scope: unrelated refactors not required for "Audit Calc reference outline mouse interaction".

## Plan

Trace range finder mouse interaction through Calc commands, reproduce reference outline discrepancies, correct affected range handling and add targeted regression coverage.

## Verify Steps

Compare against pinned Calc selection handling. Run targeted Calc regression tests for reference hit testing and drag behavior, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
