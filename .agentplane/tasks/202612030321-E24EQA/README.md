---
id: "202612030321-E24EQA"
title: "Connect Calc optimal row height and column width"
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
verify:
  - "Run focused Calc dimension, metric dialog, header and history tests and repository static checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T03:21:46.744Z"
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
    body: "Start: Connect the source optimal worksheet sizing and metric dialogs over native geometry and history."
events:
  -
    type: "status"
    at: "2026-12-03T03:21:47.129Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect the source optimal worksheet sizing and metric dialogs over native geometry and history."
doc_version: 3
doc_updated_at: "2026-12-03T03:21:47.129Z"
doc_updated_by: "CODER"
description: "Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests."
sections:
  Summary: |-
    Connect Calc optimal row height and column width

    Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests.
  Scope: |-
    - In scope: Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests.
    - Out of scope: unrelated refactors not required for "Connect Calc optimal row height and column width".
  Plan: "Implement native optimal column and row sizing using the existing metric, sheet geometry, row-height and undo owners. Connect the source UI and typed slots and header gesture. Verify size, padding, visibility, sparse selection, native history and dialog behavior."
  Verify Steps: |-
    1. Run scoped Calc geometry, width and height, metric dialog, header, and worksheet history tests.
    2. Verify original typed slots, menu and double-click fit in the browser.
    3. Verify types, scoped lint and formatting, module boundaries, file sizes and provenance. Record source differences.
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

Connect Calc optimal row height and column width

Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests.

## Scope

- In scope: Connect source optimal size commands, metric dialogs and header double click to the worksheet sizing owners. Preserve selection, source default padding, hidden and filtered behavior, typed arguments and geometry undo. Implement the necessary browser measurement adapter and source tests.
- Out of scope: unrelated refactors not required for "Connect Calc optimal row height and column width".

## Plan

Implement native optimal column and row sizing using the existing metric, sheet geometry, row-height and undo owners. Connect the source UI and typed slots and header gesture. Verify size, padding, visibility, sparse selection, native history and dialog behavior.

## Verify Steps

1. Run scoped Calc geometry, width and height, metric dialog, header, and worksheet history tests.
2. Verify original typed slots, menu and double-click fit in the browser.
3. Verify types, scoped lint and formatting, module boundaries, file sizes and provenance. Record source differences.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
