---
id: "202611291112-VGX1N7"
title: "Connect Calc sheet rename and Navigator name refresh"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202611291054-R2KJ8D"
tags:
  - "code"
verify:
  - "Port native sheet rename and invalid-name interactions and Navigator rename assertions. Test typed name and index, tab gestures, protection, references, undo/redo, and ODS. Run affected Calc tests with one worker and Office types, formatting, lint, JSDoc, dependencies, size, routing, inventory and pinned provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T11:12:15.405Z"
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
    body: "Start: connect the native sheet rename dialog, typed commands, history, and Navigator refresh."
events:
  -
    type: "status"
    at: "2026-11-29T11:12:15.999Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native sheet rename dialog, typed commands, history, and Navigator refresh."
doc_version: 3
doc_updated_at: "2026-11-29T11:12:15.999Z"
doc_updated_by: "CODER"
description: "Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state."
sections:
  Summary: |-
    Connect Calc sheet rename and Navigator name refresh

    Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state.
  Scope: |-
    - In scope: Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state.
    - Out of scope: unrelated refactors not required for "Connect Calc sheet rename and Navigator name refresh".
  Plan: "Connect native RenameTable and Name commands (typed Name and usable Index), sheet menu and tab double-click, original string input and warning with retry, existing document rename and original recoverable history. Publish live Navigator sheet, valid range names and comments through native input owners. Keep represented sheet protection and selection, and original behavior where unusual. Port applicable pinned UI interactions and verify affected Calc files, types, lint, source size, routing, inventory and provenance."
  Verify Steps: "Run affected Calc Vitest files with one worker for renamed tabs, invalid-name retry, sheet selection and protection, typed index, source-reference preservation, Navigator scope labels and note motion, history and ODS. Run Office types and scoped formatting, lint and JSDoc, dependencies, file size, routing, Calc inventory and source provenance."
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

Connect Calc sheet rename and Navigator name refresh

Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state.

## Scope

- In scope: Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state.
- Out of scope: unrelated refactors not required for "Connect Calc sheet rename and Navigator name refresh".

## Plan

Connect native RenameTable and Name commands (typed Name and usable Index), sheet menu and tab double-click, original string input and warning with retry, existing document rename and original recoverable history. Publish live Navigator sheet, valid range names and comments through native input owners. Keep represented sheet protection and selection, and original behavior where unusual. Port applicable pinned UI interactions and verify affected Calc files, types, lint, source size, routing, inventory and provenance.

## Verify Steps

Run affected Calc Vitest files with one worker for renamed tabs, invalid-name retry, sheet selection and protection, typed index, source-reference preservation, Navigator scope labels and note motion, history and ODS. Run Office types and scoped formatting, lint and JSDoc, dependencies, file size, routing, Calc inventory and source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
