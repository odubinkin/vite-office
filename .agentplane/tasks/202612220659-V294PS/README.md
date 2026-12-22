---
id: "202612220659-V294PS"
title: "Audit Writer table edit visibility and structural undo on later pages"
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
  updated_at: "2026-12-22T06:59:55.875Z"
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
    body: "Start: compare Writer table edits and cursor visibility with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T06:59:56.234Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer table edits and cursor visibility with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T06:59:56.234Z"
doc_updated_by: "CODER"
description: "Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream."
sections:
  Summary: |-
    Audit Writer table edit visibility and structural undo on later pages

    Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream.
  Scope: |-
    - In scope: Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream.
    - Out of scope: unrelated refactors not required for "Audit Writer table edit visibility and structural undo on later pages".
  Plan: "Audit Writer table edit selection and viewport through structural changes, undo and redo. Correct verified discrepancies, preserving dialogs, file behavior and command surface."
  Verify Steps: "Trace upstream table editing and cursor reveal. Exercise later-page Writer table operations and history in Chrome, targeted Writer tests, scoped lint, types and whitespace."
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

Audit Writer table edit visibility and structural undo on later pages

Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream.

## Scope

- In scope: Match existing table row and column editing, caret placement, scrolling and history on multi-page Writer documents against upstream.
- Out of scope: unrelated refactors not required for "Audit Writer table edit visibility and structural undo on later pages".

## Plan

Audit Writer table edit selection and viewport through structural changes, undo and redo. Correct verified discrepancies, preserving dialogs, file behavior and command surface.

## Verify Steps

Trace upstream table editing and cursor reveal. Exercise later-page Writer table operations and history in Chrome, targeted Writer tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
