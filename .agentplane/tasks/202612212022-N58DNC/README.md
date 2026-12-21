---
id: "202612212022-N58DNC"
title: "Audit Writer Tab and Shift+Tab at nested cell boundaries"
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
  updated_at: "2026-12-21T20:22:50.778Z"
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
    body: "Start: inspect Writer Tab and Shift+Tab travel and end-of-table insertion in nested tables."
events:
  -
    type: "status"
    at: "2026-12-21T20:22:51.136Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Tab and Shift+Tab travel and end-of-table insertion in nested tables."
doc_version: 3
doc_updated_at: "2026-12-21T20:22:51.136Z"
doc_updated_by: "CODER"
description: "Compare connected Writer next and previous cell handling with upstream nested tables, cursor location and final row insertion. Correct discrepancies and verify with focused checks."
sections:
  Summary: |-
    Audit Writer Tab and Shift+Tab at nested cell boundaries

    Compare connected Writer next and previous cell handling with upstream nested tables, cursor location and final row insertion. Correct discrepancies and verify with focused checks.
  Scope: |-
    - In scope: Compare connected Writer next and previous cell handling with upstream nested tables, cursor location and final row insertion. Correct discrepancies and verify with focused checks.
    - Out of scope: unrelated refactors not required for "Audit Writer Tab and Shift+Tab at nested cell boundaries".
  Plan: "Check Writer Tab and Shift+Tab travel and end-of-table insertion in nested tables against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer cursor travel and table insertion handlers. Run targeted Writer cell traversal unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer Tab and Shift+Tab at nested cell boundaries

Compare connected Writer next and previous cell handling with upstream nested tables, cursor location and final row insertion. Correct discrepancies and verify with focused checks.

## Scope

- In scope: Compare connected Writer next and previous cell handling with upstream nested tables, cursor location and final row insertion. Correct discrepancies and verify with focused checks.
- Out of scope: unrelated refactors not required for "Audit Writer Tab and Shift+Tab at nested cell boundaries".

## Plan

Check Writer Tab and Shift+Tab travel and end-of-table insertion in nested tables against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer cursor travel and table insertion handlers. Run targeted Writer cell traversal unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
