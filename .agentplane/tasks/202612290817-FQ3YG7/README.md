---
id: "202612290817-FQ3YG7"
title: "Audit Calc arrow movement and selection at merged and hidden cells"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 8
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-29T08:18:00.706Z"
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
    body: "Start: Trace merged and hidden cell travel against pinned Calc sources."
events:
  -
    type: "status"
    at: "2026-12-29T08:18:01.936Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace merged and hidden cell travel against pinned Calc sources."
doc_version: 3
doc_updated_at: "2026-12-29T08:18:01.936Z"
doc_updated_by: "CODER"
description: "Compare connected Calc cursor movement with the pinned ScTabView implementation, repair confirmed discrepancies and add targeted regression coverage."
sections:
  Summary: "Compare Calc cursor and selection travel near merges and hidden cells."
  Scope: "Connected Calc keyboard navigation and selection, plus focused regression tests."
  Plan: "Trace arrow and Shift navigation through merged or hidden cells. Reproduce verified differences from the native view, correct them and test retained coordinates and selection."
  Verify Steps: "Compare pinned Calc traversal sources, run targeted Calc tests and scoped ESLint, then git diff --check."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert scoped implementation commit and rerun targeted checks."
  Findings: ""
id_source: "generated"
---
## Summary

Compare Calc cursor and selection travel near merges and hidden cells.

## Scope

Connected Calc keyboard navigation and selection, plus focused regression tests.

## Plan

Trace arrow and Shift navigation through merged or hidden cells. Reproduce verified differences from the native view, correct them and test retained coordinates and selection.

## Verify Steps

Compare pinned Calc traversal sources, run targeted Calc tests and scoped ESLint, then git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert scoped implementation commit and rerun targeted checks.

## Findings
