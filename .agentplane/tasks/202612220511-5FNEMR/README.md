---
id: "202612220511-5FNEMR"
title: "Audit Writer and Calc menubar press-drag-release"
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
  updated_at: "2026-12-22T05:11:32.488Z"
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
    body: "Start: inspect Writer and Calc menubar press-drag-release and focus restoration."
events:
  -
    type: "status"
    at: "2026-12-22T05:11:32.851Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc menubar press-drag-release and focus restoration."
doc_version: 3
doc_updated_at: "2026-12-22T05:11:32.851Z"
doc_updated_by: "CODER"
description: "Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus."
sections:
  Summary: |-
    Audit Writer and Calc menubar press-drag-release

    Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus.
  Scope: |-
    - In scope: Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc menubar press-drag-release".
  Plan: "Check Writer and Calc menubar press-drag-release and focus restoration against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace VCL menu mouse press, release, cancellation and nested command activation. Run targeted shared menubar unit and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer and Calc menubar press-drag-release

Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus.

## Scope

- In scope: Compare existing top-level menu drag activation, release cancellation, nested submenu and focus handling with VCL. Fix verified mismatches within connected Writer and Calc menus.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc menubar press-drag-release".

## Plan

Check Writer and Calc menubar press-drag-release and focus restoration against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace VCL menu mouse press, release, cancellation and nested command activation. Run targeted shared menubar unit and Writer and Calc browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
