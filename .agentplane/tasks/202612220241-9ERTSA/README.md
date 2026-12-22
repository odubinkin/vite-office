---
id: "202612220241-9ERTSA"
title: "Audit Calc drag selection across panes"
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
  updated_at: "2026-12-22T02:41:36.277Z"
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
    body: "Start: inspect Calc grid drag selection, pane boundary switching and scrolling."
events:
  -
    type: "status"
    at: "2026-12-22T02:41:36.637Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc grid drag selection, pane boundary switching and scrolling."
doc_version: 3
doc_updated_at: "2026-12-22T02:41:36.637Z"
doc_updated_by: "CODER"
description: "Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior."
sections:
  Summary: |-
    Audit Calc drag selection across panes

    Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior.
  Scope: |-
    - In scope: Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Calc drag selection across panes".
  Plan: "Check Calc grid drag selection, pane boundary switching and scrolling against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Calc select.cxx and gridwin.cxx. Run targeted Calc selection unit and Chrome browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Calc drag selection across panes

Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior.

## Scope

- In scope: Compare existing grid gesture capture, alignment and pane transitions with upstream Calc. Preserve dialogs and file behavior.
- Out of scope: unrelated refactors not required for "Audit Calc drag selection across panes".

## Plan

Check Calc grid drag selection, pane boundary switching and scrolling against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Calc select.cxx and gridwin.cxx. Run targeted Calc selection unit and Chrome browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
