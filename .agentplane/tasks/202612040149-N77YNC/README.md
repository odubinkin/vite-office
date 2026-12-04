---
id: "202612040149-N77YNC"
title: "Move Calc column stores for horizontal structural edits"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612040123-GM1T3K"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T01:50:11.097Z"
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
    body: "Start: port native column store moves and the horizontal document operation."
events:
  -
    type: "status"
    at: "2026-12-04T01:50:11.743Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: port native column store moves and the horizontal document operation."
doc_version: 3
doc_updated_at: "2026-12-04T01:50:11.743Z"
doc_updated_by: "CODER"
description: "Port original ScColumn::SwapCol and MoveTo, table-wide and partial horizontal row-strip storage moves, original geometry and attribute inheritance, and their integration with ScDocument InsertCol and DeleteCol reference phases. Verify real formulas, notes, broadcasts and shifted column metadata before exposing column commands."
sections:
  Summary: |-
    Move Calc column stores for horizontal structural edits

    Port original ScColumn::SwapCol and MoveTo, table-wide and partial horizontal row-strip storage moves, original geometry and attribute inheritance, and their integration with ScDocument InsertCol and DeleteCol reference phases. Verify real formulas, notes, broadcasts and shifted column metadata before exposing column commands.
  Scope: "Implement the native horizontal structural store, ScTable and ScDocument paths. Support contiguous or selected sheets and partial row strips, original column width/flags, visibility, pagination, outlines, conditional ranges, formula/listener and sparse undo-reference phases. UI commands, dialog edits and FitBlock execution are follow-on integration."
  Plan: "Map native C++ table, column, reference and listener owners via Graphify and pinned sources. Port horizontal cell and attributes movement, geometry admission, and column insert/delete core phases on the actual Calc document. Port related native structural and reference tests and run the declared targeted checks."
  Verify Steps: "1. Run focused Calc core tests for whole-column and partial horizontal operations, edge admission, formula/reference listeners, notes and shifted column geometry. 2. Run office typecheck, scoped lint, format, JSDoc, size, module boundaries, provenance and diff checks. 3. Compare original operation sequencing and bounds with the pinned core and record residual differences."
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

Move Calc column stores for horizontal structural edits

Port original ScColumn::SwapCol and MoveTo, table-wide and partial horizontal row-strip storage moves, original geometry and attribute inheritance, and their integration with ScDocument InsertCol and DeleteCol reference phases. Verify real formulas, notes, broadcasts and shifted column metadata before exposing column commands.

## Scope

Implement the native horizontal structural store, ScTable and ScDocument paths. Support contiguous or selected sheets and partial row strips, original column width/flags, visibility, pagination, outlines, conditional ranges, formula/listener and sparse undo-reference phases. UI commands, dialog edits and FitBlock execution are follow-on integration.

## Plan

Map native C++ table, column, reference and listener owners via Graphify and pinned sources. Port horizontal cell and attributes movement, geometry admission, and column insert/delete core phases on the actual Calc document. Port related native structural and reference tests and run the declared targeted checks.

## Verify Steps

1. Run focused Calc core tests for whole-column and partial horizontal operations, edge admission, formula/reference listeners, notes and shifted column geometry. 2. Run office typecheck, scoped lint, format, JSDoc, size, module boundaries, provenance and diff checks. 3. Compare original operation sequencing and bounds with the pinned core and record residual differences.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
