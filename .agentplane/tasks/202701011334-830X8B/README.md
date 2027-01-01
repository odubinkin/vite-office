---
id: "202701011334-830X8B"
title: "Audit Writer rectangular formula range endpoints"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T13:34:35.715Z"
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
    body: "Start: Verify the cursor endpoints used by native and browser formula input, exercise four drag directions and fix demonstrated discrepancies."
events:
  -
    type: "status"
    at: "2027-01-01T13:34:36.090Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify the cursor endpoints used by native and browser formula input, exercise four drag directions and fix demonstrated discrepancies."
doc_version: 3
doc_updated_at: "2027-01-01T13:34:36.090Z"
doc_updated_by: "CODER"
description: "Compare mounted reverse and diagonal table selections with native GetBoxNms and verify calculation and selection direction. Correct proven discrepancies."
sections:
  Summary: |-
    Audit Writer rectangular formula range endpoints

    Compare mounted reverse and diagonal table selections with native GetBoxNms and verify calculation and selection direction. Correct proven discrepancies.
  Scope: "Existing Writer table formula addresses, cursor endpoints and calculation for diagonal and reverse drags."
  Plan: "Verify the cursor endpoints used by native and browser formula input, exercise four drag directions and fix demonstrated discrepancies."
  Verify Steps: "Compare pinned GetBoxNms and table cursor behavior. Focused Chrome and Vitest, build, scoped TypeScript, lint, format and diff checks."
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

Audit Writer rectangular formula range endpoints

Compare mounted reverse and diagonal table selections with native GetBoxNms and verify calculation and selection direction. Correct proven discrepancies.

## Scope

Existing Writer table formula addresses, cursor endpoints and calculation for diagonal and reverse drags.

## Plan

Verify the cursor endpoints used by native and browser formula input, exercise four drag directions and fix demonstrated discrepancies.

## Verify Steps

Compare pinned GetBoxNms and table cursor behavior. Focused Chrome and Vitest, build, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
