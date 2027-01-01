---
id: "202701011425-HJ0GVQ"
title: "Audit Calc Shift header anchors after changing selection surfaces"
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
  updated_at: "2027-01-01T14:25:41.597Z"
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
    body: "Start: Compare header modifier admission, anchors and mark lifetime across cell and axis switches. Reproduce discrepancies, correct native projections and verify targeted transitions."
events:
  -
    type: "status"
    at: "2027-01-01T14:25:41.959Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare header modifier admission, anchors and mark lifetime across cell and axis switches. Reproduce discrepancies, correct native projections and verify targeted transitions."
doc_version: 3
doc_updated_at: "2027-01-01T14:25:41.959Z"
doc_updated_by: "CODER"
description: "Compare active Calc header selection with pinned native anchor handling when switching between cells, rows and columns, and fix demonstrated differences."
sections:
  Summary: |-
    Audit Calc Shift header anchors after changing selection surfaces

    Compare active Calc header selection with pinned native anchor handling when switching between cells, rows and columns, and fix demonstrated differences.
  Scope: "Existing Calc header anchor and mark handling across selection changes. Exclude new commands and intentional dialog differences."
  Plan: "Compare header modifier admission, anchors and mark lifetime across cell and axis switches. Reproduce discrepancies, correct native projections and verify targeted transitions."
  Verify Steps: "Trace pinned header and selection engine methods. Run focused Calc Chrome and unit checks, scoped TS, lint, formatting, build and diff checks."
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

Audit Calc Shift header anchors after changing selection surfaces

Compare active Calc header selection with pinned native anchor handling when switching between cells, rows and columns, and fix demonstrated differences.

## Scope

Existing Calc header anchor and mark handling across selection changes. Exclude new commands and intentional dialog differences.

## Plan

Compare header modifier admission, anchors and mark lifetime across cell and axis switches. Reproduce discrepancies, correct native projections and verify targeted transitions.

## Verify Steps

Trace pinned header and selection engine methods. Run focused Calc Chrome and unit checks, scoped TS, lint, formatting, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
