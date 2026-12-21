---
id: "202612210921-9B5AX6"
title: "Align Calc grid selection autoscroll timing with upstream"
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
  updated_at: "2026-12-21T09:22:06.523Z"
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
    body: "Start: trace Calc grid selection repeat and align pointer timing and cleanup with upstream."
events:
  -
    type: "status"
    at: "2026-12-21T09:22:06.887Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace Calc grid selection repeat and align pointer timing and cleanup with upstream."
doc_version: 3
doc_updated_at: "2026-12-21T09:22:06.887Z"
doc_updated_by: "CODER"
description: "Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls."
sections:
  Summary: |-
    Align Calc grid selection autoscroll timing with upstream

    Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls.
  Scope: |-
    - In scope: Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls.
    - Out of scope: unrelated refactors not required for "Align Calc grid selection autoscroll timing with upstream".
  Plan: "Trace native grid and header repeat rules, correct the connected pointer paths and cover timing and release with focused tests."
  Verify Steps: "Compare select.cxx and seleng with browser handlers. Run focused Calc pointer and autofill tests, scoped ESLint, office types and git diff --check."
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

Align Calc grid selection autoscroll timing with upstream

Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls.

## Scope

- In scope: Audit selection repeat at viewport edges, reuse the native distance calculation and verify timer cancellation without adding controls.
- Out of scope: unrelated refactors not required for "Align Calc grid selection autoscroll timing with upstream".

## Plan

Trace native grid and header repeat rules, correct the connected pointer paths and cover timing and release with focused tests.

## Verify Steps

Compare select.cxx and seleng with browser handlers. Run focused Calc pointer and autofill tests, scoped ESLint, office types and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
