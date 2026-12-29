---
id: "202612291535-HDWDYV"
title: "Align Calc function wizard and document properties notebook behavior"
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
  updated_at: "2026-12-29T15:36:03.739Z"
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
    body: "Start: Audit existing Calc function wizard and document properties surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T15:36:04.099Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc function wizard and document properties surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T15:36:04.099Z"
doc_updated_by: "CODER"
description: "Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests."
sections:
  Summary: |-
    Align Calc function wizard and document properties notebook behavior

    Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests.
  Scope: |-
    - In scope: Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests.
    - Out of scope: unrelated refactors not required for "Align Calc function wizard and document properties notebook behavior".
  Plan: "Inspect Calc function wizard and document properties rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc function wizard and document properties dialog with shared UI and pinned VCL tab behavior.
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

Align Calc function wizard and document properties notebook behavior

Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests.

## Scope

- In scope: Audit keyboard travel, focus and compact layout in existing Calc function wizard and document properties. Preserve sheet range selection and verify with targeted browser tests.
- Out of scope: unrelated refactors not required for "Align Calc function wizard and document properties notebook behavior".

## Plan

Inspect Calc function wizard and document properties rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc function wizard and document properties dialog with shared UI and pinned VCL tab behavior.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
