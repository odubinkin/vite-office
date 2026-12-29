---
id: "202612291622-X0P8B3"
title: "Align Calc Navigator dock and keyboard access on compact sheets"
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
  updated_at: "2026-12-29T16:22:40.873Z"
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
    body: "Start: Audit existing Calc Navigator surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T16:22:41.231Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc Navigator surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T16:22:41.231Z"
doc_updated_by: "CODER"
description: "Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests."
sections:
  Summary: |-
    Align Calc Navigator dock and keyboard access on compact sheets

    Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests.
  Scope: |-
    - In scope: Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc Navigator dock and keyboard access on compact sheets".
  Plan: "Inspect Calc Navigator rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc Navigator dialog with shared UI and pinned Calc navigation.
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

Align Calc Navigator dock and keyboard access on compact sheets

Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests.

## Scope

- In scope: Audit connected Calc Navigator controls, compare pinned navigation, correct compact access and keyboard defects with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc Navigator dock and keyboard access on compact sheets".

## Plan

Inspect Calc Navigator rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc Navigator dialog with shared UI and pinned Calc navigation.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
