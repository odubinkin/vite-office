---
id: "202612300143-F293YH"
title: "Keep Calc data selection popup usable at grid edges"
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
  updated_at: "2026-12-30T01:44:05.322Z"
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
    body: "Start: Audit and correct Calc data selection popup geometry and cursor travel."
events:
  -
    type: "status"
    at: "2026-12-30T01:44:05.679Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit and correct Calc data selection popup geometry and cursor travel."
doc_version: 3
doc_updated_at: "2026-12-30T01:44:05.679Z"
doc_updated_by: "CODER"
description: "Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage."
sections:
  Summary: |-
    Keep Calc data selection popup usable at grid edges

    Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage.
  Scope: |-
    - In scope: Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage.
    - Out of scope: unrelated refactors not required for "Keep Calc data selection popup usable at grid edges".
  Plan: "Trace LaunchDataSelectMenu and VCL tree behavior, reproduce clipped long lists in Chrome, keep choices reachable without scrolling the sheet, and verify keyboard selection and dismissal."
  Verify Steps: "Compare pinned Calc and VCL. Run targeted validation unit tests and Chrome popup scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Keep Calc data selection popup usable at grid edges

Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage.

## Scope

- In scope: Audit existing Calc data selection popup sizing, placement, scrolling and keyboard travel against upstream. Correct confirmed discrepancies with focused coverage.
- Out of scope: unrelated refactors not required for "Keep Calc data selection popup usable at grid edges".

## Plan

Trace LaunchDataSelectMenu and VCL tree behavior, reproduce clipped long lists in Chrome, keep choices reachable without scrolling the sheet, and verify keyboard selection and dismissal.

## Verify Steps

Compare pinned Calc and VCL. Run targeted validation unit tests and Chrome popup scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
