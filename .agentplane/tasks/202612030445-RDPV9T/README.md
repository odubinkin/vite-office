---
id: "202612030445-RDPV9T"
title: "Connect Calc matrix spill reconciliation to worksheet edits"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T04:46:13.056Z"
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
    body: "Start: connect original Calc spill recovery and collapse to worksheet changes."
events:
  -
    type: "status"
    at: "2026-12-03T04:46:13.421Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Calc spill recovery and collapse to worksheet changes."
doc_version: 3
doc_updated_at: "2026-12-03T04:46:13.421Z"
doc_updated_by: "CODER"
description: "Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo."
sections:
  Summary: |-
    Connect Calc matrix spill reconciliation to worksheet edits

    Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo.
  Scope: |-
    - In scope: Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo.
    - Out of scope: unrelated refactors not required for "Connect Calc matrix spill reconciliation to worksheet edits".
  Plan: "Add native tracking of spilled and expanded masters and defer geometry changes until calculation traversal is safe. Connect native edit, delete and history owners to the shell reconciliation, preserve complete-matrix clipboard protection and static dimensions, and port supported source regressions."
  Verify Steps: |-
    1. Run targeted Calc matrix, spill, history, current worksheet editing and ODS tests.
    2. Verify clearing a blocker and undo/redo with real Chromium worksheet operations.
    3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and scoped provenance/registry checks.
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

Connect Calc matrix spill reconciliation to worksheet edits

Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo.

## Scope

- In scope: Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo.
- Out of scope: unrelated refactors not required for "Connect Calc matrix spill reconciliation to worksheet edits".

## Plan

Add native tracking of spilled and expanded masters and defer geometry changes until calculation traversal is safe. Connect native edit, delete and history owners to the shell reconciliation, preserve complete-matrix clipboard protection and static dimensions, and port supported source regressions.

## Verify Steps

1. Run targeted Calc matrix, spill, history, current worksheet editing and ODS tests.
2. Verify clearing a blocker and undo/redo with real Chromium worksheet operations.
3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and scoped provenance/registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
