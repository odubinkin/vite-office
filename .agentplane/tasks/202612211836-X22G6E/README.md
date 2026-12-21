---
id: "202612211836-X22G6E"
title: "Audit Calc selection travel across merged ranges"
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
  updated_at: "2026-12-21T18:36:22.413Z"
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
    body: "Start: inspect Calc Shift arrow selection reversal across merged ranges."
events:
  -
    type: "status"
    at: "2026-12-21T18:36:22.777Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc Shift arrow selection reversal across merged ranges."
doc_version: 3
doc_updated_at: "2026-12-21T18:36:22.777Z"
doc_updated_by: "CODER"
description: "Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions."
sections:
  Summary: |-
    Audit Calc selection travel across merged ranges

    Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions.
  Scope: |-
    - In scope: Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions.
    - Out of scope: unrelated refactors not required for "Audit Calc selection travel across merged ranges".
  Plan: "Check Calc Shift arrow selection reversal across merged ranges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScTabView selection and cursor movement in tabview.cxx. Run targeted Calc keyboard selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc selection travel across merged ranges

Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions.

## Scope

- In scope: Compare existing Calc keyboard selection, cursor reversals and expansion around merged cells with upstream. Correct discrepancies and verify only targeted interactions.
- Out of scope: unrelated refactors not required for "Audit Calc selection travel across merged ranges".

## Plan

Check Calc Shift arrow selection reversal across merged ranges against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScTabView selection and cursor movement in tabview.cxx. Run targeted Calc keyboard selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
