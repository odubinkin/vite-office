---
id: "202612211728-AWCN0T"
title: "Audit Calc protected sheet cursor travel"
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
  updated_at: "2026-12-21T17:28:37.835Z"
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
    body: "Start: inspect Calc protected grid cursor movement and selection rules."
events:
  -
    type: "status"
    at: "2026-12-21T17:28:38.194Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc protected grid cursor movement and selection rules."
doc_version: 3
doc_updated_at: "2026-12-21T17:28:38.194Z"
doc_updated_by: "CODER"
description: "Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows."
sections:
  Summary: |-
    Audit Calc protected sheet cursor travel

    Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows.
  Scope: |-
    - In scope: Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows.
    - Out of scope: unrelated refactors not required for "Audit Calc protected sheet cursor travel".
  Plan: "Check Calc protected grid cursor movement and selection rules against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc tab view and protected sheet selection. Run targeted Calc navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc protected sheet cursor travel

Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows.

## Scope

- In scope: Trace connected grid keyboard movement on protected sheets including selectable cells, Tab and Enter. Correct parity gaps against vendored Calc without changing dialogs or file flows.
- Out of scope: unrelated refactors not required for "Audit Calc protected sheet cursor travel".

## Plan

Check Calc protected grid cursor movement and selection rules against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc tab view and protected sheet selection. Run targeted Calc navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
