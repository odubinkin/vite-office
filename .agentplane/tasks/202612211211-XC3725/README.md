---
id: "202612211211-XC3725"
title: "Align Escape cancellation of active Writer text and table selections"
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
  updated_at: "2026-12-21T12:11:58.107Z"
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
    body: "Start: inspect Writer selection ownership and Escape."
events:
  -
    type: "status"
    at: "2026-12-21T12:11:58.507Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer selection ownership and Escape."
doc_version: 3
doc_updated_at: "2026-12-21T12:11:58.507Z"
doc_updated_by: "CODER"
description: "Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows."
sections:
  Summary: |-
    Align Escape cancellation of active Writer text and table selections

    Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows.
  Scope: |-
    - In scope: Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows.
    - Out of scope: unrelated refactors not required for "Align Escape cancellation of active Writer text and table selections".
  Plan: "Check Escape cancellation of active Writer table and text selections against native EnterStdMode, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer Escape and EnterStdMode. Run targeted Writer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Escape cancellation of active Writer text and table selections

Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows.

## Scope

- In scope: Verify and correct Escape behavior for existing Writer text and cell selections against native EnterStdMode. Preserve menus, drag ownership and file workflows.
- Out of scope: unrelated refactors not required for "Align Escape cancellation of active Writer text and table selections".

## Plan

Check Escape cancellation of active Writer table and text selections against native EnterStdMode, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer Escape and EnterStdMode. Run targeted Writer selection unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
