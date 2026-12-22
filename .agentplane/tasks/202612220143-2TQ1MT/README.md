---
id: "202612220143-2TQ1MT"
title: "Audit Calc fill handle scrolling and release"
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
  updated_at: "2026-12-22T01:43:07.447Z"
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
    body: "Start: inspect Calc fill handle scrolling, modifier replay and release."
events:
  -
    type: "status"
    at: "2026-12-22T01:43:07.807Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc fill handle scrolling, modifier replay and release."
doc_version: 3
doc_updated_at: "2026-12-22T01:43:07.807Z"
doc_updated_by: "CODER"
description: "Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged."
sections:
  Summary: |-
    Audit Calc fill handle scrolling and release

    Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged.
  Scope: |-
    - In scope: Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged.
    - Out of scope: unrelated refactors not required for "Audit Calc fill handle scrolling and release".
  Plan: "Check Calc fill handle scrolling, modifier replay and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScViewFunctionSet, ScGridWindow and VCL SelectionEngine. Run targeted Calc autofill tests and Chrome drag checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc fill handle scrolling and release

Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged.

## Scope

- In scope: Compare connected fill handle drag outside the grid, modifier changes, reentry and completion with Calc and VCL. Keep file and dialog behavior unchanged.
- Out of scope: unrelated refactors not required for "Audit Calc fill handle scrolling and release".

## Plan

Check Calc fill handle scrolling, modifier replay and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScViewFunctionSet, ScGridWindow and VCL SelectionEngine. Run targeted Calc autofill tests and Chrome drag checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
