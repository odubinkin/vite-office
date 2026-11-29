---
id: "202611291054-R2KJ8D"
title: "Connect Calc Navigator scenario deletion and sheet history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202611291043-N5B4S4"
tags:
  - "code"
verify:
  - "Verify scenario context menu and Delete key confirmation, protected behavior, retained cell and sheet metadata, Undo and Redo, cross-sheet references and ODS. Run only affected Calc tests with one worker plus Office types, formatting, lint, JSDoc, dependencies, source size, routing, Calc inventory and pinned provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:54:21.497Z"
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
    body: "Start: connect Navigator scenario deletion to the native sheet removal and undo path."
events:
  -
    type: "status"
    at: "2026-11-29T10:54:46.368Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Navigator scenario deletion to the native sheet removal and undo path."
doc_version: 3
doc_updated_at: "2026-11-29T10:54:46.368Z"
doc_updated_by: "CODER"
description: "Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator."
sections:
  Summary: |-
    Connect Calc Navigator scenario deletion and sheet history

    Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator.
  Scope: |-
    - In scope: Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator.
    - Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario deletion and sheet history".
  Plan: "Connect navigator menu and Delete keyboard behavior and native confirmation to SID_DELETE_SCENARIO ScenarioName. Implement the native single-sheet DeleteTable and ScUndoDeleteTab responsibilities over the represented current workbook, reusing the existing structural reference update, shared-pool undo document, ScRefUndoData and browser sheet history. Restore scenario contents, metadata, reference owners and view selection. Keep the native mode differences and record any suspected upstream issues. Scope covers scenario deletion and the shared single-sheet path it uses. Update Calc registry and run focused verification only."
  Verify Steps: "Verify Navigator confirmation and cancellation, protection and Delete keyboard route, native typed dispatch, scenario and affected cell and reference state after deletion, undo/redo and ODS. Run affected Calc Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, routing, Calc inventory and pinned provenance."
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

Connect Calc Navigator scenario deletion and sheet history

Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator.

## Scope

- In scope: Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator.
- Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario deletion and sheet history".

## Plan

Connect navigator menu and Delete keyboard behavior and native confirmation to SID_DELETE_SCENARIO ScenarioName. Implement the native single-sheet DeleteTable and ScUndoDeleteTab responsibilities over the represented current workbook, reusing the existing structural reference update, shared-pool undo document, ScRefUndoData and browser sheet history. Restore scenario contents, metadata, reference owners and view selection. Keep the native mode differences and record any suspected upstream issues. Scope covers scenario deletion and the shared single-sheet path it uses. Update Calc registry and run focused verification only.

## Verify Steps

Verify Navigator confirmation and cancellation, protection and Delete keyboard route, native typed dispatch, scenario and affected cell and reference state after deletion, undo/redo and ODS. Run affected Calc Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, routing, Calc inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
