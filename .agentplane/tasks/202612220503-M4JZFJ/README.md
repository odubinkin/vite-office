---
id: "202612220503-M4JZFJ"
title: "Audit shared menu pointer and keyboard transitions"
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
  updated_at: "2026-12-22T05:03:28.808Z"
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
    body: "Start: inspect Writer and Calc shared menu pointer and keyboard transitions."
events:
  -
    type: "status"
    at: "2026-12-22T05:03:30.145Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc shared menu pointer and keyboard transitions."
doc_version: 3
doc_updated_at: "2026-12-22T05:03:30.145Z"
doc_updated_by: "CODER"
description: "Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling."
sections:
  Summary: |-
    Audit shared menu pointer and keyboard transitions

    Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling.
  Scope: |-
    - In scope: Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling.
    - Out of scope: unrelated refactors not required for "Audit shared menu pointer and keyboard transitions".
  Plan: "Check Writer and Calc shared menu pointer and keyboard transitions against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL menu hover timers, nested popup keyboard transitions and focus. Run targeted shared menu unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit shared menu pointer and keyboard transitions

Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling.

## Scope

- In scope: Compare connected Writer and Calc menu hover timing, keyboard navigation, submenu switching, dismissal and focus with native VCL. Fix confirmed discrepancies without expanding UI or changing dialogs and file handling.
- Out of scope: unrelated refactors not required for "Audit shared menu pointer and keyboard transitions".

## Plan

Check Writer and Calc shared menu pointer and keyboard transitions against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL menu hover timers, nested popup keyboard transitions and focus. Run targeted shared menu unit tests and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
