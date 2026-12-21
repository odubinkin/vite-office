---
id: "202612212154-EXQX37"
title: "Audit Calc arrow travel over hidden axes"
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
  updated_at: "2026-12-21T21:54:43.901Z"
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
    body: "Start: inspect Calc arrow navigation and Shift travel through hidden rows and columns."
events:
  -
    type: "status"
    at: "2026-12-21T21:54:44.261Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc arrow navigation and Shift travel through hidden rows and columns."
doc_version: 3
doc_updated_at: "2026-12-21T21:54:44.261Z"
doc_updated_by: "CODER"
description: "Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences."
sections:
  Summary: |-
    Audit Calc arrow travel over hidden axes

    Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences.
  Scope: |-
    - In scope: Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences.
    - Out of scope: unrelated refactors not required for "Audit Calc arrow travel over hidden axes".
  Plan: "Check Calc arrow navigation and Shift travel through hidden rows and columns against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScTabView::MoveCursorRel, ExpandBlock and hidden cell handling. Run targeted Calc selection, hidden axis and browser travel checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc arrow travel over hidden axes

Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences.

## Scope

- In scope: Compare existing grid travel, Shift extension and viewport changes with upstream when rows and columns are hidden. Cover reversal, hidden runs and merged boundaries, and correct demonstrated differences.
- Out of scope: unrelated refactors not required for "Audit Calc arrow travel over hidden axes".

## Plan

Check Calc arrow navigation and Shift travel through hidden rows and columns against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScTabView::MoveCursorRel, ExpandBlock and hidden cell handling. Run targeted Calc selection, hidden axis and browser travel checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
