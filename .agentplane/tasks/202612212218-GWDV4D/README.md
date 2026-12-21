---
id: "202612212218-GWDV4D"
title: "Audit Writer and Calc menu keyboard accelerators"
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
  updated_at: "2026-12-21T22:19:00.167Z"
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
    body: "Start: inspect Writer and Calc menu shortcut labels and dispatch for connected commands."
events:
  -
    type: "status"
    at: "2026-12-21T22:19:00.523Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc menu shortcut labels and dispatch for connected commands."
doc_version: 3
doc_updated_at: "2026-12-21T22:19:00.523Z"
doc_updated_by: "CODER"
description: "Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs."
sections:
  Summary: |-
    Audit Writer and Calc menu keyboard accelerators

    Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs.
  Scope: |-
    - In scope: Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs.
    - Out of scope: unrelated refactors not required for "Audit Writer and Calc menu keyboard accelerators".
  Plan: "Check Writer and Calc menu shortcut labels and dispatch for connected commands against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Accelerators.xcu, menu rendering and keyboard handlers. Run targeted shortcut unit and browser checks in both editors. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer and Calc menu keyboard accelerators

Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs.

## Scope

- In scope: Compare existing Writer and Calc menu shortcut labels and keyboard dispatch with upstream accelerator configuration. Correct mismatches in connected commands and test representative UI paths without changing file workflows or dialogs.
- Out of scope: unrelated refactors not required for "Audit Writer and Calc menu keyboard accelerators".

## Plan

Check Writer and Calc menu shortcut labels and dispatch for connected commands against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Accelerators.xcu, menu rendering and keyboard handlers. Run targeted shortcut unit and browser checks in both editors. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
