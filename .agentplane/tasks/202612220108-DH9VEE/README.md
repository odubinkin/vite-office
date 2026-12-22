---
id: "202612220108-DH9VEE"
title: "Align Calc header double-click optimal sizing with upstream"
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
  updated_at: "2026-12-22T01:09:03.725Z"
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
    body: "Start: inspect Calc header boundary double-click sizing, hidden axes and selection."
events:
  -
    type: "status"
    at: "2026-12-22T01:09:04.086Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc header boundary double-click sizing, hidden axes and selection."
doc_version: 3
doc_updated_at: "2026-12-22T01:09:04.086Z"
doc_updated_by: "CODER"
description: "Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows."
sections:
  Summary: |-
    Align Calc header double-click optimal sizing with upstream

    Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows.
  Scope: |-
    - In scope: Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Align Calc header double-click optimal sizing with upstream".
  Plan: "Check Calc header boundary double-click sizing, hidden axes and selection against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc ScHeaderControl and view size handlers. Run targeted Calc header unit and Chrome sizing tests. Run scoped lint, typecheck and whitespace validation."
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

Align Calc header double-click optimal sizing with upstream

Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows.

## Scope

- In scope: Audit connected row and column header boundary activation, selection, hidden entries and undo against Calc. Preserve dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Align Calc header double-click optimal sizing with upstream".

## Plan

Check Calc header boundary double-click sizing, hidden axes and selection against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc ScHeaderControl and view size handlers. Run targeted Calc header unit and Chrome sizing tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
