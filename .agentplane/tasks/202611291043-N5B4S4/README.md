---
id: "202611291043-N5B4S4"
title: "Connect Calc Navigator scenario selection and properties"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202611291024-QHS3RF"
tags:
  - "code"
verify:
  - "Run affected Calc UI and ODS Vitest files with one worker, Office typecheck, formatting, ESLint, JSDoc, policy routing, dependencies, source size, Calc inventory and source provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:43:41.653Z"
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
    body: "Start: connect the native Navigator scenario state and property editing to the Calc workbench."
events:
  -
    type: "status"
    at: "2026-11-29T10:43:55.537Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Navigator scenario state and property editing to the Calc workbench."
doc_version: 3
doc_updated_at: "2026-11-29T10:43:55.537Z"
doc_updated_by: "CODER"
description: "Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state."
sections:
  Summary: |-
    Connect Calc Navigator scenario selection and properties

    Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.
  Scope: |-
    - In scope: Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.
    - Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario selection and properties".
  Plan: "Trace Navigator panel, ScScenarioWindow and document shell to the pinned sources. Implement the existing Navigator command and its scenario list and comment mode, apply scenarios using the native slot, and edit scenario properties via the original slot, dialog state and metadata undo. Keep the default sheet content mode navigable through the available sheet model. Scope scenario management to selection and edit; generic sheet deletion with native reference restoration and other Navigator categories remain separate. Record preserved source quirks and update Calc provenance and inventory."
  Verify Steps: "Verify F5 and View Navigator, native scenario list/selection/comment/keyboard, property edit and protection, name collision, undo/redo and ODS through affected Calc UI and filter suites with one worker. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, source size, inventory and pinned provenance."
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

Connect Calc Navigator scenario selection and properties

Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.

## Scope

- In scope: Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.
- Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario selection and properties".

## Plan

Trace Navigator panel, ScScenarioWindow and document shell to the pinned sources. Implement the existing Navigator command and its scenario list and comment mode, apply scenarios using the native slot, and edit scenario properties via the original slot, dialog state and metadata undo. Keep the default sheet content mode navigable through the available sheet model. Scope scenario management to selection and edit; generic sheet deletion with native reference restoration and other Navigator categories remain separate. Record preserved source quirks and update Calc provenance and inventory.

## Verify Steps

Verify F5 and View Navigator, native scenario list/selection/comment/keyboard, property edit and protection, name collision, undo/redo and ODS through affected Calc UI and filter suites with one worker. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, source size, inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
