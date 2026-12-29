---
id: "202612291530-4K4258"
title: "Align existing Calc data dialog notebooks with VCL"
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
  updated_at: "2026-12-29T15:31:17.330Z"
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
    body: "Start: Audit existing Calc sort, subtotal and validation surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T15:31:17.796Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc sort, subtotal and validation surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T15:31:17.796Z"
doc_updated_by: "CODER"
description: "Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests."
sections:
  Summary: |-
    Align existing Calc data dialog notebooks with VCL

    Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests.
  Scope: |-
    - In scope: Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests.
    - Out of scope: unrelated refactors not required for "Align existing Calc data dialog notebooks with VCL".
  Plan: "Inspect Calc sort, subtotal and validation rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc sort, subtotal and validation dialog with shared UI and pinned VCL tab behavior.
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

Align existing Calc data dialog notebooks with VCL

Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests.

## Scope

- In scope: Audit existing Calc data dialogs including sorting for opaque surfaces, compact layouts and keyboard behavior. Repair discrepancies and verify using targeted tests.
- Out of scope: unrelated refactors not required for "Align existing Calc data dialog notebooks with VCL".

## Plan

Inspect Calc sort, subtotal and validation rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc sort, subtotal and validation dialog with shared UI and pinned VCL tab behavior.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
