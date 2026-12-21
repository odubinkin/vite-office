---
id: "202612212207-1RM1MB"
title: "Review Writer table selection transitions"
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
  updated_at: "2026-12-21T22:07:54.110Z"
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
    body: "Start: inspect Writer table selection transitions for keyboard and mouse gestures."
events:
  -
    type: "status"
    at: "2026-12-21T22:07:54.468Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table selection transitions for keyboard and mouse gestures."
doc_version: 3
doc_updated_at: "2026-12-21T22:07:54.468Z"
doc_updated_by: "CODER"
description: "Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state."
sections:
  Summary: |-
    Review Writer table selection transitions

    Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state.
  Scope: |-
    - In scope: Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state.
    - Out of scope: unrelated refactors not required for "Review Writer table selection transitions".
  Plan: "Check Writer table selection transitions for keyboard and mouse gestures against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursorShell, SwWrtShell and table selection handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Review Writer table selection transitions

Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state.

## Scope

- In scope: Compare connected row, column and cell selection transitions through mouse and keyboard against upstream Writer, correct observed mismatches and verify selection and cursor state.
- Out of scope: unrelated refactors not required for "Review Writer table selection transitions".

## Plan

Check Writer table selection transitions for keyboard and mouse gestures against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursorShell, SwWrtShell and table selection handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
