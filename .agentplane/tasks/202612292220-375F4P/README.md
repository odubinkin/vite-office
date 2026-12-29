---
id: "202612292220-375F4P"
title: "Match Calc input line and cell edit selection feedback"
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
  updated_at: "2026-12-29T22:20:48.657Z"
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
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScInputHandler and EditView and test in Chrome."
events:
  -
    type: "status"
    at: "2026-12-29T22:20:49.017Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScInputHandler and EditView and test in Chrome."
doc_version: 3
doc_updated_at: "2026-12-29T22:20:49.017Z"
doc_updated_by: "CODER"
description: "Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests."
sections:
  Summary: |-
    Match Calc input line and cell edit selection feedback

    Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests.
  Scope: |-
    - In scope: Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests.
    - Out of scope: unrelated refactors not required for "Match Calc input line and cell edit selection feedback".
  Plan: "Compare navigation and selection against pinned ScInputHandler and EditView. Reproduce differences in the Calc edit selection. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc edit selection unit tests and Calc edit selection Chrome scenarios, scoped ESLint, Prettier and git diff --check."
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

Match Calc input line and cell edit selection feedback

Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests.

## Scope

- In scope: Compare existing Calc input line and grid editing selection, scroll and visible range feedback with pinned input handler and EditView. Repair confirmed mismatches and verify in targeted browser and unit tests.
- Out of scope: unrelated refactors not required for "Match Calc input line and cell edit selection feedback".

## Plan

Compare navigation and selection against pinned ScInputHandler and EditView. Reproduce differences in the Calc edit selection. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc edit selection unit tests and Calc edit selection Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
