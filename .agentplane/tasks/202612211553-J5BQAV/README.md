---
id: "202612211553-J5BQAV"
title: "Audit connected Writer and Calc toolbar button projections"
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
  updated_at: "2026-12-21T15:53:56.867Z"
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
    body: "Start: inspect connected toolbar image coverage and button presentation."
events:
  -
    type: "status"
    at: "2026-12-21T15:53:57.227Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect connected toolbar image coverage and button presentation."
doc_version: 3
doc_updated_at: "2026-12-21T15:53:57.227Z"
doc_updated_by: "CODER"
description: "Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar button projections

    Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows.
  Scope: |-
    - In scope: Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar button projections".
  Plan: "Check mounted toolbar buttons and labels in Writer and Calc against native toolbar definitions, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace toolbar image and label handling. Run targeted presentation and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit connected Writer and Calc toolbar button projections

Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows.

## Scope

- In scope: Compare mounted command images, labels and button presentation to the pinned upstream toolbars including contextual controls. Repair proven discrepancies on existing commands only. Preserve dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar button projections".

## Plan

Check mounted toolbar buttons and labels in Writer and Calc against native toolbar definitions, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace toolbar image and label handling. Run targeted presentation and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
