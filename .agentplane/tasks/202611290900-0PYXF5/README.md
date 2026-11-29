---
id: "202611290900-0PYXF5"
title: "Connect Calc Standard Filter Copy Results destination and query history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "filter"
  - "ui"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T09:01:17.631Z"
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
    body: "Start: connect original Standard Filter output address, query operation and copied destination history."
events:
  -
    type: "status"
    at: "2026-11-29T09:01:17.992Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Standard Filter output address, query operation and copied destination history."
doc_version: 3
doc_updated_at: "2026-11-29T09:01:17.992Z"
doc_updated_by: "CODER"
description: "Bind native Standard Filter destination address and picker, original source cursor restoration and copied row QueryOperation using represented Calc cell/range owners. Cover same-sheet and cross-sheet results, destination attributes and named range state, persistence and Undo. Verify affected modules only."
sections:
  Summary: |-
    Connect Calc Standard Filter Copy Results destination and query history

    Bind native Standard Filter destination address and picker, original source cursor restoration and copied row QueryOperation using represented Calc cell/range owners. Cover same-sheet and cross-sheet results, destination attributes and named range state, persistence and Undo. Verify affected modules only.
  Scope: "Implement Standard Filter Copy results to, named destination choices, original reference picking and Keep filter criteria. Use QueryOperation and original row copying for editable fixed destinations, including same-sheet and cross-sheet ranges, existing destination formatting policy, query metadata, result selection and native history. Addressable range shifts for destinations configured to resize remain with the structural FitBlock owner. Scope covers relevant Calc query, range, view and dialog modules, affected tests, Calc registry and suspected upstream findings."
  Plan: "Read reference dialog and query operation owners; share row evaluation and native CopyData; capture destination and descriptor history; bind destination options and reference input; verify in-place and fixed query results through actual workbook commands."
  Verify Steps: "Compare pinned QueryOperation, table2/table3, filtdlg/foptmgr, undo and native Standard Filter copy result tests. Test same-sheet and next-sheet results, names and reference picking, header, relative formula and formatting transport, named destination and existing output clearing, persistent query and Undo/Redo. Run affected modules only with one worker plus Office types, scoped lint/format/JSDoc, dependencies, size, routing, Calc parity inventory and provenance."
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

Connect Calc Standard Filter Copy Results destination and query history

Bind native Standard Filter destination address and picker, original source cursor restoration and copied row QueryOperation using represented Calc cell/range owners. Cover same-sheet and cross-sheet results, destination attributes and named range state, persistence and Undo. Verify affected modules only.

## Scope

Implement Standard Filter Copy results to, named destination choices, original reference picking and Keep filter criteria. Use QueryOperation and original row copying for editable fixed destinations, including same-sheet and cross-sheet ranges, existing destination formatting policy, query metadata, result selection and native history. Addressable range shifts for destinations configured to resize remain with the structural FitBlock owner. Scope covers relevant Calc query, range, view and dialog modules, affected tests, Calc registry and suspected upstream findings.

## Plan

Read reference dialog and query operation owners; share row evaluation and native CopyData; capture destination and descriptor history; bind destination options and reference input; verify in-place and fixed query results through actual workbook commands.

## Verify Steps

Compare pinned QueryOperation, table2/table3, filtdlg/foptmgr, undo and native Standard Filter copy result tests. Test same-sheet and next-sheet results, names and reference picking, header, relative formula and formatting transport, named destination and existing output clearing, persistent query and Undo/Redo. Run affected modules only with one worker plus Office types, scoped lint/format/JSDoc, dependencies, size, routing, Calc parity inventory and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
