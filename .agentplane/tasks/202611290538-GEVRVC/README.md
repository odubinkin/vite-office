---
id: "202611290538-GEVRVC"
title: "Connect Calc Detective precedent and dependent trace levels"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:38:29.919Z"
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
    body: "Start: connect Calc Detective trace levels to the native formula-reference and drawing owners."
events:
  -
    type: "status"
    at: "2026-11-29T05:38:30.282Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Calc Detective trace levels to the native formula-reference and drawing owners."
doc_version: 3
doc_updated_at: "2026-11-29T05:49:15.290Z"
doc_updated_by: "CODER"
description: "Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors."
sections:
  Summary: |-
    Connect Calc Detective precedent and dependent trace levels

    Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors.
  Scope: |-
    - In scope: Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors.
    - Out of scope: unrelated refactors not required for "Connect Calc Detective precedent and dependent trace levels".
  Plan: "Trace pinned detfunc level expansion, drawing identity, cross-sheet markers and deletion. Connect the four native slots to in-workbook formula traversal and existing draw-page and undo owners. Preserve arrows through native ODS highlighted ranges and Worker transfer. Leave Trace Error, automatic refresh and fill mode as separate command paths."
  Verify Steps: |-
    Inspect the pinned level insertion and deletion, draw arrow geometry, ODS Detective object format and relevant upstream tests.
    Run only affected Calc trace, drawing, formula, grid and ODS tests with one worker. Cover ranges, cycles, levels, cross-sheet indicators, undo, remove all, cut and Worker and ODS transfer.
    Verify Office types, scoped lint, format and JSDoc, file size, boundaries, routing, Calc inventory and source provenance.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    Checked the pinned LibreOffice trace commands, drawing anchors and ODF detective markup. The Calc menu and accelerators add and remove displayed levels in both directions. The drawing layer retains same-sheet range frames and cross-sheet markers through undo, Worker transfer and ODS export/import. Remove All clears arrows and invalid-data circles.

    The pinned Remove Dependents implementation retains an outgoing-only marker and removes sibling arrows that share a source anchor at a removed level. Both behaviors are covered by tests and documented as CALC-903 and CALC-904.

    Targeted Vitest passed 61 tests in 10 files with one worker. The regression adjacent to upstream testTdf150219 covers a transferred cross-sheet trace followed by document-level formula deletion. The Calc UI currently has no Cut command, so this test does not exercise cutting to the clipboard. Trace Error and trace replay are outside this task.

    Office TypeScript, scoped ESLint and Prettier, git diff check, JSDoc for 18 affected sources, file size, dependency boundaries, policy routing, Calc parity inventory and scoped provenance for 11 modules passed. The full test suite was not run.
id_source: "generated"
---
## Summary

Connect Calc Detective precedent and dependent trace levels

Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors.

## Scope

- In scope: Connect Trace Precedents, Trace Dependents, removal of their levels and Remove All Traces to native formula-reference traversal. Keep existing sheet drawing ownership, range frames, cross-sheet indicators, drawing undo and ODS and Worker anchors.
- Out of scope: unrelated refactors not required for "Connect Calc Detective precedent and dependent trace levels".

## Plan

Trace pinned detfunc level expansion, drawing identity, cross-sheet markers and deletion. Connect the four native slots to in-workbook formula traversal and existing draw-page and undo owners. Preserve arrows through native ODS highlighted ranges and Worker transfer. Leave Trace Error, automatic refresh and fill mode as separate command paths.

## Verify Steps

Inspect the pinned level insertion and deletion, draw arrow geometry, ODS Detective object format and relevant upstream tests.
Run only affected Calc trace, drawing, formula, grid and ODS tests with one worker. Cover ranges, cycles, levels, cross-sheet indicators, undo, remove all, cut and Worker and ODS transfer.
Verify Office types, scoped lint, format and JSDoc, file size, boundaries, routing, Calc inventory and source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

Checked the pinned LibreOffice trace commands, drawing anchors and ODF detective markup. The Calc menu and accelerators add and remove displayed levels in both directions. The drawing layer retains same-sheet range frames and cross-sheet markers through undo, Worker transfer and ODS export/import. Remove All clears arrows and invalid-data circles.

The pinned Remove Dependents implementation retains an outgoing-only marker and removes sibling arrows that share a source anchor at a removed level. Both behaviors are covered by tests and documented as CALC-903 and CALC-904.

Targeted Vitest passed 61 tests in 10 files with one worker. The regression adjacent to upstream testTdf150219 covers a transferred cross-sheet trace followed by document-level formula deletion. The Calc UI currently has no Cut command, so this test does not exercise cutting to the clipboard. Trace Error and trace replay are outside this task.

Office TypeScript, scoped ESLint and Prettier, git diff check, JSDoc for 18 affected sources, file size, dependency boundaries, policy routing, Calc parity inventory and scoped provenance for 11 modules passed. The full test suite was not run.
