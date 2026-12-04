---
id: "202612040211-G5XJGB"
title: "Connect Calc whole-column commands and undo to native menus"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612040149-N77YNC"
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T02:12:30.125Z"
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
    body: "Start: connect original whole-column commands and shared structural history."
events:
  -
    type: "status"
    at: "2026-12-04T02:12:30.816Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original whole-column commands and shared structural history."
doc_version: 3
doc_updated_at: "2026-12-04T02:12:30.816Z"
doc_updated_by: "CODER"
description: "Expose native whole-column insertion before and after and deletion through the Sheet menu and column header. Reuse the structural command pipeline and history for both axes and preserve native selection, protection, merge geometry and document references."
sections:
  Summary: |-
    Connect Calc whole-column commands and undo to native menus

    Expose native whole-column insertion before and after and deletion through the Sheet menu and column header. Reuse the structural command pipeline and history for both axes and preserve native selection, protection, merge geometry and document references.
  Scope: "Wire whole-column Sfx slots, generated Sheet and column-header menus, protection and selections, horizontal merge resizing, document mutation and scoped undo/redo/repeat. Generalize the existing whole-row pipeline where the original operation and history contracts are shared. Native partial shift dialogs and FitBlock refresh retain separate follow-on tasks."
  Plan: "Read native slots, menus, view operations and both undo owners. Extend the existing structural command and history plumbing to both axes, wire the generated column-header resource and add native column regressions. Verify the two axes in actual Calc before closing."
  Verify Steps: "1. Run focused Calc browser and model tests for both structural axes, original menus, admission, multiple sheets, reference, column metadata and history. 2. Run the pinned Calc resource check, Office typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and git diff checks. 3. Verify original placement, cursor and selection semantics and documented native quirks."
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

Connect Calc whole-column commands and undo to native menus

Expose native whole-column insertion before and after and deletion through the Sheet menu and column header. Reuse the structural command pipeline and history for both axes and preserve native selection, protection, merge geometry and document references.

## Scope

Wire whole-column Sfx slots, generated Sheet and column-header menus, protection and selections, horizontal merge resizing, document mutation and scoped undo/redo/repeat. Generalize the existing whole-row pipeline where the original operation and history contracts are shared. Native partial shift dialogs and FitBlock refresh retain separate follow-on tasks.

## Plan

Read native slots, menus, view operations and both undo owners. Extend the existing structural command and history plumbing to both axes, wire the generated column-header resource and add native column regressions. Verify the two axes in actual Calc before closing.

## Verify Steps

1. Run focused Calc browser and model tests for both structural axes, original menus, admission, multiple sheets, reference, column metadata and history. 2. Run the pinned Calc resource check, Office typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and git diff checks. 3. Verify original placement, cursor and selection semantics and documented native quirks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
