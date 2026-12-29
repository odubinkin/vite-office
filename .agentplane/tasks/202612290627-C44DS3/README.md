---
id: "202612290627-C44DS3"
title: "Audit Calc arrow travel and selection against native view code"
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
  updated_at: "2026-12-29T06:27:46.426Z"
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
    body: "Start: audit Calc travel against pinned source and verify existing grid interaction."
events:
  -
    type: "status"
    at: "2026-12-29T06:27:46.808Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: audit Calc travel against pinned source and verify existing grid interaction."
doc_version: 3
doc_updated_at: "2026-12-29T06:27:46.808Z"
doc_updated_by: "CODER"
description: "Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests."
sections:
  Summary: |-
    Audit Calc arrow travel and selection against native view code

    Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests.
  Scope: |-
    - In scope: Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Calc arrow travel and selection against native view code".
  Plan: "Compare arrow motion and selection against native Calc view code, repair confirmed differences in the existing command path and prove with targeted tests."
  Verify Steps: "Run focused Calc travel unit and browser tests, production build, scoped lint and git diff --check. Compare with pinned Calc view sources."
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

Audit Calc arrow travel and selection against native view code

Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests.

## Scope

- In scope: Check existing Calc grid cursor and range motion against the pinned view implementation, repair demonstrated discrepancies, and cover with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Calc arrow travel and selection against native view code".

## Plan

Compare arrow motion and selection against native Calc view code, repair confirmed differences in the existing command path and prove with targeted tests.

## Verify Steps

Run focused Calc travel unit and browser tests, production build, scoped lint and git diff --check. Compare with pinned Calc view sources.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
