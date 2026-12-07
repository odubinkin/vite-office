---
id: "202612071546-WN9WAT"
title: "Connect Calc native selected block drag, move and copy"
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
  updated_at: "2026-12-07T15:47:01.610Z"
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
    at: "2026-12-07T15:47:16.633Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-07T15:47:16.633Z"
doc_updated_by: "CODER"
description: "Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior."
sections:
  Summary: |-
    Connect Calc native selected block drag, move and copy

    Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior.
  Scope: |-
    - In scope: Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc native selected block drag, move and copy".
  Plan: "Connect original Calc simple marked block movement and duplication by dragging within the same worksheet. Preserve the selected starting cell's offset inside the marked rectangle, original selection-engine start and drop validation, copy versus move modifier, native drop rectangle, filtered row behavior, and final marks and cursor. Reuse the active worksheet and pane-aware pointer tracking. Port the needed MoveBlockOperation and ScUndoDragDrop contracts, preserving overlapping edits, native clipboard storage, formula reference updates, editability, and atomic history. Keep scope to local same-worksheet normal drag operations over the represented cell data. Desktop cross-document transfer, alternate sheet views, grouped sheets, chart/pivot-specific drops, link and Alt insertion drops are separate source branches. Preserve existing platform save, recovery, clipboard and other pointer behavior. Port applicable pinned MoveBlock regression cases and run affected tests on one worker with static and provenance checks."
  Verify Steps: |-
    1. Source-match selection admission, clicked-cell offset, destination clipping, move/copy eligibility, filtered and protected areas, drop feedback, cancellation and destination range selection. Exercise the mounted worksheet with ordinary selection, editing, fill markers and frozen panes.
    2. Port pinned native MoveBlock tests for overlapping move and relative and dependent formula references, verifying native clipboard transfer, rejection without partial updates, and one-step undo and redo. Verify source and destination data and marks through user-visible gestures.
    3. Run only related block move, pointer, pane, clipboard, structural formula and undo suites with one Vitest worker. Run typecheck, scoped ESLint and Prettier, source tree, resources, dependencies, file size, docs, whitespace and scoped provenance.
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

Connect Calc native selected block drag, move and copy

Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior.

## Scope

- In scope: Connect the source selection drag engine and worksheet drop feedback for local move and copy. Complete the needed MoveBlockOperation and ScUndoDragDrop owners including reference updates, overlap, filtered-row and protection behavior.
- Out of scope: unrelated refactors not required for "Connect Calc native selected block drag, move and copy".

## Plan

Connect original Calc simple marked block movement and duplication by dragging within the same worksheet. Preserve the selected starting cell's offset inside the marked rectangle, original selection-engine start and drop validation, copy versus move modifier, native drop rectangle, filtered row behavior, and final marks and cursor. Reuse the active worksheet and pane-aware pointer tracking. Port the needed MoveBlockOperation and ScUndoDragDrop contracts, preserving overlapping edits, native clipboard storage, formula reference updates, editability, and atomic history. Keep scope to local same-worksheet normal drag operations over the represented cell data. Desktop cross-document transfer, alternate sheet views, grouped sheets, chart/pivot-specific drops, link and Alt insertion drops are separate source branches. Preserve existing platform save, recovery, clipboard and other pointer behavior. Port applicable pinned MoveBlock regression cases and run affected tests on one worker with static and provenance checks.

## Verify Steps

1. Source-match selection admission, clicked-cell offset, destination clipping, move/copy eligibility, filtered and protected areas, drop feedback, cancellation and destination range selection. Exercise the mounted worksheet with ordinary selection, editing, fill markers and frozen panes.
2. Port pinned native MoveBlock tests for overlapping move and relative and dependent formula references, verifying native clipboard transfer, rejection without partial updates, and one-step undo and redo. Verify source and destination data and marks through user-visible gestures.
3. Run only related block move, pointer, pane, clipboard, structural formula and undo suites with one Vitest worker. Run typecheck, scoped ESLint and Prettier, source tree, resources, dependencies, file size, docs, whitespace and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
