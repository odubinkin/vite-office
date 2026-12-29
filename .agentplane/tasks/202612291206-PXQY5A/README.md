---
id: "202612291206-PXQY5A"
title: "Align Writer and Calc overflow menu state and navigation"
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
  updated_at: "2026-12-29T12:08:49.110Z"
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
    body: "Start: Reproduce and correct existing overflow command navigation."
events:
  -
    type: "status"
    at: "2026-12-29T12:08:51.954Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct existing overflow command navigation."
doc_version: 3
doc_updated_at: "2026-12-29T12:08:51.954Z"
doc_updated_by: "CODER"
description: "Compare existing clipped toolbar command states, keyboard selection and activation with pinned VCL. Correct confirmed discrepancies and verify focus and command execution in the browser."
sections:
  Summary: |-
    Align Writer and Calc overflow menu state and navigation

    Compare existing clipped toolbar command states, keyboard selection and activation with pinned VCL. Correct confirmed discrepancies and verify focus and command execution in the browser.
  Scope: |-
    - In scope: Compare existing clipped toolbar command states, keyboard selection and activation with pinned VCL. Correct confirmed discrepancies and verify focus and command execution in the browser.
    - Out of scope: unrelated refactors not required for "Align Writer and Calc overflow menu state and navigation".
  Plan: "Compare overflow menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing toolbar menu behavior, run targeted checks and close."
  Verify Steps: |-
    1. Compare overflow item states and navigation with pinned VCL.
    2. Run targeted shared toolbar tests including a browser regression.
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

Align Writer and Calc overflow menu state and navigation

Compare existing clipped toolbar command states, keyboard selection and activation with pinned VCL. Correct confirmed discrepancies and verify focus and command execution in the browser.

## Scope

- In scope: Compare existing clipped toolbar command states, keyboard selection and activation with pinned VCL. Correct confirmed discrepancies and verify focus and command execution in the browser.
- Out of scope: unrelated refactors not required for "Align Writer and Calc overflow menu state and navigation".

## Plan

Compare overflow menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing toolbar menu behavior, run targeted checks and close.

## Verify Steps

1. Compare overflow item states and navigation with pinned VCL.
2. Run targeted shared toolbar tests including a browser regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
