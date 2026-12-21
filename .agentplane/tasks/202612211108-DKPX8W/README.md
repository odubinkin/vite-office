---
id: "202612211108-DKPX8W"
title: "Audit Calc sheet tab selection and scrolling"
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
  updated_at: "2026-12-21T11:08:15.702Z"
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
    body: "Start: compare Calc sheet navigation, selection and tab viewport behavior with upstream."
events:
  -
    type: "status"
    at: "2026-12-21T11:08:16.108Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc sheet navigation, selection and tab viewport behavior with upstream."
doc_version: 3
doc_updated_at: "2026-12-21T11:08:16.108Z"
doc_updated_by: "CODER"
description: "Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact."
sections:
  Summary: |-
    Audit Calc sheet tab selection and scrolling

    Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact.
  Scope: |-
    - In scope: Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact.
    - Out of scope: unrelated refactors not required for "Audit Calc sheet tab selection and scrolling".
  Plan: "Check Calc tab scrolling, multiple sheet selection and keyboard travel against TabBar and ScTabControl, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Inspect native Calc and TabBar handlers. Run focused sheet navigation unit and browser tests. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc sheet tab selection and scrolling

Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact.

## Scope

- In scope: Compare connected sheet tabs and their navigation buttons with upstream. Correct selection, focus and scrolling mismatches, leaving dialogs and file workflows intact.
- Out of scope: unrelated refactors not required for "Audit Calc sheet tab selection and scrolling".

## Plan

Check Calc tab scrolling, multiple sheet selection and keyboard travel against TabBar and ScTabControl, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Inspect native Calc and TabBar handlers. Run focused sheet navigation unit and browser tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
