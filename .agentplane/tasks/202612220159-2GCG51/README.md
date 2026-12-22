---
id: "202612220159-2GCG51"
title: "Audit Calc selected block drag behavior"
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
  updated_at: "2026-12-22T01:59:57.155Z"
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
    body: "Start: inspect Calc selected block dragging, modifiers, edge scrolling and completion."
events:
  -
    type: "status"
    at: "2026-12-22T01:59:57.537Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc selected block dragging, modifiers, edge scrolling and completion."
doc_version: 3
doc_updated_at: "2026-12-22T01:59:57.537Z"
doc_updated_by: "CODER"
description: "Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior."
sections:
  Summary: |-
    Audit Calc selected block drag behavior

    Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior.
  Scope: |-
    - In scope: Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc selected block drag behavior".
  Plan: "Check Calc selected block dragging, modifiers, edge scrolling and completion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScGridWindow drag and drop handlers and selection engine. Run targeted Calc drag unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc selected block drag behavior

Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior.

## Scope

- In scope: Compare existing selected block dragging, copy modifiers, scrolling, drop and cancellation with upstream. Preserve file and dialog behavior.
- Out of scope: unrelated refactors not required for "Audit Calc selected block drag behavior".

## Plan

Check Calc selected block dragging, modifiers, edge scrolling and completion against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScGridWindow drag and drop handlers and selection engine. Run targeted Calc drag unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
