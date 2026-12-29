---
id: "202612292226-FMCT8C"
title: "Audit Calc cell to formula line selection and focus transitions"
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
  updated_at: "2026-12-29T22:26:48.818Z"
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
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScInputHandler and test in Chrome."
events:
  -
    type: "status"
    at: "2026-12-29T22:26:49.179Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScInputHandler and test in Chrome."
doc_version: 3
doc_updated_at: "2026-12-29T22:26:49.179Z"
doc_updated_by: "CODER"
description: "Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling."
sections:
  Summary: |-
    Audit Calc cell to formula line selection and focus transitions

    Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling.
  Scope: |-
    - In scope: Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling.
    - Out of scope: unrelated refactors not required for "Audit Calc cell to formula line selection and focus transitions".
  Plan: "Compare cell to input line selection and focus against pinned ScInputHandler. Reproduce differences in the Calc editing. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc editing unit tests and Calc editing Chrome scenarios, scoped ESLint, Prettier and git diff --check."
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

Audit Calc cell to formula line selection and focus transitions

Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling.

## Scope

- In scope: Compare existing Calc cell input, formula line selection and edit mode transitions with pinned ScInputHandler and input window. Repair confirmed mismatches and cover focus, selection, and scrolling.
- Out of scope: unrelated refactors not required for "Audit Calc cell to formula line selection and focus transitions".

## Plan

Compare cell to input line selection and focus against pinned ScInputHandler. Reproduce differences in the Calc editing. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc editing unit tests and Calc editing Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
