---
id: "202612220136-R0ADGN"
title: "Audit horizontal Writer travel across soft wraps"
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
  updated_at: "2026-12-22T01:36:21.007Z"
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
    body: "Start: inspect Writer horizontal character movement and selection at soft wraps."
events:
  -
    type: "status"
    at: "2026-12-22T01:36:21.364Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer horizontal character movement and selection at soft wraps."
doc_version: 3
doc_updated_at: "2026-12-22T01:36:21.364Z"
doc_updated_by: "CODER"
description: "Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged."
sections:
  Summary: |-
    Audit horizontal Writer travel across soft wraps

    Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged.
  Scope: |-
    - In scope: Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged.
    - Out of scope: unrelated refactors not required for "Audit horizontal Writer travel across soft wraps".
  Plan: "Check Writer horizontal character movement and selection at soft wraps against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwCursor and browser caret handling. Run targeted Writer geometry tests and Chrome horizontal travel scenarios. Run scoped lint, typecheck and whitespace validation."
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

Audit horizontal Writer travel across soft wraps

Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged.

## Scope

- In scope: Review existing left and right arrow keys, Shift and editing at shared body and table line boundaries against Writer. Keep file workflows and dialogs unchanged.
- Out of scope: unrelated refactors not required for "Audit horizontal Writer travel across soft wraps".

## Plan

Check Writer horizontal character movement and selection at soft wraps against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwCursor and browser caret handling. Run targeted Writer geometry tests and Chrome horizontal travel scenarios. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
