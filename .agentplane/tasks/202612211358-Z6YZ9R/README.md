---
id: "202612211358-Z6YZ9R"
title: "Apply native Writer ruler snapping to table borders"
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
  updated_at: "2026-12-21T13:59:03.550Z"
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
    body: "Start: inspect Writer ruler snapping and table geometry."
events:
  -
    type: "status"
    at: "2026-12-21T13:59:03.927Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer ruler snapping and table geometry."
doc_version: 3
doc_updated_at: "2026-12-21T13:59:03.927Z"
doc_updated_by: "CODER"
description: "Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations."
sections:
  Summary: |-
    Apply native Writer ruler snapping to table borders

    Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations.
  Scope: |-
    - In scope: Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations.
    - Out of scope: unrelated refactors not required for "Apply native Writer ruler snapping to table borders".
  Plan: "Check Writer table ruler snapping and gesture modifiers against native SvxRuler, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer and Svx ruler handlers. Run targeted shared and Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Apply native Writer ruler snapping to table borders

Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations.

## Scope

- In scope: Audit and fix connected Writer table drag tick conversion, modifier policy and guide geometry against native Writer, preserving dialogs and file operations.
- Out of scope: unrelated refactors not required for "Apply native Writer ruler snapping to table borders".

## Plan

Check Writer table ruler snapping and gesture modifiers against native SvxRuler, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer and Svx ruler handlers. Run targeted shared and Writer unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
