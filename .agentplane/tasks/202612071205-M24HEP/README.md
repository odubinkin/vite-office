---
id: "202612071205-M24HEP"
title: "Connect Calc cycle cell reference types in the grid and formula editor"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "formula-references"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T12:06:22.657Z"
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
    body: "Start: port native ScRefFinder and connect grid and edit-view reference cycling."
events:
  -
    type: "status"
    at: "2026-12-07T12:06:29.941Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: port native ScRefFinder and connect grid and edit-view reference cycling."
doc_version: 3
doc_updated_at: "2026-12-07T12:06:29.941Z"
doc_updated_by: "CODER"
description: "Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue."
sections:
  Summary: |-
    Connect Calc cycle cell reference types in the grid and formula editor

    Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue.
  Scope: |-
    - In scope: Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue.
    - Out of scope: unrelated refactors not required for "Connect Calc cycle cell reference types in the grid and formula editor".
  Plan: "Expose the pinned SID_TOGGLE_REL in the original Sheet menu and keyboard routing while using the current grid or edit subshell. Port ScRefFinder around the implemented Calc address parser/formatter and native conventions. Preserve UTF-16 selection expansion, separators, quoting, A1/R1C1 flag cycles and recognized external reference qualifiers. On the worksheet use the existing marks, edit admission, formula and matrix owners, snapshots and ScUndoRefConversion history. In the live editor update the native input and converted reference selection. Port the pinned testToggleRefFlag table and cover original no-reference behavior, browser command state, worksheet history and active editor selection. Check affected suites with one worker, static checks, and scoped upstream provenance."
  Verify Steps: |-
    1. Port testToggleRefFlag and verify A1/R1C1, local/qualified references, selection edges, multi-line drafts, live editor state, protected worksheets, matrix admission, and grouped worksheet undo/redo through the real menu/keyboard dispatch.
    2. Run only affected Calc reference parsing, formula editor and worksheet history suites with one worker. Run typecheck, scoped lint/format, docs, Calc resources, dependency and file-size checks, scoped provenance, and diff checks.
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

Connect Calc cycle cell reference types in the grid and formula editor

Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue.

## Scope

- In scope: Expose native Toggle Relative from Sheet and the assigned keyboard accelerator. Reuse Calc address conventions, selected-range editing, the live input edit owner, matrix mode and native history. Add the source reference finder and worksheet command glue.
- Out of scope: unrelated refactors not required for "Connect Calc cycle cell reference types in the grid and formula editor".

## Plan

Expose the pinned SID_TOGGLE_REL in the original Sheet menu and keyboard routing while using the current grid or edit subshell. Port ScRefFinder around the implemented Calc address parser/formatter and native conventions. Preserve UTF-16 selection expansion, separators, quoting, A1/R1C1 flag cycles and recognized external reference qualifiers. On the worksheet use the existing marks, edit admission, formula and matrix owners, snapshots and ScUndoRefConversion history. In the live editor update the native input and converted reference selection. Port the pinned testToggleRefFlag table and cover original no-reference behavior, browser command state, worksheet history and active editor selection. Check affected suites with one worker, static checks, and scoped upstream provenance.

## Verify Steps

1. Port testToggleRefFlag and verify A1/R1C1, local/qualified references, selection edges, multi-line drafts, live editor state, protected worksheets, matrix admission, and grouped worksheet undo/redo through the real menu/keyboard dispatch.
2. Run only affected Calc reference parsing, formula editor and worksheet history suites with one worker. Run typecheck, scoped lint/format, docs, Calc resources, dependency and file-size checks, scoped provenance, and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
