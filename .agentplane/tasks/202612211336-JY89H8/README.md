---
id: "202612211336-JY89H8"
title: "Align Writer table editing cursor and selection with upstream"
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
  updated_at: "2026-12-21T13:36:58.550Z"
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
    body: "Start: inspect Writer table editing cursor and selection."
events:
  -
    type: "status"
    at: "2026-12-21T13:36:58.935Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer table editing cursor and selection."
doc_version: 3
doc_updated_at: "2026-12-21T13:36:58.935Z"
doc_updated_by: "CODER"
description: "Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows."
sections:
  Summary: |-
    Align Writer table editing cursor and selection with upstream

    Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows.
  Scope: |-
    - In scope: Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Align Writer table editing cursor and selection with upstream".
  Plan: "Check Writer table editing, selection and history against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer table editing handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Writer table editing cursor and selection with upstream

Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows.

## Scope

- In scope: Audit connected Writer table editing and history gestures against native cursor and selection behavior, preserving dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Align Writer table editing cursor and selection with upstream".

## Plan

Check Writer table editing, selection and history against native Writer, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer table editing handlers. Run targeted Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
