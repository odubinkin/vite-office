---
id: "202612212030-JCGYFZ"
title: "Audit Writer row insertion through vertical table spans"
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
  updated_at: "2026-12-21T20:30:34.004Z"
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
    body: "Start: inspect Writer inserted rows across merged cells, caret and undo behavior."
events:
  -
    type: "status"
    at: "2026-12-21T20:30:34.360Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer inserted rows across merged cells, caret and undo behavior."
doc_version: 3
doc_updated_at: "2026-12-21T20:30:34.360Z"
doc_updated_by: "CODER"
description: "Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests."
sections:
  Summary: |-
    Audit Writer row insertion through vertical table spans

    Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests.
  Scope: |-
    - In scope: Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests.
    - Out of scope: unrelated refactors not required for "Audit Writer row insertion through vertical table spans".
  Plan: "Check Writer inserted rows across merged cells, caret and undo behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwTable::InsertRow and frame shell selection handlers. Run targeted Writer merged table row insertion unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer row insertion through vertical table spans

Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests.

## Scope

- In scope: Compare connected Writer insert row actions before and after vertically merged cells against upstream. Fix confirmed span, caret and history mismatches and verify via scoped tests.
- Out of scope: unrelated refactors not required for "Audit Writer row insertion through vertical table spans".

## Plan

Check Writer inserted rows across merged cells, caret and undo behavior against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwTable::InsertRow and frame shell selection handlers. Run targeted Writer merged table row insertion unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
