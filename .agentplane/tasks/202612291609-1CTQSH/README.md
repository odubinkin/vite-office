---
id: "202612291609-1CTQSH"
title: "Align Calc Multiple Operations dialog and reference selection"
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
  updated_at: "2026-12-29T16:10:09.196Z"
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
    body: "Start: Audit existing Calc Multiple Operations reference picker surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T16:10:09.592Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc Multiple Operations reference picker surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T16:10:09.592Z"
doc_updated_by: "CODER"
description: "Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests."
sections:
  Summary: |-
    Align Calc Multiple Operations dialog and reference selection

    Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests.
  Scope: |-
    - In scope: Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc Multiple Operations dialog and reference selection".
  Plan: "Inspect Calc Multiple Operations reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc Multiple Operations reference picker dialog with shared UI and pinned Calc reference handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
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

Align Calc Multiple Operations dialog and reference selection

Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests.

## Scope

- In scope: Compare the existing Multiple Operations panel to pinned Calc, fix layout and reference interaction and cover the changes with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc Multiple Operations dialog and reference selection".

## Plan

Inspect Calc Multiple Operations reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc Multiple Operations reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
