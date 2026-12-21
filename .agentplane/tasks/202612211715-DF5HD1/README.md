---
id: "202612211715-DF5HD1"
title: "Audit Writer table boundary travel and selection"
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
  updated_at: "2026-12-21T17:15:17.250Z"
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
    body: "Start: inspect Writer Home End travel and selection across table boundaries."
events:
  -
    type: "status"
    at: "2026-12-21T17:15:17.608Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer Home End travel and selection across table boundaries."
doc_version: 3
doc_updated_at: "2026-12-21T17:15:17.608Z"
doc_updated_by: "CODER"
description: "Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands."
sections:
  Summary: |-
    Audit Writer table boundary travel and selection

    Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands.
  Scope: |-
    - In scope: Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands.
    - Out of scope: unrelated refactors not required for "Audit Writer table boundary travel and selection".
  Plan: "Check Writer Home End travel and selection across table boundaries against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer shell and table cursor handlers. Run targeted Writer navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer table boundary travel and selection

Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands.

## Scope

- In scope: Trace connected Home and End modifier sequences across Writer paragraphs, cells and table boundaries against the vendored shell. Correct mismatches and verify cursor and selection behavior without new commands.
- Out of scope: unrelated refactors not required for "Audit Writer table boundary travel and selection".

## Plan

Check Writer Home End travel and selection across table boundaries against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer shell and table cursor handlers. Run targeted Writer navigation unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
