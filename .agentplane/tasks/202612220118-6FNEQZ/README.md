---
id: "202612220118-6FNEQZ"
title: "Audit Calc grid selection drag scrolling"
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
  updated_at: "2026-12-22T01:18:12.172Z"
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
    body: "Start: inspect Calc grid selection drag scrolling, reentry and release."
events:
  -
    type: "status"
    at: "2026-12-22T01:18:12.530Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc grid selection drag scrolling, reentry and release."
doc_version: 3
doc_updated_at: "2026-12-22T01:18:12.530Z"
doc_updated_by: "CODER"
description: "Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows."
sections:
  Summary: |-
    Audit Calc grid selection drag scrolling

    Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows.
  Scope: |-
    - In scope: Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows.
    - Out of scope: unrelated refactors not required for "Audit Calc grid selection drag scrolling".
  Plan: "Check Calc grid selection drag scrolling, reentry and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScViewFunctionSet and VCL SelectionEngine. Run targeted Calc cell selection unit tests and Chrome drag workflows. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc grid selection drag scrolling

Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows.

## Scope

- In scope: Compare existing cell selection outside grid, stationary tracking, reentry and release with upstream Calc and VCL. Preserve dialogs and document workflows.
- Out of scope: unrelated refactors not required for "Audit Calc grid selection drag scrolling".

## Plan

Check Calc grid selection drag scrolling, reentry and release against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScViewFunctionSet and VCL SelectionEngine. Run targeted Calc cell selection unit tests and Chrome drag workflows. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
