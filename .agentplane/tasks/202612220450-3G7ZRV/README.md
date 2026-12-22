---
id: "202612220450-3G7ZRV"
title: "Audit Writer deletion keys on selected table cells"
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
  updated_at: "2026-12-22T04:50:44.914Z"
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
    body: "Start: inspect Writer Delete and Backspace in selected table cells and axes."
events:
  -
    type: "status"
    at: "2026-12-22T04:50:45.271Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Delete and Backspace in selected table cells and axes."
doc_version: 3
doc_updated_at: "2026-12-22T04:50:45.271Z"
doc_updated_by: "CODER"
description: "Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands."
sections:
  Summary: |-
    Audit Writer deletion keys on selected table cells

    Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands.
  Scope: |-
    - In scope: Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands.
    - Out of scope: unrelated refactors not required for "Audit Writer deletion keys on selected table cells".
  Plan: "Check Writer Delete and Backspace in selected table cells and axes against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer key routing, shell deletion and table selection history. Run targeted Writer table deletion unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer deletion keys on selected table cells

Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands.

## Scope

- In scope: Compare Delete and Backspace on existing Writer table selections, row and column marks and undo with upstream. Fix demonstrated interaction mismatches without adding commands.
- Out of scope: unrelated refactors not required for "Audit Writer deletion keys on selected table cells".

## Plan

Check Writer Delete and Backspace in selected table cells and axes against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer key routing, shell deletion and table selection history. Run targeted Writer table deletion unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
