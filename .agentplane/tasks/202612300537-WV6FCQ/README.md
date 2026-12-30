---
id: "202612300537-WV6FCQ"
title: "Align Calc Calculate spin controls and precision toggling with upstream"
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
  updated_at: "2026-12-30T05:38:57.933Z"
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
    body: "Start: align the existing Calc iteration count and general precision entries with the pinned integer spin controls and adjustment bounds."
events:
  -
    type: "status"
    at: "2026-12-30T05:38:58.309Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align the existing Calc iteration count and general precision entries with the pinned integer spin controls and adjustment bounds."
doc_version: 3
doc_updated_at: "2026-12-30T05:38:58.309Z"
doc_updated_by: "CODER"
description: "Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings."
sections:
  Summary: |-
    Align Calc Calculate spin controls and precision toggling with upstream

    Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings.
  Scope: |-
    - In scope: Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings.
    - Out of scope: unrelated refactors not required for "Align Calc Calculate spin controls and precision toggling with upstream".
  Plan: "1. CODER confirm source adjustments, spin keys and draft normalization. 2. Restore formatted integer entry behavior, shared pointer and wheel controls for iteration count and decimal precision, preserving enable, reset and save semantics. 3. Verify with targeted browser and Calc checks."
  Verify Steps: "Compare pinned optcalculatepage, Calc and VCL spin handling. Run targeted Calc options tests, Chrome settings scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc Calculate spin controls and precision toggling with upstream

Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings.

## Scope

- In scope: Compare iteration count and general decimal precision controls with Calc and VCL. Restore native draft, bounds and focus behavior for existing settings.
- Out of scope: unrelated refactors not required for "Align Calc Calculate spin controls and precision toggling with upstream".

## Plan

1. CODER confirm source adjustments, spin keys and draft normalization. 2. Restore formatted integer entry behavior, shared pointer and wheel controls for iteration count and decimal precision, preserving enable, reset and save semantics. 3. Verify with targeted browser and Calc checks.

## Verify Steps

Compare pinned optcalculatepage, Calc and VCL spin handling. Run targeted Calc options tests, Chrome settings scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
