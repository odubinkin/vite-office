---
id: "202612212007-1ZKP35"
title: "Audit Writer table row and column selection gestures"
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
  updated_at: "2026-12-21T20:07:36.121Z"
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
    body: "Start: inspect Writer table row and column selection gestures, modifiers and focus."
events:
  -
    type: "status"
    at: "2026-12-21T20:07:36.482Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table row and column selection gestures, modifiers and focus."
doc_version: 3
doc_updated_at: "2026-12-21T20:07:36.482Z"
doc_updated_by: "CODER"
description: "Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks."
sections:
  Summary: |-
    Audit Writer table row and column selection gestures

    Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks.
  Scope: |-
    - In scope: Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks.
    - Out of scope: unrelated refactors not required for "Audit Writer table row and column selection gestures".
  Plan: "Check Writer table row and column selection gestures, modifiers and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer shell and edit window table selection handlers. Run targeted Writer table selection unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer table row and column selection gestures

Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks.

## Scope

- In scope: Check how connected Writer table edge, cell selection and modified pointer gestures interact with merged cells, keyboard and caret focus. Compare with upstream and fix confirmed differences with targeted checks.
- Out of scope: unrelated refactors not required for "Audit Writer table row and column selection gestures".

## Plan

Check Writer table row and column selection gestures, modifiers and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer shell and edit window table selection handlers. Run targeted Writer table selection unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
