---
id: "202612291110-T5ZTSP"
title: "Audit Writer arrow travel across merged table cells"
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
  updated_at: "2026-12-29T11:10:51.371Z"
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
    body: "Start: Reproduce and correct Writer table tracking in existing arrow navigation."
events:
  -
    type: "status"
    at: "2026-12-29T11:10:52.044Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer table tracking in existing arrow navigation."
doc_version: 3
doc_updated_at: "2026-12-29T11:10:52.044Z"
doc_updated_by: "CODER"
description: "Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences."
sections:
  Summary: |-
    Audit Writer arrow travel across merged table cells

    Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences.
  Scope: |-
    - In scope: Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences.
    - Out of scope: unrelated refactors not required for "Audit Writer arrow travel across merged table cells".
  Plan: "Compare Writer table transitions to pinned Writer, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close."
  Verify Steps: |-
    1. Compare arrow travel with pinned Writer cursor and layout source.
    2. Run targeted Writer navigation tests including a table boundary regression.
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

Audit Writer arrow travel across merged table cells

Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences.

## Scope

- In scope: Compare existing Writer vertical arrow navigation, caret position and viewport behavior at merged table boundaries against the pinned source. Reproduce and fix confirmed differences.
- Out of scope: unrelated refactors not required for "Audit Writer arrow travel across merged table cells".

## Plan

Compare Writer table transitions to pinned Writer, reproduce discrepancies in targeted tests, fix existing cursor travel, run targeted checks and close.

## Verify Steps

1. Compare arrow travel with pinned Writer cursor and layout source.
2. Run targeted Writer navigation tests including a table boundary regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
