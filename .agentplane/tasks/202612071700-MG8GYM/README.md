---
id: "202612071700-MG8GYM"
title: "Connect Calc native Multiple Operations dialog and table formulas"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T17:00:21.031Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-12-07T17:01:29.730Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-07T17:01:29.730Z"
doc_updated_by: "CODER"
description: "Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo."
sections:
  Summary: |-
    Connect Calc native Multiple Operations dialog and table formulas

    Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo.
  Scope: |-
    - In scope: Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo.
    - Out of scope: unrelated refactors not required for "Connect Calc native Multiple Operations dialog and table formulas".
  Plan: "Connect original Data > Multiple Operations across the native modeless reference dialog, typed Sfx slots, document operation and formula evaluation. Implement the necessary source ScRefAddress/ScTabOpParam values, original relative and absolute table-operation formula generation, native temporary reference substitution, dependency invalidation and restoration over the actual spreadsheet formula model, and grouped operation history. Preserve source column, row and two-input placement and formula-range validation. Keep existing browser-native dialog and document lifecycle policy. Port both pinned multipleOperations.py UI cases, testMultipleOperations direct and indirect reference cases, and cover native two-input geometry, protection and undo, persistent formula calculation and ODS round trip with focused checks on one Vitest worker."
  Verify Steps: |-
    1. Compare the original three and five reference token shapes, row/column source offsets, source range limits, temporary reference interception, dependency collection/restoration, error handling and retained data against the pinned source. Port the pinned direct and indirect testMultipleOperations cases.
    2. Verify the mounted Data slot, original range and cell inputs, source validation messages and worksheet ref picking, both pinned UI fixtures, one- and two-input result cells, original source inputs, before/after recalculation, protection, Undo/Redo and ODS formula round trip.
    3. Run affected formula/interpreter, document, reference, history, ODS and mounted dialog tests with one worker. Run typecheck, ESLint, Prettier, docs, resources, boundaries, source tree, file-size, provenance and whitespace checks.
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

Connect Calc native Multiple Operations dialog and table formulas

Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo.

## Scope

- In scope: Connect the original Data Multiple Operations view, typed ScTabOp item and persisted native table-operation formulas with live temporary dependency substitution, source restoration and undo.
- Out of scope: unrelated refactors not required for "Connect Calc native Multiple Operations dialog and table formulas".

## Plan

Connect original Data > Multiple Operations across the native modeless reference dialog, typed Sfx slots, document operation and formula evaluation. Implement the necessary source ScRefAddress/ScTabOpParam values, original relative and absolute table-operation formula generation, native temporary reference substitution, dependency invalidation and restoration over the actual spreadsheet formula model, and grouped operation history. Preserve source column, row and two-input placement and formula-range validation. Keep existing browser-native dialog and document lifecycle policy. Port both pinned multipleOperations.py UI cases, testMultipleOperations direct and indirect reference cases, and cover native two-input geometry, protection and undo, persistent formula calculation and ODS round trip with focused checks on one Vitest worker.

## Verify Steps

1. Compare the original three and five reference token shapes, row/column source offsets, source range limits, temporary reference interception, dependency collection/restoration, error handling and retained data against the pinned source. Port the pinned direct and indirect testMultipleOperations cases.
2. Verify the mounted Data slot, original range and cell inputs, source validation messages and worksheet ref picking, both pinned UI fixtures, one- and two-input result cells, original source inputs, before/after recalculation, protection, Undo/Redo and ODS formula round trip.
3. Run affected formula/interpreter, document, reference, history, ODS and mounted dialog tests with one worker. Run typecheck, ESLint, Prettier, docs, resources, boundaries, source tree, file-size, provenance and whitespace checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
