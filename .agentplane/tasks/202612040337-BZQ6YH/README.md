---
id: "202612040337-BZQ6YH"
title: "Connect Calc Fill Sheets to native selected-sheet copy and dialog"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on:
  - "202612040320-Z0ZGPM"
tags:
  - "calc"
  - "clipboard"
  - "fill"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T03:37:30.957Z"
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
    body: "Start: connect the original Fill Sheets command, shared fill-mode dialog, actual tab copy and native history."
events:
  -
    type: "status"
    at: "2026-12-04T03:38:21.624Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original Fill Sheets command, shared fill-mode dialog, actual tab copy and native history."
doc_version: 3
doc_updated_at: "2026-12-04T03:38:21.624Z"
doc_updated_by: "CODER"
description: "Expose original Fill Sheets command and source Fill mode. Use actual selected tabs and marked cells for native copy, linked formulas, arithmetic and skip-empty mixing with dedicated history."
sections:
  Summary: |-
    Connect Calc Fill Sheets to native selected-sheet copy and dialog

    Expose original Fill Sheets command and source Fill mode. Use actual selected tabs and marked cells for native copy, linked formulas, arithmetic and skip-empty mixing with dedicated history.
  Scope: "Connect native FillTable to the original Fill Sheets mode of ScInsertContentsDlg and its Flags argument. Fill marked tabs from the current sheet using original rectangular and disjoint copy, notes, optional reference links and arithmetic/skip-empty behavior. Add native undo, redo and repeat and preserve selection admission and existing document I/O settings."
  Plan: "Trace pinned FillTable dispatch, ScInsertContentsDlg Fill mode, marked table copy and native undo. Reuse existing mark, note, link and arithmetic owners. Wire clipboard-compatible fill options and the original Sheet menu slot. Add source-backed targeted regressions and document confirmed original edge behavior."
  Verify Steps: "1. Run targeted Fill Sheets UI and model regressions for group selection, dialog restrictions, flags, note and formula copy, links, skip-empty, arithmetic, protected cells and history. 2. Rerun affected clipboard, paste dialog, sheet tab/group and regression suites. 3. Verify resources, typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and diff."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the implementation commit to remove the Fill Sheets command route and its new document/history path. Existing paste and single-sheet fill remain independently testable without migration."
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc Fill Sheets to native selected-sheet copy and dialog

Expose original Fill Sheets command and source Fill mode. Use actual selected tabs and marked cells for native copy, linked formulas, arithmetic and skip-empty mixing with dedicated history.

## Scope

Connect native FillTable to the original Fill Sheets mode of ScInsertContentsDlg and its Flags argument. Fill marked tabs from the current sheet using original rectangular and disjoint copy, notes, optional reference links and arithmetic/skip-empty behavior. Add native undo, redo and repeat and preserve selection admission and existing document I/O settings.

## Plan

Trace pinned FillTable dispatch, ScInsertContentsDlg Fill mode, marked table copy and native undo. Reuse existing mark, note, link and arithmetic owners. Wire clipboard-compatible fill options and the original Sheet menu slot. Add source-backed targeted regressions and document confirmed original edge behavior.

## Verify Steps

1. Run targeted Fill Sheets UI and model regressions for group selection, dialog restrictions, flags, note and formula copy, links, skip-empty, arithmetic, protected cells and history. 2. Rerun affected clipboard, paste dialog, sheet tab/group and regression suites. 3. Verify resources, typecheck, scoped lint, Prettier, JSDoc, boundaries, file size, provenance and diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the implementation commit to remove the Fill Sheets command route and its new document/history path. Existing paste and single-sheet fill remain independently testable without migration.

## Findings
