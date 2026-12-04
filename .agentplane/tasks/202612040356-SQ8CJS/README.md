---
id: "202612040356-SQ8CJS"
title: "Connect Calc Fill Series dialog and native sequence operations"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on:
  - "202612040337-BZQ6YH"
tags:
  - "calc"
  - "dialog"
  - "fill"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T03:56:40.182Z"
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
    body: "Start: connect the native Fill Series menu, dialog, table branches and original fill history."
events:
  -
    type: "status"
    at: "2026-12-04T03:56:48.264Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Fill Series menu, dialog, table branches and original fill history."
doc_version: 3
doc_updated_at: "2026-12-04T03:56:48.264Z"
doc_updated_by: "CODER"
description: "Connect the source Fill Series slot, dialog, sequence options and typed request to the existing Calc fill cell, format and history owners."
sections:
  Summary: |-
    Connect Calc Fill Series dialog and native sequence operations

    Connect the source Fill Series slot, dialog, sequence options and typed request to the existing Calc fill cell, format and history owners.
  Scope: "Connect the original Fill Series menu command, typed Sfx arguments and ScFillSeriesDlg, including direction, linear, growth, date and AutoFill choices. Extend the native table fill operation for iterations, formatted start and end values, limits, filters, matrix and protection checks. Reuse the workbook and view selection, formula, pattern and history owners. Keep existing application save and open behavior."
  Plan: "Trace the pinned Fill Series resource, native command, formatter, table algorithm and undo. Connect matching options and defaults, reuse existing fill services and implement missing native series branches. Port relevant upstream UI and core cases and document any preserved upstream anomalies."
  Verify Steps: "1. Run targeted Fill Series UI and core regressions for original menu, typed arguments, options, defaults, dates, limits, selected sheets, filters and history. 2. Rerun affected directional fill, reference, date formatter and command resource suites. 3. Check typecheck, scoped lint, Prettier, JSDoc, UI resources, module boundaries, source size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the task implementation commit to remove the source Series command and dialog route and its table algorithm. Existing directional fill and clipboard commands remain usable without a data migration."
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc Fill Series dialog and native sequence operations

Connect the source Fill Series slot, dialog, sequence options and typed request to the existing Calc fill cell, format and history owners.

## Scope

Connect the original Fill Series menu command, typed Sfx arguments and ScFillSeriesDlg, including direction, linear, growth, date and AutoFill choices. Extend the native table fill operation for iterations, formatted start and end values, limits, filters, matrix and protection checks. Reuse the workbook and view selection, formula, pattern and history owners. Keep existing application save and open behavior.

## Plan

Trace the pinned Fill Series resource, native command, formatter, table algorithm and undo. Connect matching options and defaults, reuse existing fill services and implement missing native series branches. Port relevant upstream UI and core cases and document any preserved upstream anomalies.

## Verify Steps

1. Run targeted Fill Series UI and core regressions for original menu, typed arguments, options, defaults, dates, limits, selected sheets, filters and history. 2. Rerun affected directional fill, reference, date formatter and command resource suites. 3. Check typecheck, scoped lint, Prettier, JSDoc, UI resources, module boundaries, source size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the task implementation commit to remove the source Series command and dialog route and its table algorithm. Existing directional fill and clipboard commands remain usable without a data migration.

## Findings
