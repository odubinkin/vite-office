---
id: "202612291434-K5BDGK"
title: "Align Calc Format Cells keyboard navigation and compact layout"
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
  updated_at: "2026-12-29T14:34:39.031Z"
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
    body: "Start: Validate Calc Format Cells geometry and keyboard navigation against the native notebook."
events:
  -
    type: "status"
    at: "2026-12-29T14:34:39.441Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Validate Calc Format Cells geometry and keyboard navigation against the native notebook."
doc_version: 3
doc_updated_at: "2026-12-29T14:34:39.441Z"
doc_updated_by: "CODER"
description: "Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior."
sections:
  Summary: |-
    Align Calc Format Cells keyboard navigation and compact layout

    Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior.
  Scope: |-
    - In scope: Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior.
    - Out of scope: unrelated refactors not required for "Align Calc Format Cells keyboard navigation and compact layout".
  Plan: "Trace Calc Format Cells and compare keyboard handling to pinned VCL. Reproduce compact layout issues, align shared panels and keyboard behavior, then verify affected formatting commands."
  Verify Steps: |-
    1. Compare native tab behavior and shared application dialog styles.
    2. Run targeted Calc format cells tests and Chrome checks at desktop and compact sizes.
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

Align Calc Format Cells keyboard navigation and compact layout

Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior.

## Scope

- In scope: Audit connected Format Cells pages for clipped fields, unreachable actions, cross-page scroll and tab handling. Repair confirmed mismatches and verify existing formatting behavior.
- Out of scope: unrelated refactors not required for "Align Calc Format Cells keyboard navigation and compact layout".

## Plan

Trace Calc Format Cells and compare keyboard handling to pinned VCL. Reproduce compact layout issues, align shared panels and keyboard behavior, then verify affected formatting commands.

## Verify Steps

1. Compare native tab behavior and shared application dialog styles.
2. Run targeted Calc format cells tests and Chrome checks at desktop and compact sizes.
3. Run ESLint, Prettier and git diff --check on changes.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
