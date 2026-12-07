---
id: "202612071603-M2GXK5"
title: "Connect Calc native insertion and link actions for block drops"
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
  updated_at: "2026-12-07T16:03:15.528Z"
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
    at: "2026-12-07T16:03:30.242Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-07T16:03:30.242Z"
doc_updated_by: "CODER"
description: "Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior."
sections:
  Summary: |-
    Connect Calc native insertion and link actions for block drops

    Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior.
  Scope: |-
    - In scope: Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc native insertion and link actions for block drops".
  Plan: "Complete same-worksheet private block drop modifiers using the existing native marked-source, cell shift and clip-paste owners. Port Alt insertion-mode selection, direction and overlap admission, source/destination and cursor correction around the original insertion and deletion sequence, and the original compound Move/Copy history. Connect the native LinkBlock path with absolute link creation through the existing paste operation and original overlap checks. Mirror original modifier release and pane drop-frame geometry in the browser. Complete the ordinary drag undo/redo view binding so the active cursor and marked area follow upstream history behavior. Exercise successful vertical/horizontal insert moves and copies, same-document link formulas, protected or conflicting drops, and one-step Undo/Redo. Record and preserve verified source edge cases. Stay inside the normal worksheet and existing cell transfer scope and run only affected tests, one worker."
  Verify Steps: |-
    1. Verify pinned AcceptPrivateDrop, DropTransferObj and LinkBlock geometry, mode direction and overlap admission, source/destination and cursor shifts, original error boundaries, and one compound action.
    2. Exercise the actual Calc grid for modifier changes, direction-aware frame, same-column and same-row moves in both directions, copy insertion, reference-valued link drops, and cancellation. Check original clipboard and structural reference owners plus Undo and Redo viewport MarkData and cursor behavior.
    3. Run only affected pointer, structural edit, block drag, clipboard, formula-reference, history and pane suites with one Vitest worker. Run typecheck, scoped ESLint and Prettier, resources, dependencies, source tree, file size, docs, whitespace and provenance.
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

Connect Calc native insertion and link actions for block drops

Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior.

## Scope

- In scope: Connect original same-worksheet insertion and link actions through native range transfer, bounded cell shifts and linked paste, including view and compound history behavior.
- Out of scope: unrelated refactors not required for "Connect Calc native insertion and link actions for block drops".

## Plan

Complete same-worksheet private block drop modifiers using the existing native marked-source, cell shift and clip-paste owners. Port Alt insertion-mode selection, direction and overlap admission, source/destination and cursor correction around the original insertion and deletion sequence, and the original compound Move/Copy history. Connect the native LinkBlock path with absolute link creation through the existing paste operation and original overlap checks. Mirror original modifier release and pane drop-frame geometry in the browser. Complete the ordinary drag undo/redo view binding so the active cursor and marked area follow upstream history behavior. Exercise successful vertical/horizontal insert moves and copies, same-document link formulas, protected or conflicting drops, and one-step Undo/Redo. Record and preserve verified source edge cases. Stay inside the normal worksheet and existing cell transfer scope and run only affected tests, one worker.

## Verify Steps

1. Verify pinned AcceptPrivateDrop, DropTransferObj and LinkBlock geometry, mode direction and overlap admission, source/destination and cursor shifts, original error boundaries, and one compound action.
2. Exercise the actual Calc grid for modifier changes, direction-aware frame, same-column and same-row moves in both directions, copy insertion, reference-valued link drops, and cancellation. Check original clipboard and structural reference owners plus Undo and Redo viewport MarkData and cursor behavior.
3. Run only affected pointer, structural edit, block drag, clipboard, formula-reference, history and pane suites with one Vitest worker. Run typecheck, scoped ESLint and Prettier, resources, dependencies, source tree, file size, docs, whitespace and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
