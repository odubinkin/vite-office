---
id: "202612211228-ENXV03"
title: "Keep Calc conditional formatting icons available without a reference checkout"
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
  updated_at: "2026-12-21T12:28:11.464Z"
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
    body: "Start: inspect Calc conditional format icon mapping and build resources."
events:
  -
    type: "status"
    at: "2026-12-21T12:28:11.829Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc conditional format icon mapping and build resources."
doc_version: 3
doc_updated_at: "2026-12-21T12:28:11.829Z"
doc_updated_by: "CODER"
description: "Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context."
sections:
  Summary: |-
    Keep Calc conditional formatting icons available without a reference checkout

    Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context.
  Scope: |-
    - In scope: Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context.
    - Out of scope: unrelated refactors not required for "Keep Calc conditional formatting icons available without a reference checkout".
  Plan: "Check Calc conditional formatting icon sets and packaging against upstream resources, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc icon set resource mappings. Run targeted Calc conditional formatting unit checks and ODS browser checks using a build without vendor. Run scoped lint, typecheck and whitespace validation."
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

Keep Calc conditional formatting icons available without a reference checkout

Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context.

## Scope

- In scope: Validate existing conditional icon bitmap mapping and painting against Calc. Restore missing resources in the tracked browser build and verify real ODS painting without vendor in the build context.
- Out of scope: unrelated refactors not required for "Keep Calc conditional formatting icons available without a reference checkout".

## Plan

Check Calc conditional formatting icon sets and packaging against upstream resources, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc icon set resource mappings. Run targeted Calc conditional formatting unit checks and ODS browser checks using a build without vendor. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
