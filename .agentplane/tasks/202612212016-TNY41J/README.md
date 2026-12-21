---
id: "202612212016-TNY41J"
title: "Audit Writer nested cell formatting through connected toolbar commands"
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
  updated_at: "2026-12-21T20:16:39.743Z"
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
    body: "Start: inspect Writer nested table cell formatting, command state and undo."
events:
  -
    type: "status"
    at: "2026-12-21T20:16:40.107Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer nested table cell formatting, command state and undo."
doc_version: 3
doc_updated_at: "2026-12-21T20:16:40.107Z"
doc_updated_by: "CODER"
description: "Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation."
sections:
  Summary: |-
    Audit Writer nested cell formatting through connected toolbar commands

    Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation.
  Scope: |-
    - In scope: Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation.
    - Out of scope: unrelated refactors not required for "Audit Writer nested cell formatting through connected toolbar commands".
  Plan: "Check Writer nested table cell formatting, command state and undo against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer cell background and border handling in SwDoc and SwFEShell. Run targeted Writer table format unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer nested cell formatting through connected toolbar commands

Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation.

## Scope

- In scope: Trace active cell and cursor ownership for Writer cell borders and background commands in nested tables. Compare with upstream, fix demonstrated mismatches and verify undo and outer cell isolation.
- Out of scope: unrelated refactors not required for "Audit Writer nested cell formatting through connected toolbar commands".

## Plan

Check Writer nested table cell formatting, command state and undo against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer cell background and border handling in SwDoc and SwFEShell. Run targeted Writer table format unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
