---
id: "202612071144-RKMNQP"
title: "Connect native Calc Duplicate Sheet and grouped sheet-copy history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "sheet"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T11:44:37.498Z"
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
    at: "2026-12-07T11:44:48.118Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-07T11:44:48.118Z"
doc_updated_by: "CODER"
description: "Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo."
sections:
  Summary: |-
    Connect native Calc Duplicate Sheet and grouped sheet-copy history

    Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo.
  Scope: |-
    - In scope: Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo.
    - Out of scope: unrelated refactors not required for "Connect native Calc Duplicate Sheet and grouped sheet-copy history".
  Plan: "Connect the original Duplicate Sheet command in the Sheet menu and sheet-tab context menu. Follow LibreOffice's selected-sheet copy order, insertion anchor, source naming, protection and change-tracking gates, and copy-history ownership. Reuse existing sheet insertion/reference updates, table copying, name copying and native undo infrastructure. Include copied formulas, local/global used names, sheet formats and worksheet metadata supported by the current model. Port tdf150307 and cover multiple selected sheets, history, menu routing and navigation. Keep testing restricted to affected Calc suites."
  Verify Steps: |-
    1. Port tdf150307 and verify registered command/menu behavior, duplicate naming, multi-sheet ordering and selection, independent formatting and formula references, and grouped undo/redo.
    2. Run affected sheet-copy, named-range, insertion/deletion, menu, and persistence tests with one worker. Run typecheck, scoped lint and formatting, docs, resources, dependency and file-size checks, scoped provenance and diff checks.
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

Connect native Calc Duplicate Sheet and grouped sheet-copy history

Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo.

## Scope

- In scope: Expose the existing sheet-copy mechanisms through Duplicate Sheet, with source multi-selection, valid copy names, formula and sheet metadata, selection, and undo and redo.
- Out of scope: unrelated refactors not required for "Connect native Calc Duplicate Sheet and grouped sheet-copy history".

## Plan

Connect the original Duplicate Sheet command in the Sheet menu and sheet-tab context menu. Follow LibreOffice's selected-sheet copy order, insertion anchor, source naming, protection and change-tracking gates, and copy-history ownership. Reuse existing sheet insertion/reference updates, table copying, name copying and native undo infrastructure. Include copied formulas, local/global used names, sheet formats and worksheet metadata supported by the current model. Port tdf150307 and cover multiple selected sheets, history, menu routing and navigation. Keep testing restricted to affected Calc suites.

## Verify Steps

1. Port tdf150307 and verify registered command/menu behavior, duplicate naming, multi-sheet ordering and selection, independent formatting and formula references, and grouped undo/redo.
2. Run affected sheet-copy, named-range, insertion/deletion, menu, and persistence tests with one worker. Run typecheck, scoped lint and formatting, docs, resources, dependency and file-size checks, scoped provenance and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
