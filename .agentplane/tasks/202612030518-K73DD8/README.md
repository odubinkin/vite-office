---
id: "202612030518-K73DD8"
title: "Connect whole-matrix cut and worksheet paste history"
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
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T05:18:41.202Z"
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
    body: "Start: admit and move whole matrices through the native worksheet cut path."
events:
  -
    type: "status"
    at: "2026-12-03T05:18:41.823Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: admit and move whole matrices through the native worksheet cut path."
doc_version: 3
doc_updated_at: "2026-12-03T05:18:41.823Z"
doc_updated_by: "CODER"
description: "Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state."
sections:
  Summary: |-
    Connect whole-matrix cut and worksheet paste history

    Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state.
  Scope: |-
    - In scope: Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state.
    - Out of scope: unrelated refactors not required for "Connect whole-matrix cut and worksheet paste history".
  Plan: "Use the original editable-selection test for whole-matrix cuts. Route the existing cut and drag transfer owners through matrix-aware copy, reference updates, and history, including spill state when cut/paste is undone or repeated. Verify preserved protection and fragment rejection."
  Verify Steps: |-
    1. Run targeted cut, reference and matrix clipboard/history tests.
    2. Move a complete matrix through the real worksheet clipboard in Chromium and verify Undo/Redo and reference behavior.
    3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and scoped registry/provenance checks.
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

Connect whole-matrix cut and worksheet paste history

Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state.

## Scope

- In scope: Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state.
- Out of scope: unrelated refactors not required for "Connect whole-matrix cut and worksheet paste history".

## Plan

Use the original editable-selection test for whole-matrix cuts. Route the existing cut and drag transfer owners through matrix-aware copy, reference updates, and history, including spill state when cut/paste is undone or repeated. Verify preserved protection and fragment rejection.

## Verify Steps

1. Run targeted cut, reference and matrix clipboard/history tests.
2. Move a complete matrix through the real worksheet clipboard in Chromium and verify Undo/Redo and reference behavior.
3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and scoped registry/provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
