---
id: "202612211200-33EM5Z"
title: "Restore Calc status indicator images and feedback"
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
  updated_at: "2026-12-21T12:00:31.345Z"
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
    body: "Start: inspect native status icons and feedback."
events:
  -
    type: "status"
    at: "2026-12-21T12:00:31.718Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect native status icons and feedback."
doc_version: 3
doc_updated_at: "2026-12-21T12:00:31.718Z"
doc_updated_by: "CODER"
description: "Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope."
sections:
  Summary: |-
    Restore Calc status indicator images and feedback

    Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope.
  Scope: |-
    - In scope: Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope.
    - Out of scope: unrelated refactors not required for "Restore Calc status indicator images and feedback".
  Plan: "Check Calc automatic calculation and modified status indicators against native imagery and state transitions, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SVX and Calc indicator handlers and assets. Run focused Calc status unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Restore Calc status indicator images and feedback

Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope.

## Scope

- In scope: Compare connected automatic calculation and modified indicators with native Calc and SVX images, feedback and help. Preserve existing file workflow and command scope.
- Out of scope: unrelated refactors not required for "Restore Calc status indicator images and feedback".

## Plan

Check Calc automatic calculation and modified status indicators against native imagery and state transitions, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SVX and Calc indicator handlers and assets. Run focused Calc status unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
