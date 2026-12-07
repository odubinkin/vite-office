---
id: "202612071409-F3N2A5"
title: "Implement Calc Page Break Preview boundary dragging and print scaling"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "page-breaks"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T14:09:58.549Z"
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
    body: "Start: port the original page preview hit tests, range and break dragging, and native print scaling/history."
events:
  -
    type: "status"
    at: "2026-12-07T14:10:06.436Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: port the original page preview hit tests, range and break dragging, and native print scaling/history."
doc_version: 3
doc_updated_at: "2026-12-07T14:10:06.436Z"
doc_updated_by: "CODER"
description: "Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview."
sections:
  Summary: |-
    Implement Calc Page Break Preview boundary dragging and print scaling

    Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview.
  Scope: |-
    - In scope: Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview.
    - Out of scope: unrelated refactors not required for "Implement Calc Page Break Preview boundary dragging and print scaling".
  Plan: |-
    1. Port the native ScGridWindow hit priority, edge and corner tolerance, snap-before-cell tracking, replace/remove transitions and live page-preview drag geometry. Integrate the original pointer types, capture lifecycle, Escape, and scrolling at a pane edge with current measured browser grid coordinates.
    2. Apply accepted range border changes through the original print-range transaction. Move computed and manual boundaries through the original insert/delete APIs, harden the preceding source boundary when a page grows, and group the resulting break and scale history. Keep the preview's text and document drawing data separate from drag state.
    3. Port ScDocShell::AdjustPrintZoom and ScPrintFunc::GetScaleData for the original paper-size calculations over repeat rows/columns, hidden geometry and configured header/footer extents. Preserve normal page style, application zoom and print scaling semantics.
    4. Exercise real pane geometry and both drag axes, cancel and outside drops, labels and live tracking, computed-to-manual moves, print-range resizing and grouped undo/redo. Record confirmed suspicious upstream behavior in the native parity notes. Use existing page and viewport tests with one worker and run the standard scoped checks.
  Verify Steps: |-
    1. Verify source hit tolerance and edge/corner priority, cross-pane and snapped coordinates, read-only hover, Escape and unchanged drop, print-range editing, manual and computed break moves, scaling and source Undo/Redo/Repeat. Verify the native max-row residual rule if confirmed.
    2. Run affected Page Break Preview, page boundary, print-range/scale and pointer/pane suites with one Vitest worker. Check TypeScript, scoped ESLint/Prettier, docs, resources, dependencies, file size, provenance and whitespace. Run affected tests only.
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

Implement Calc Page Break Preview boundary dragging and print scaling

Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview.

## Scope

- In scope: Implement native hit testing, pointer tracking, print range resizing, manual page-break moves and source print-scale adjustments and history in Calc Page Break Preview.
- Out of scope: unrelated refactors not required for "Implement Calc Page Break Preview boundary dragging and print scaling".

## Plan

1. Port the native ScGridWindow hit priority, edge and corner tolerance, snap-before-cell tracking, replace/remove transitions and live page-preview drag geometry. Integrate the original pointer types, capture lifecycle, Escape, and scrolling at a pane edge with current measured browser grid coordinates.
2. Apply accepted range border changes through the original print-range transaction. Move computed and manual boundaries through the original insert/delete APIs, harden the preceding source boundary when a page grows, and group the resulting break and scale history. Keep the preview's text and document drawing data separate from drag state.
3. Port ScDocShell::AdjustPrintZoom and ScPrintFunc::GetScaleData for the original paper-size calculations over repeat rows/columns, hidden geometry and configured header/footer extents. Preserve normal page style, application zoom and print scaling semantics.
4. Exercise real pane geometry and both drag axes, cancel and outside drops, labels and live tracking, computed-to-manual moves, print-range resizing and grouped undo/redo. Record confirmed suspicious upstream behavior in the native parity notes. Use existing page and viewport tests with one worker and run the standard scoped checks.

## Verify Steps

1. Verify source hit tolerance and edge/corner priority, cross-pane and snapped coordinates, read-only hover, Escape and unchanged drop, print-range editing, manual and computed break moves, scaling and source Undo/Redo/Repeat. Verify the native max-row residual rule if confirmed.
2. Run affected Page Break Preview, page boundary, print-range/scale and pointer/pane suites with one Vitest worker. Check TypeScript, scoped ESLint/Prettier, docs, resources, dependencies, file size, provenance and whitespace. Run affected tests only.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
