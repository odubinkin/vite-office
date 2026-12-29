---
id: "202612291103-2X6BQG"
title: "Align Calc formula reference boundary tracking with upstream"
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
  updated_at: "2026-12-29T11:04:04.974Z"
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
    body: "Start: Reproduce and correct reference boundary tracking in existing Calc drags."
events:
  -
    type: "status"
    at: "2026-12-29T11:04:05.348Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct reference boundary tracking in existing Calc drags."
doc_version: 3
doc_updated_at: "2026-12-29T11:04:05.348Z"
doc_updated_by: "CODER"
description: "Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release."
sections:
  Summary: |-
    Align Calc formula reference boundary tracking with upstream

    Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release.
  Scope: |-
    - In scope: Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release.
    - Out of scope: unrelated refactors not required for "Align Calc formula reference boundary tracking with upstream".
  Plan: "Compare reference boundary transitions to pinned Calc, reproduce discrepancies in targeted tests, fix existing pointer tracking, run targeted checks and close."
  Verify Steps: |-
    1. Compare pointer transitions with pinned Calc grid source.
    2. Run targeted Calc range finder tests including a reference boundary regression.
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

Align Calc formula reference boundary tracking with upstream

Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release.

## Scope

- In scope: Audit and correct existing Calc range finder hit testing and range updates at reference and sheet boundaries, including hidden cells and mouse release.
- Out of scope: unrelated refactors not required for "Align Calc formula reference boundary tracking with upstream".

## Plan

Compare reference boundary transitions to pinned Calc, reproduce discrepancies in targeted tests, fix existing pointer tracking, run targeted checks and close.

## Verify Steps

1. Compare pointer transitions with pinned Calc grid source.
2. Run targeted Calc range finder tests including a reference boundary regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
