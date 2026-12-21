---
id: "202612211204-6W7515"
title: "Audit Writer deletion across table cells and boundaries"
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
  updated_at: "2026-12-21T12:04:28.079Z"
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
    body: "Start: inspect Writer table deletion and cell boundaries."
events:
  -
    type: "status"
    at: "2026-12-21T12:04:28.440Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table deletion and cell boundaries."
doc_version: 3
doc_updated_at: "2026-12-21T12:04:28.440Z"
doc_updated_by: "CODER"
description: "Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs."
sections:
  Summary: |-
    Audit Writer deletion across table cells and boundaries

    Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs.
  Scope: |-
    - In scope: Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs.
    - Out of scope: unrelated refactors not required for "Audit Writer deletion across table cells and boundaries".
  Plan: "Check Writer Delete and Backspace behavior in table selections and cell boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer deletion handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer deletion across table cells and boundaries

Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs.

## Scope

- In scope: Compare Delete and Backspace in connected Writer table interactions against upstream and correct discrepancies without adding commands or changing dialogs.
- Out of scope: unrelated refactors not required for "Audit Writer deletion across table cells and boundaries".

## Plan

Check Writer Delete and Backspace behavior in table selections and cell boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer deletion handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
