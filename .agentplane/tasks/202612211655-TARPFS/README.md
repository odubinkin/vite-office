---
id: "202612211655-TARPFS"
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
  updated_at: "2026-12-21T16:56:09.657Z"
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
    body: "Start: compare sheet tab controls and selection behavior against native Calc and VCL."
events:
  -
    type: "status"
    at: "2026-12-21T16:56:27.941Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare sheet tab controls and selection behavior against native Calc and VCL."
doc_version: 3
doc_updated_at: "2026-12-21T16:56:27.941Z"
doc_updated_by: "CODER"
description: "Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows."
sections:
  Summary: |-
    Audit Calc sheet tab selection and scrolling

    Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows.
  Scope: |-
    - In scope: Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows.
    - Out of scope: unrelated refactors not required for "Audit Calc sheet tab selection and scrolling".
  Plan: "Check Calc sheet tab selection, visibility and navigation against native VCL and Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL and Calc tab handlers. Run targeted Calc sheet tab unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows.

## Scope

- In scope: Compare connected sheet tabs with Calc and VCL including modifiers, pointer selection, tab strip visibility and navigation. Correct existing behavior without adding controls, changing dialogs or touching file flows.
- Out of scope: unrelated refactors not required for "Audit Calc sheet tab selection and scrolling".

## Plan

Check Calc sheet tab selection, visibility and navigation against native VCL and Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL and Calc tab handlers. Run targeted Calc sheet tab unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
