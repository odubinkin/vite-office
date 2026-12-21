---
id: "202612211537-MSAC7G"
title: "Review connected Calc keyboard column and row sizing"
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
  updated_at: "2026-12-21T15:38:02.295Z"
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
    body: "Start: inspect Calc grid sizing, selection and undo behavior."
events:
  -
    type: "status"
    at: "2026-12-21T15:38:02.654Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc grid sizing, selection and undo behavior."
doc_version: 3
doc_updated_at: "2026-12-21T15:38:02.654Z"
doc_updated_by: "CODER"
description: "Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows."
sections:
  Summary: |-
    Review connected Calc keyboard column and row sizing

    Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows.
  Scope: |-
    - In scope: Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Review connected Calc keyboard column and row sizing".
  Plan: "Check Calc keyboard sizing and optimal sizes against native grid handling, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc sizing and keyboard handlers. Run targeted Calc unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Review connected Calc keyboard column and row sizing

Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows.

## Scope

- In scope: Compare existing Calc header sizing and optimal size behavior with native keyboard handling, correct discrepancies in sizing, selection and history without adding commands or changing dialog and file workflows.
- Out of scope: unrelated refactors not required for "Review connected Calc keyboard column and row sizing".

## Plan

Check Calc keyboard sizing and optimal sizes against native grid handling, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc sizing and keyboard handlers. Run targeted Calc unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
