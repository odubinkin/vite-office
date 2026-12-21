---
id: "202612211615-AZBSD5"
title: "Audit Calc travel across merged and hidden cells"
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
  updated_at: "2026-12-21T16:15:20.345Z"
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
    body: "Start: inspect grid cursor movement in Calc."
events:
  -
    type: "status"
    at: "2026-12-21T16:15:20.706Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect grid cursor movement in Calc."
doc_version: 3
doc_updated_at: "2026-12-21T16:15:20.706Z"
doc_updated_by: "CODER"
description: "Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows."
sections:
  Summary: |-
    Audit Calc travel across merged and hidden cells

    Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows.
  Scope: |-
    - In scope: Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Calc travel across merged and hidden cells".
  Plan: "Check merged and hidden cell travel, Enter, Tab and arrows against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc grid cursor and mark movement. Run focused Calc unit and browser tests for merged and hidden axes. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc travel across merged and hidden cells

Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows.

## Scope

- In scope: Compare existing grid arrows, selection, Enter and Tab with native Calc cursor motion through merged cells and hidden axes. Correct connected paths only, excluding dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Audit Calc travel across merged and hidden cells".

## Plan

Check merged and hidden cell travel, Enter, Tab and arrows against native Calc, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc grid cursor and mark movement. Run focused Calc unit and browser tests for merged and hidden axes. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
