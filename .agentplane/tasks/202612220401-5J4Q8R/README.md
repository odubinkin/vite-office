---
id: "202612220401-5J4Q8R"
title: "Align Calc single-click selection transitions with VCL"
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
  updated_at: "2026-12-22T04:01:31.867Z"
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
    body: "Start: inspect Calc single-click selection and keyboard transitions."
events:
  -
    type: "status"
    at: "2026-12-22T04:01:32.224Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc single-click selection and keyboard transitions."
doc_version: 3
doc_updated_at: "2026-12-22T04:01:32.224Z"
doc_updated_by: "CODER"
description: "Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands."
sections:
  Summary: |-
    Align Calc single-click selection transitions with VCL

    Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands.
  Scope: |-
    - In scope: Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands.
    - Out of scope: unrelated refactors not required for "Align Calc single-click selection transitions with VCL".
  Plan: "Check Calc single-click selection and keyboard transitions against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL SelectionEngine, ScGridWindow and ScViewFunctionSet selection paths. Run targeted Calc unit and browser checks for mouse and keyboard selection. Run scoped lint, typecheck and whitespace validation."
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

Align Calc single-click selection transitions with VCL

Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands.

## Scope

- In scope: Trace Ctrl and Shift click, drag thresholds, repeated selection and keyboard transitions in the connected Calc grid. Fix demonstrated differences without adding commands.
- Out of scope: unrelated refactors not required for "Align Calc single-click selection transitions with VCL".

## Plan

Check Calc single-click selection and keyboard transitions against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL SelectionEngine, ScGridWindow and ScViewFunctionSet selection paths. Run targeted Calc unit and browser checks for mouse and keyboard selection. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
