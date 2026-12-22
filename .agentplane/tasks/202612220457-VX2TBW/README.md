---
id: "202612220457-VX2TBW"
title: "Audit Writer replacement of nested table cell selections"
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
  updated_at: "2026-12-22T04:57:46.981Z"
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
    body: "Start: inspect Writer replacement of selected nested and enclosing table cells."
events:
  -
    type: "status"
    at: "2026-12-22T04:57:47.340Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer replacement of selected nested and enclosing table cells."
doc_version: 3
doc_updated_at: "2026-12-22T04:57:47.340Z"
doc_updated_by: "CODER"
description: "Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies."
sections:
  Summary: |-
    Audit Writer replacement of nested table cell selections

    Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies.
  Scope: |-
    - In scope: Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer replacement of nested table cell selections".
  Plan: "Check Writer replacement of selected nested and enclosing table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer text input, table selection, replacement and undo. Run targeted Writer table replacement unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer replacement of nested table cell selections

Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies.

## Scope

- In scope: Check connected keyboard text replacement of selected outer and inner cells including nested boundaries, caret and grouped undo. Compare Writer upstream and fix verified discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer replacement of nested table cell selections".

## Plan

Check Writer replacement of selected nested and enclosing table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer text input, table selection, replacement and undo. Run targeted Writer table replacement unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
