---
id: "202612220018-32C2A7"
title: "Check Writer column selection across a clipped table"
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
  updated_at: "2026-12-22T00:18:15.340Z"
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
    body: "Start: inspect Writer table column capture across horizontal clipping."
events:
  -
    type: "status"
    at: "2026-12-22T00:18:15.700Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table column capture across horizontal clipping."
doc_version: 3
doc_updated_at: "2026-12-22T00:18:15.700Z"
doc_updated_by: "CODER"
description: "Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer."
sections:
  Summary: |-
    Check Writer column selection across a clipped table

    Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer.
  Scope: |-
    - In scope: Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer.
    - Out of scope: unrelated refactors not required for "Check Writer column selection across a clipped table".
  Plan: "Check Writer table column capture across horizontal clipping against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwEditWin TimerHandler, SwCursorShell UpdateCursor and CalcPt for column gestures. Run targeted Writer table mouse and Chrome column selection checks. Run scoped lint, typecheck and whitespace validation."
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

Check Writer column selection across a clipped table

Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer.

## Scope

- In scope: Audit existing enhanced table column capture, horizontal scrolling and return to the original column against native Writer.
- Out of scope: unrelated refactors not required for "Check Writer column selection across a clipped table".

## Plan

Check Writer table column capture across horizontal clipping against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwEditWin TimerHandler, SwCursorShell UpdateCursor and CalcPt for column gestures. Run targeted Writer table mouse and Chrome column selection checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
