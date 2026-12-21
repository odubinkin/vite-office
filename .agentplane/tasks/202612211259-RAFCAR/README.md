---
id: "202612211259-RAFCAR"
title: "Audit connected Calc row and column header gestures"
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
  updated_at: "2026-12-21T12:59:39.194Z"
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
    body: "Start: inspect Calc row and column header gesture behavior."
events:
  -
    type: "status"
    at: "2026-12-21T12:59:39.764Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc row and column header gesture behavior."
doc_version: 3
doc_updated_at: "2026-12-21T12:59:39.764Z"
doc_updated_by: "CODER"
description: "Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions."
sections:
  Summary: |-
    Audit connected Calc row and column header gestures

    Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions.
  Scope: |-
    - In scope: Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions.
    - Out of scope: unrelated refactors not required for "Audit connected Calc row and column header gestures".
  Plan: "Check connected header selection and size gestures against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace native Calc header gestures. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit connected Calc row and column header gestures

Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions.

## Scope

- In scope: Compare existing Calc header selection and resizing gestures with native header handling. Check modifiers, dragging, focus and selection state. Correct verified differences within connected interactions.
- Out of scope: unrelated refactors not required for "Audit connected Calc row and column header gestures".

## Plan

Check connected header selection and size gestures against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace native Calc header gestures. Run targeted Calc unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
