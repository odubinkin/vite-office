---
id: "202611290921-ZANEPE"
title: "Connect Calc Advanced Filter criteria ranges and query history"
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
  updated_at: "2026-11-29T09:21:36.887Z"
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
    body: "Start: connect Calc Advanced Filter criteria range and output to native query and history."
events:
  -
    type: "status"
    at: "2026-11-29T09:21:37.300Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Calc Advanced Filter criteria range and output to native query and history."
doc_version: 3
doc_updated_at: "2026-11-29T09:21:37.300Z"
doc_updated_by: "CODER"
description: "Port ScSpecialFilterDlg, native criteria table parsing and original query source ownership for in-place and fixed copied filtered output. Verify affected modules only with one worker."
sections:
  Summary: |-
    Connect Calc Advanced Filter criteria ranges and query history

    Port ScSpecialFilterDlg, native criteria table parsing and original query source ownership for in-place and fixed copied filtered output. Verify affected modules only with one worker.
  Scope: "Connect the native Advanced Filter modeless child, typed or picked criteria ranges and named criteria choices, two worksheet criteria layouts, native query options, fixed copy output, persistent source metadata and Undo/Redo. Share criteria parser with the existing database formula owner while retaining its evaluator. Scope includes Calc query and modeless reference modules, affected tests, registry and related pinned observations."
  Plan: "Read pinned ScSpecialFilterDlg, CreateQueryParam and query operation source; share native criteria area and filter options owners; bind sheet commands and output; preserve original criteria pointer, query history and round trip."
  Verify Steps: "Check pinned ScSpecialFilterDlg, CreateStarQuery/CreateExcelQuery and tdf147830. Verify named and picked references, invalid areas, AND/OR semantics and formatting types, fixed copied results, source pointer on reopen and ODS, Undo/Redo, and affected existing database formula cases. Run affected tests only with one worker plus Office types, scoped formatting/lint/JSDoc, file size, module boundaries, routing, Calc inventory and scoped provenance."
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

Connect Calc Advanced Filter criteria ranges and query history

Port ScSpecialFilterDlg, native criteria table parsing and original query source ownership for in-place and fixed copied filtered output. Verify affected modules only with one worker.

## Scope

Connect the native Advanced Filter modeless child, typed or picked criteria ranges and named criteria choices, two worksheet criteria layouts, native query options, fixed copy output, persistent source metadata and Undo/Redo. Share criteria parser with the existing database formula owner while retaining its evaluator. Scope includes Calc query and modeless reference modules, affected tests, registry and related pinned observations.

## Plan

Read pinned ScSpecialFilterDlg, CreateQueryParam and query operation source; share native criteria area and filter options owners; bind sheet commands and output; preserve original criteria pointer, query history and round trip.

## Verify Steps

Check pinned ScSpecialFilterDlg, CreateStarQuery/CreateExcelQuery and tdf147830. Verify named and picked references, invalid areas, AND/OR semantics and formatting types, fixed copied results, source pointer on reopen and ODS, Undo/Redo, and affected existing database formula cases. Run affected tests only with one worker plus Office types, scoped formatting/lint/JSDoc, file size, module boundaries, routing, Calc inventory and scoped provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
