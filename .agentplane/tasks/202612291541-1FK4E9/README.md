---
id: "202612291541-1FK4E9"
title: "Audit Calc reference picking in validation and named ranges"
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
  updated_at: "2026-12-29T15:41:53.753Z"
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
    body: "Start: Audit existing Calc validation and name reference picker surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T15:41:54.108Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc validation and name reference picker surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T15:41:54.108Z"
doc_updated_by: "CODER"
description: "Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage."
sections:
  Summary: |-
    Audit Calc reference picking in validation and named ranges

    Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage.
  Scope: |-
    - In scope: Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage.
    - Out of scope: unrelated refactors not required for "Audit Calc reference picking in validation and named ranges".
  Plan: "Inspect Calc validation and name reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc validation and name reference picker dialog with shared UI and pinned Calc reference handling.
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

Audit Calc reference picking in validation and named ranges

Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage.

## Scope

- In scope: Compare existing validation and name dialog reference picking, focus, selection and collapse behavior with pinned Calc. Repair demonstrated discrepancies and add targeted coverage.
- Out of scope: unrelated refactors not required for "Audit Calc reference picking in validation and named ranges".

## Plan

Inspect Calc validation and name reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc validation and name reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
