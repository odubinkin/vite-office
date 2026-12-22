---
id: "202612220313-KFN958"
title: "Audit Calc header drag selection across split panes"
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
  updated_at: "2026-12-22T03:13:11.943Z"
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
    body: "Start: inspect Calc header selection, capture and scrolling across split and frozen panes."
events:
  -
    type: "status"
    at: "2026-12-22T03:13:12.305Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc header selection, capture and scrolling across split and frozen panes."
doc_version: 3
doc_updated_at: "2026-12-22T03:13:12.305Z"
doc_updated_by: "CODER"
description: "Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior."
sections:
  Summary: |-
    Audit Calc header drag selection across split panes

    Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior.
  Scope: |-
    - In scope: Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc header drag selection across split panes".
  Plan: "Check Calc header selection, capture and scrolling across split and frozen panes against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScHeaderFunctionSet and ScHeaderControl selection handlers. Run targeted Calc header unit and Chrome gesture checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc header drag selection across split panes

Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior.

## Scope

- In scope: Check connected row and column selection gestures, capture and repeat scrolling across normal and frozen dividers. Exclude dialogs and file behavior.
- Out of scope: unrelated refactors not required for "Audit Calc header drag selection across split panes".

## Plan

Check Calc header selection, capture and scrolling across split and frozen panes against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScHeaderFunctionSet and ScHeaderControl selection handlers. Run targeted Calc header unit and Chrome gesture checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
