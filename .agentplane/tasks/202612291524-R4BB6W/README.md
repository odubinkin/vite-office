---
id: "202612291524-R4BB6W"
title: "Audit Calc page style dialog layout and keyboard travel"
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
  updated_at: "2026-12-29T15:25:02.757Z"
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
    body: "Start: Audit existing Calc page style surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T15:25:03.121Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc page style surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T15:25:03.121Z"
doc_updated_by: "CODER"
description: "Check existing Calc page style dialog surfaces, compact layout and tab shortcuts against app conventions and pinned upstream. Repair verified discrepancies with targeted tests."
sections:
  Summary: |-
    Audit Calc page style dialog layout and keyboard travel

    Check existing Calc page style dialog surfaces, compact layout and tab shortcuts against app conventions and pinned upstream. Repair verified discrepancies with targeted tests.
  Scope: |-
    - In scope: Check existing Calc page style dialog surfaces, compact layout and tab shortcuts against app conventions and pinned upstream. Repair verified discrepancies with targeted tests.
    - Out of scope: unrelated refactors not required for "Audit Calc page style dialog layout and keyboard travel".
  Plan: "Inspect Calc page style rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc page style dialog with shared UI and pinned VCL tab behavior.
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

Audit Calc page style dialog layout and keyboard travel

Check existing Calc page style dialog surfaces, compact layout and tab shortcuts against app conventions and pinned upstream. Repair verified discrepancies with targeted tests.

## Scope

- In scope: Check existing Calc page style dialog surfaces, compact layout and tab shortcuts against app conventions and pinned upstream. Repair verified discrepancies with targeted tests.
- Out of scope: unrelated refactors not required for "Audit Calc page style dialog layout and keyboard travel".

## Plan

Inspect Calc page style rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc page style dialog with shared UI and pinned VCL tab behavior.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
