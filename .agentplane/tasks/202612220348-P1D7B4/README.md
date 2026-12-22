---
id: "202612220348-P1D7B4"
title: "Audit Calc modified cell selection and drag gestures"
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
  updated_at: "2026-12-22T03:48:21.358Z"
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
    body: "Start: inspect Calc Ctrl and Shift mouse selection, dragging and range subtraction."
events:
  -
    type: "status"
    at: "2026-12-22T03:48:21.718Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Ctrl and Shift mouse selection, dragging and range subtraction."
doc_version: 3
doc_updated_at: "2026-12-22T03:48:21.718Z"
doc_updated_by: "CODER"
description: "Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes."
sections:
  Summary: |-
    Audit Calc modified cell selection and drag gestures

    Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes.
  Scope: |-
    - In scope: Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes.
    - Out of scope: unrelated refactors not required for "Audit Calc modified cell selection and drag gestures".
  Plan: "Check Calc Ctrl and Shift mouse selection, dragging and range subtraction against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL SelectionEngine and ScViewFunctionSet gestures. Run targeted Calc pointer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc modified cell selection and drag gestures

Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes.

## Scope

- In scope: Trace already connected Ctrl and Shift selection, range extension and subtraction against VCL and Calc. Reproduce and correct differences without new commands or dialog or file changes.
- Out of scope: unrelated refactors not required for "Audit Calc modified cell selection and drag gestures".

## Plan

Check Calc Ctrl and Shift mouse selection, dragging and range subtraction against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL SelectionEngine and ScViewFunctionSet gestures. Run targeted Calc pointer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
