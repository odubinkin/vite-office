---
id: "202612212109-H64NJ5"
title: "Audit Calc cell comment indicators and hover behavior"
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
  updated_at: "2026-12-21T21:09:20.389Z"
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
    body: "Start: inspect Calc cell comment indicators and transient hover behavior."
events:
  -
    type: "status"
    at: "2026-12-21T21:09:20.749Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc cell comment indicators and transient hover behavior."
doc_version: 3
doc_updated_at: "2026-12-21T21:09:20.749Z"
doc_updated_by: "CODER"
description: "Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks."
sections:
  Summary: |-
    Audit Calc cell comment indicators and hover behavior

    Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks.
  Scope: |-
    - In scope: Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks.
    - Out of scope: unrelated refactors not required for "Audit Calc cell comment indicators and hover behavior".
  Plan: "Check Calc cell comment indicators and transient hover behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScGridWindow and note marker handlers. Run targeted Calc grid comment unit and Chrome interaction checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc cell comment indicators and hover behavior

Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks.

## Scope

- In scope: Compare existing Calc grid comment indicators and transient note interaction with pinned upstream, align confirmed discrepancies and verify with focused unit and browser checks.
- Out of scope: unrelated refactors not required for "Audit Calc cell comment indicators and hover behavior".

## Plan

Check Calc cell comment indicators and transient hover behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScGridWindow and note marker handlers. Run targeted Calc grid comment unit and Chrome interaction checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
