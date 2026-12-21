---
id: "202612211644-EPFZQY"
title: "Audit Writer table selection reversal and boundaries"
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
  updated_at: "2026-12-21T16:44:46.748Z"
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
    body: "Start: inspect connected Writer table selection paths."
events:
  -
    type: "status"
    at: "2026-12-21T16:44:47.120Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect connected Writer table selection paths."
doc_version: 3
doc_updated_at: "2026-12-21T16:44:47.120Z"
doc_updated_by: "CODER"
description: "Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows."
sections:
  Summary: |-
    Audit Writer table selection reversal and boundaries

    Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows.
  Scope: |-
    - In scope: Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Writer table selection reversal and boundaries".
  Plan: "Check Writer table keyboard selection, reversal and boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table cursor and selection handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer table selection reversal and boundaries

Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows.

## Scope

- In scope: Compare connected keyboard selection in Writer tables against native Writer, including extension, reversal, boundaries and interaction with cell text. Correct existing paths only. Exclude dialog and file workflows.
- Out of scope: unrelated refactors not required for "Audit Writer table selection reversal and boundaries".

## Plan

Check Writer table keyboard selection, reversal and boundaries against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table cursor and selection handlers. Run targeted Writer table unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
