---
id: "202612211938-5CNXWB"
title: "Align Writer clipboard paste for nested table content"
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
  updated_at: "2026-12-21T19:38:47.959Z"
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
    body: "Start: inspect Writer relative paste of nested table cells and undo."
events:
  -
    type: "status"
    at: "2026-12-21T19:38:48.318Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer relative paste of nested table cells and undo."
doc_version: 3
doc_updated_at: "2026-12-21T19:38:48.318Z"
doc_updated_by: "CODER"
description: "Verify existing Writer table paste with nested source and destination cell blocks against LibreOffice. Correct replacement, ownership and undo behavior with targeted tests."
sections:
  Summary: |-
    Align Writer clipboard paste for nested table content

    Verify existing Writer table paste with nested source and destination cell blocks against LibreOffice. Correct replacement, ownership and undo behavior with targeted tests.
  Scope: |-
    - In scope: Verify existing Writer table paste with nested source and destination cell blocks against LibreOffice. Correct replacement, ownership and undo behavior with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Writer clipboard paste for nested table content".
  Plan: "Check Writer relative paste of nested table cells and undo against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer clipboard parsing, nested table ownership and undo. Run targeted Writer clipboard unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Align Writer clipboard paste for nested table content

Verify existing Writer table paste with nested source and destination cell blocks against LibreOffice. Correct replacement, ownership and undo behavior with targeted tests.

## Scope

- In scope: Verify existing Writer table paste with nested source and destination cell blocks against LibreOffice. Correct replacement, ownership and undo behavior with targeted tests.
- Out of scope: unrelated refactors not required for "Align Writer clipboard paste for nested table content".

## Plan

Check Writer relative paste of nested table cells and undo against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer clipboard parsing, nested table ownership and undo. Run targeted Writer clipboard unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
