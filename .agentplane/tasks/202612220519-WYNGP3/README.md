---
id: "202612220519-WYNGP3"
title: "Audit Writer and Calc popup drag release"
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
  updated_at: "2026-12-22T05:19:17.255Z"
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
    body: "Start: compare context menu drag gestures and release with VCL."
events:
  -
    type: "status"
    at: "2026-12-22T05:19:17.710Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare context menu drag gestures and release with VCL."
doc_version: 3
doc_updated_at: "2026-12-22T05:19:17.710Z"
doc_updated_by: "CODER"
description: "Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions."
sections:
  Summary: |-
    Audit Writer and Calc popup drag release

    Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions.
  Scope: |-
    - In scope: Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc popup drag release".
  Plan: "Compare popup press, release, drag and focus in both suites with native VCL. Reproduce and fix discrepancies on connected commands and verify focused tests."
  Verify Steps: "Trace VCL menu press and release paths. Run targeted shared popup and Writer and Calc browser checks, lint, types and whitespace."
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

Audit Writer and Calc popup drag release

Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions.

## Scope

- In scope: Compare existing context popup and toolbar submenu press, release, cancellation, modifiers and focus with upstream. Fix verified differences without expanding commands or changing dialogs and file actions.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc popup drag release".

## Plan

Compare popup press, release, drag and focus in both suites with native VCL. Reproduce and fix discrepancies on connected commands and verify focused tests.

## Verify Steps

Trace VCL menu press and release paths. Run targeted shared popup and Writer and Calc browser checks, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
