---
id: "202612211527-WDAH6B"
title: "Match keyboard behavior for connected Writer table resizing"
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
  updated_at: "2026-12-21T15:27:10.640Z"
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
    body: "Start: inspect Writer table keyboard sizing, selection and history."
events:
  -
    type: "status"
    at: "2026-12-21T15:27:10.999Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table keyboard sizing, selection and history."
doc_version: 3
doc_updated_at: "2026-12-21T15:27:10.999Z"
doc_updated_by: "CODER"
description: "Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged."
sections:
  Summary: |-
    Match keyboard behavior for connected Writer table resizing

    Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged.
  Scope: |-
    - In scope: Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged.
    - Out of scope: unrelated refactors not required for "Match keyboard behavior for connected Writer table resizing".
  Plan: "Check Writer table sizing and keyboard boundary behavior against SwEditWin, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer resizing keys and table model paths. Run targeted Writer unit tests and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Match keyboard behavior for connected Writer table resizing

Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged.

## Scope

- In scope: Audit mounted Writer row and column sizing against upstream SwEditWin boundary handling and correct keyboard gestures, limits, focus and history. Keep the existing command set and leave dialogs and file workflows unchanged.
- Out of scope: unrelated refactors not required for "Match keyboard behavior for connected Writer table resizing".

## Plan

Check Writer table sizing and keyboard boundary behavior against SwEditWin, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer resizing keys and table model paths. Run targeted Writer unit tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
