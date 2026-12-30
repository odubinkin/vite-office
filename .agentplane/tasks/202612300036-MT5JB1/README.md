---
id: "202612300036-MT5JB1"
title: "Audit Calc delete dialog keyboard behavior and layout"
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
  updated_at: "2026-12-30T00:37:36.747Z"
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
    body: "Start: Correct the existing dialog group navigation and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-30T00:37:37.105Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing dialog group navigation and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-30T00:37:37.105Z"
doc_updated_by: "CODER"
description: "Check connected Delete Contents and Delete Sheet dialogs against pinned resources and VCL. Correct verified focus, keyboard or layout discrepancies and test document effects and compact display."
sections:
  Summary: |-
    Audit Calc delete dialog keyboard behavior and layout

    Check connected Delete Contents and Delete Sheet dialogs against pinned resources and VCL. Correct verified focus, keyboard or layout discrepancies and test document effects and compact display.
  Scope: |-
    - In scope: Check connected Delete Contents and Delete Sheet dialogs against pinned resources and VCL. Correct verified focus, keyboard or layout discrepancies and test document effects and compact display.
    - Out of scope: unrelated refactors not required for "Audit Calc delete dialog keyboard behavior and layout".
  Plan: "Compare dialog group arrow navigation in Delete Contents and Delete Sheet with VCL. Honor modified arrow keys for checkboxes and action buttons, preserve text editing and mnemonic behavior, and test sheet safety, focus and compact layouts."
  Verify Steps: "Compare pinned VCL dlgctrl.cxx, event.cxx and deletecontents.ui. Run targeted Calc delete dialog unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc delete dialog keyboard behavior and layout

Check connected Delete Contents and Delete Sheet dialogs against pinned resources and VCL. Correct verified focus, keyboard or layout discrepancies and test document effects and compact display.

## Scope

- In scope: Check connected Delete Contents and Delete Sheet dialogs against pinned resources and VCL. Correct verified focus, keyboard or layout discrepancies and test document effects and compact display.
- Out of scope: unrelated refactors not required for "Audit Calc delete dialog keyboard behavior and layout".

## Plan

Compare dialog group arrow navigation in Delete Contents and Delete Sheet with VCL. Honor modified arrow keys for checkboxes and action buttons, preserve text editing and mnemonic behavior, and test sheet safety, focus and compact layouts.

## Verify Steps

Compare pinned VCL dlgctrl.cxx, event.cxx and deletecontents.ui. Run targeted Calc delete dialog unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
