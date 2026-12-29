---
id: "202612291603-948E95"
title: "Align Calc statistical dialog reference fields and compact layout"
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
  updated_at: "2026-12-29T16:03:14.401Z"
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
    body: "Start: Audit existing Calc statistical dialog reference picker surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T16:03:14.767Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc statistical dialog reference picker surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T16:03:14.767Z"
doc_updated_by: "CODER"
description: "Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome."
sections:
  Summary: |-
    Align Calc statistical dialog reference fields and compact layout

    Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome.
  Scope: |-
    - In scope: Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome.
    - Out of scope: unrelated refactors not required for "Align Calc statistical dialog reference fields and compact layout".
  Plan: "Inspect Calc statistical dialog reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc statistical dialog reference picker dialog with shared UI and pinned Calc reference handling.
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

Align Calc statistical dialog reference fields and compact layout

Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome.

## Scope

- In scope: Audit existing statistical tools against pinned Calc. Repair confirmed discrepancies in field ownership, picker activation, dialog layout and keyboard behavior. Validate on targeted tests and Chrome.
- Out of scope: unrelated refactors not required for "Align Calc statistical dialog reference fields and compact layout".

## Plan

Inspect Calc statistical dialog reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc statistical dialog reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
