---
id: "202612291518-5SFA8Q"
title: "Audit Calc cursor travel through marked cells"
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
  updated_at: "2026-12-29T15:18:48.978Z"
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
    body: "Start: Review selected range keyboard travel against pinned Calc source and exercise actual grid."
events:
  -
    type: "status"
    at: "2026-12-29T15:18:49.419Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Review selected range keyboard travel against pinned Calc source and exercise actual grid."
doc_version: 3
doc_updated_at: "2026-12-29T15:18:49.419Z"
doc_updated_by: "CODER"
description: "Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests."
sections:
  Summary: |-
    Audit Calc cursor travel through marked cells

    Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests.
  Scope: |-
    - In scope: Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel through marked cells".
  Plan: "Trace native marked cell travel and browser entry points. Reproduce confirmed mismatches, fix cursor and selection state, and verify direction changes and ordinary travel."
  Verify Steps: |-
    1. Compare pinned tabview3.cxx and marked cell traversal implementations.
    2. Run targeted Calc tests and Chrome scenarios for keyboard travel.
    3. Run ESLint, Prettier and git diff --check.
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

Audit Calc cursor travel through marked cells

Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests.

## Scope

- In scope: Compare existing Tab, Enter and arrow travel in marked cells with pinned Calc. Repair confirmed differences in movement and selection retention with focused regression tests.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel through marked cells".

## Plan

Trace native marked cell travel and browser entry points. Reproduce confirmed mismatches, fix cursor and selection state, and verify direction changes and ordinary travel.

## Verify Steps

1. Compare pinned tabview3.cxx and marked cell traversal implementations.
2. Run targeted Calc tests and Chrome scenarios for keyboard travel.
3. Run ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
