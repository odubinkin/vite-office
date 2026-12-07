---
id: "202612071620-8H159B"
title: "Connect Calc native Goal Seek dialog and document solver"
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
  updated_at: "2026-12-07T16:21:15.570Z"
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
    at: "2026-12-07T16:24:29.421Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-07T16:24:29.421Z"
doc_updated_by: "CODER"
description: "Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface."
sections:
  Summary: |-
    Connect Calc native Goal Seek dialog and document solver

    Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface.
  Scope: |-
    - In scope: Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface.
    - Out of scope: unrelated refactors not required for "Connect Calc native Goal Seek dialog and document solver".
  Plan: "Connect the original Tools > Goal Seek dialog and result confirmation to the Calc document and native calculation owners. Implement the consumed ScDocument::Solver procedure using the actual formula cell, locale number formatter, direct trial value and dependency invalidation, restoring the original cell and document state before applying anything. Restore native workbook Goal Seek settings and source validation order, ScSolveParam/ScSolveItem, Sfx dialog and solve slot, source range picking/focus and confirmation default. Route accepted results through native EnterValue and Undo. Implement the original XGoalSeek seekGoal owner using the same document result semantics for pinned model tests. Retain the existing stack-specific browser save and input policy. Port the pinned blank, long-cycle, empty variable and failure regressions and UI fixture including remembered settings and rejected confirmation. Run only affected tests on one worker and scoped static checks."
  Verify Steps: |-
    1. Compare the source solver steps with the pinned implementation and verify tolerance, numerical formatting, nonconvergence, empty and typed source restoration, automatic calculation, document revision behavior, and UNO result and divergence fields.
    2. Verify source Tools slot, modeless reference edits, original error order and messages, remembered formula/target/variable settings, native exact and approximate question text, default No, actual EnterValue and Undo through the mounted Calc view. Port and run applicable GoalSeekTest.cxx and goalSeek.py fixtures.
    3. Run only affected solver, formula and dependency calculation, UNO model, history, modal/reference dialog and ODS fixture suites with one Vitest worker. Run typecheck, ESLint, Prettier, docs, resources, module boundaries, source tree, file size, scoped provenance and whitespace checks.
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

Connect Calc native Goal Seek dialog and document solver

Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface.

## Scope

- In scope: Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface.
- Out of scope: unrelated refactors not required for "Connect Calc native Goal Seek dialog and document solver".

## Plan

Connect the original Tools > Goal Seek dialog and result confirmation to the Calc document and native calculation owners. Implement the consumed ScDocument::Solver procedure using the actual formula cell, locale number formatter, direct trial value and dependency invalidation, restoring the original cell and document state before applying anything. Restore native workbook Goal Seek settings and source validation order, ScSolveParam/ScSolveItem, Sfx dialog and solve slot, source range picking/focus and confirmation default. Route accepted results through native EnterValue and Undo. Implement the original XGoalSeek seekGoal owner using the same document result semantics for pinned model tests. Retain the existing stack-specific browser save and input policy. Port the pinned blank, long-cycle, empty variable and failure regressions and UI fixture including remembered settings and rejected confirmation. Run only affected tests on one worker and scoped static checks.

## Verify Steps

1. Compare the source solver steps with the pinned implementation and verify tolerance, numerical formatting, nonconvergence, empty and typed source restoration, automatic calculation, document revision behavior, and UNO result and divergence fields.
2. Verify source Tools slot, modeless reference edits, original error order and messages, remembered formula/target/variable settings, native exact and approximate question text, default No, actual EnterValue and Undo through the mounted Calc view. Port and run applicable GoalSeekTest.cxx and goalSeek.py fixtures.
3. Run only affected solver, formula and dependency calculation, UNO model, history, modal/reference dialog and ODS fixture suites with one Vitest worker. Run typecheck, ESLint, Prettier, docs, resources, module boundaries, source tree, file size, scoped provenance and whitespace checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
