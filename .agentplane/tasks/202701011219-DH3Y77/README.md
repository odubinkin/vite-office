---
id: "202701011219-DH3Y77"
title: "Audit clipped toolbar commands and popup focus"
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
  updated_at: "2027-01-01T12:20:31.671Z"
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
    body: "Start: Compare toolbar overflow cancellation ownership with VCL MenuFloatingWindow focus save and restore."
events:
  -
    type: "status"
    at: "2027-01-01T12:20:32.031Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare toolbar overflow cancellation ownership with VCL MenuFloatingWindow focus save and restore."
doc_version: 3
doc_updated_at: "2027-01-01T12:20:32.031Z"
doc_updated_by: "CODER"
description: "Compare existing Writer and Calc toolbar overflow state, popup activation and keyboard focus with pinned VCL. Cover and correct reproducible discrepancies."
sections:
  Summary: |-
    Audit clipped toolbar commands and popup focus

    Compare existing Writer and Calc toolbar overflow state, popup activation and keyboard focus with pinned VCL. Cover and correct reproducible discrepancies.
  Scope: "Shared ToolbarOverflow cancellation focus and targeted Writer and Calc toolbar navigation regression scenarios. Preserve action dispatch, resize and outside focus routing."
  Plan: "Reproduce loss of previous focus during toolbar overflow cancellation, retain the prior client when menu still owns focus, verify mouse and keyboard cancellation, command state and resize."
  Verify Steps: "Compare pinned VCL toolbar and popup cancellation. Build Vite, run focused Chrome Writer and Calc overflow scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit clipped toolbar commands and popup focus

Compare existing Writer and Calc toolbar overflow state, popup activation and keyboard focus with pinned VCL. Cover and correct reproducible discrepancies.

## Scope

Shared ToolbarOverflow cancellation focus and targeted Writer and Calc toolbar navigation regression scenarios. Preserve action dispatch, resize and outside focus routing.

## Plan

Reproduce loss of previous focus during toolbar overflow cancellation, retain the prior client when menu still owns focus, verify mouse and keyboard cancellation, command state and resize.

## Verify Steps

Compare pinned VCL toolbar and popup cancellation. Build Vite, run focused Chrome Writer and Calc overflow scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
