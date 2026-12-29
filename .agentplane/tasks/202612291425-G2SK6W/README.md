---
id: "202612291425-G2SK6W"
title: "Align Calc and Writer character formatting dialog layouts and tab navigation"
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
  updated_at: "2026-12-29T14:26:05.902Z"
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
    body: "Start: Validate character dialog geometry and keyboard navigation on the two editor surfaces."
events:
  -
    type: "status"
    at: "2026-12-29T14:26:06.277Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Validate character dialog geometry and keyboard navigation on the two editor surfaces."
doc_version: 3
doc_updated_at: "2026-12-29T14:26:06.277Z"
doc_updated_by: "CODER"
description: "Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set."
sections:
  Summary: |-
    Align Calc and Writer character formatting dialog layouts and tab navigation

    Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set.
  Scope: |-
    - In scope: Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set.
    - Out of scope: unrelated refactors not required for "Align Calc and Writer character formatting dialog layouts and tab navigation".
  Plan: "Trace the two character notebooks and compare keyboard handling to pinned VCL. Reproduce compact layout issues, align shared panels and keyboard behavior, then verify affected formatting commands."
  Verify Steps: |-
    1. Compare native tab behavior and shared application dialog styles.
    2. Run targeted Calc and Writer character formatting tests and Chrome checks at desktop and compact sizes.
    3. Run ESLint, Prettier and git diff --check on changes.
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

Align Calc and Writer character formatting dialog layouts and tab navigation

Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set.

## Scope

- In scope: Review both connected character formatting dialogs for clipped controls, inconsistent action bars and keyboard tab behavior. Verify compact and desktop layouts without expanding the command set.
- Out of scope: unrelated refactors not required for "Align Calc and Writer character formatting dialog layouts and tab navigation".

## Plan

Trace the two character notebooks and compare keyboard handling to pinned VCL. Reproduce compact layout issues, align shared panels and keyboard behavior, then verify affected formatting commands.

## Verify Steps

1. Compare native tab behavior and shared application dialog styles.
2. Run targeted Calc and Writer character formatting tests and Chrome checks at desktop and compact sizes.
3. Run ESLint, Prettier and git diff --check on changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
