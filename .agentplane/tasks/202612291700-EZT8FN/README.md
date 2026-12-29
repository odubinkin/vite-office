---
id: "202612291700-EZT8FN"
title: "Align vertical Writer table travel with rendered cells"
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
  updated_at: "2026-12-29T17:00:44.000Z"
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
    body: "Start: Reproduce and correct Writer vertical travel across table cells."
events:
  -
    type: "status"
    at: "2026-12-29T17:00:44.360Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer vertical travel across table cells."
doc_version: 3
doc_updated_at: "2026-12-29T17:00:44.360Z"
doc_updated_by: "CODER"
description: "Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests."
sections:
  Summary: |-
    Align vertical Writer table travel with rendered cells

    Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests.
  Scope: |-
    - In scope: Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests.
    - Out of scope: unrelated refactors not required for "Align vertical Writer table travel with rendered cells".
  Plan: "Compare vertical Writer travel to pinned layout and cursor sources, reproduce and fix discrepancies across uneven cells, test and close."
  Verify Steps: |-
    1. Compare vertical table navigation with pinned Writer source.
    2. Run targeted Writer unit and browser tests including vertical table travel.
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

Align vertical Writer table travel with rendered cells

Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests.

## Scope

- In scope: Compare existing Writer arrow navigation across uneven and merged cells with upstream, correct discrepancies and verify through targeted tests.
- Out of scope: unrelated refactors not required for "Align vertical Writer table travel with rendered cells".

## Plan

Compare vertical Writer travel to pinned layout and cursor sources, reproduce and fix discrepancies across uneven cells, test and close.

## Verify Steps

1. Compare vertical table navigation with pinned Writer source.
2. Run targeted Writer unit and browser tests including vertical table travel.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
