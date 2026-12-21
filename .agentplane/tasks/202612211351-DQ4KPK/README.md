---
id: "202612211351-DQ4KPK"
title: "Align Writer table edge resizing with upstream"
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
  updated_at: "2026-12-21T13:51:46.363Z"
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
    body: "Start: inspect Writer table border tracking."
events:
  -
    type: "status"
    at: "2026-12-21T13:51:46.751Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table border tracking."
doc_version: 3
doc_updated_at: "2026-12-21T13:51:46.751Z"
doc_updated_by: "CODER"
description: "Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior."
sections:
  Summary: |-
    Align Writer table edge resizing with upstream

    Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior.
  Scope: |-
    - In scope: Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior.
    - Out of scope: unrelated refactors not required for "Align Writer table edge resizing with upstream".
  Plan: "Check Writer table border gestures, cancellation and modifier handling against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table resize handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Writer table edge resizing with upstream

Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior.

## Scope

- In scope: Audit connected Writer table border pointer tracking, modifier keys, cancellation and resizing against native Writer without changing dialogs or file behavior.
- Out of scope: unrelated refactors not required for "Align Writer table edge resizing with upstream".

## Plan

Check Writer table border gestures, cancellation and modifier handling against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table resize handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
