---
id: "202612291709-CYQDCE"
title: "Align Writer arrow travel across mixed table and cell writing modes"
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
  updated_at: "2026-12-29T17:09:50.205Z"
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
    body: "Start: Reproduce and correct Writer navigation across mixed table and cell directions."
events:
  -
    type: "status"
    at: "2026-12-29T17:09:50.573Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer navigation across mixed table and cell directions."
doc_version: 3
doc_updated_at: "2026-12-29T17:09:50.573Z"
doc_updated_by: "CODER"
description: "Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests."
sections:
  Summary: |-
    Align Writer arrow travel across mixed table and cell writing modes

    Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests.
  Scope: |-
    - In scope: Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests.
    - Out of scope: unrelated refactors not required for "Align Writer arrow travel across mixed table and cell writing modes".
  Plan: "Compare Writer travel in mixed writing modes against pinned upstream, reproduce and fix incorrect destinations, run targeted checks and close."
  Verify Steps: |-
    1. Compare mixed direction table travel with pinned Writer source.
    2. Run targeted Writer unit and browser tests including mixed direction arrow movement.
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

Align Writer arrow travel across mixed table and cell writing modes

Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests.

## Scope

- In scope: Check existing arrow paths across tables and cells with different writing directions against LibreOffice, correct discrepancies and cover them in focused tests.
- Out of scope: unrelated refactors not required for "Align Writer arrow travel across mixed table and cell writing modes".

## Plan

Compare Writer travel in mixed writing modes against pinned upstream, reproduce and fix incorrect destinations, run targeted checks and close.

## Verify Steps

1. Compare mixed direction table travel with pinned Writer source.
2. Run targeted Writer unit and browser tests including mixed direction arrow movement.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
