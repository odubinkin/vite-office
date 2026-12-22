---
id: "202612220408-34Z3X7"
title: "Align connected Writer list controls and selection state"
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
  updated_at: "2026-12-22T04:08:21.781Z"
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
    body: "Start: inspect Writer list toggle state and selected paragraph behavior."
events:
  -
    type: "status"
    at: "2026-12-22T04:08:22.139Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer list toggle state and selected paragraph behavior."
doc_version: 3
doc_updated_at: "2026-12-22T04:08:22.139Z"
doc_updated_by: "CODER"
description: "Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope."
sections:
  Summary: |-
    Align connected Writer list controls and selection state

    Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope.
  Scope: |-
    - In scope: Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope.
    - Out of scope: unrelated refactors not required for "Align connected Writer list controls and selection state".
  Plan: "Check Writer list toggle state and selected paragraph behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer list slots, shell state and toolbar controllers. Run targeted Writer unit and browser checks for connected list controls. Run scoped lint, typecheck and whitespace validation."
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

Align connected Writer list controls and selection state

Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope.

## Scope

- In scope: Trace existing Writer list toggles and paragraph selection, fix differences in command behavior and presentation with focused tests, preserving the connected UI scope.
- Out of scope: unrelated refactors not required for "Align connected Writer list controls and selection state".

## Plan

Check Writer list toggle state and selected paragraph behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer list slots, shell state and toolbar controllers. Run targeted Writer unit and browser checks for connected list controls. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
