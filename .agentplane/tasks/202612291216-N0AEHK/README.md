---
id: "202612291216-N0AEHK"
title: "Align shared menu bar keyboard activation and travel with VCL"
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
  updated_at: "2026-12-29T12:16:56.031Z"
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
    body: "Start: Reproduce and correct existing menu bar and submenu keyboard handling."
events:
  -
    type: "status"
    at: "2026-12-29T12:16:56.394Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing menu bar and submenu keyboard handling."
doc_version: 3
doc_updated_at: "2026-12-29T12:16:56.394Z"
doc_updated_by: "CODER"
description: "Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests."
sections:
  Summary: |-
    Align shared menu bar keyboard activation and travel with VCL

    Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests.
  Scope: |-
    - In scope: Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests.
    - Out of scope: unrelated refactors not required for "Align shared menu bar keyboard activation and travel with VCL".
  Plan: "Compare menu activation and travel with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu keyboard behavior, run targeted checks and close."
  Verify Steps: |-
    1. Compare menu bar and submenu keyboard input with pinned VCL.
    2. Run targeted shared menu tests including keyboard regressions.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Align shared menu bar keyboard activation and travel with VCL

Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests.

## Scope

- In scope: Compare shared Writer and Calc menu bar and submenu keys with pinned VCL, correct existing navigation and activation discrepancies and verify with targeted tests.
- Out of scope: unrelated refactors not required for "Align shared menu bar keyboard activation and travel with VCL".

## Plan

Compare menu activation and travel with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu keyboard behavior, run targeted checks and close.

## Verify Steps

1. Compare menu bar and submenu keyboard input with pinned VCL.
2. Run targeted shared menu tests including keyboard regressions.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
