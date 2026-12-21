---
id: "202612211703-W3455K"
title: "Audit Writer status bar interactions and symbols"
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
  updated_at: "2026-12-21T17:04:04.895Z"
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
    body: "Start: inspect Writer status actions, symbol mapping and restoration of document focus."
events:
  -
    type: "status"
    at: "2026-12-21T17:04:05.257Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer status actions, symbol mapping and restoration of document focus."
doc_version: 3
doc_updated_at: "2026-12-21T17:04:05.257Z"
doc_updated_by: "CODER"
description: "Compare already connected Writer status bar actions and visual states with upstream and correct discrepancies while preserving dialogs and file workflows."
sections:
  Summary: |-
    Audit Writer status bar interactions and symbols

    Compare already connected Writer status bar actions and visual states with upstream and correct discrepancies while preserving dialogs and file workflows.
  Scope: |-
    - In scope: Compare already connected Writer status bar actions and visual states with upstream and correct discrepancies while preserving dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Writer status bar interactions and symbols".
  Plan: "Check Writer status controls, visual states and interactions against native Writer and VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer status bar handlers. Run targeted Writer status unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer status bar interactions and symbols

Compare already connected Writer status bar actions and visual states with upstream and correct discrepancies while preserving dialogs and file workflows.

## Scope

- In scope: Compare already connected Writer status bar actions and visual states with upstream and correct discrepancies while preserving dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Audit Writer status bar interactions and symbols".

## Plan

Check Writer status controls, visual states and interactions against native Writer and VCL, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer status bar handlers. Run targeted Writer status unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
