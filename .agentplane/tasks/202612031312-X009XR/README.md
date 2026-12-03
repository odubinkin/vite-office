---
id: "202612031312-X009XR"
title: "Connect Calc Insert Sheet From File and linked sheet import"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612031246-2ASG80"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run affected Calc Insert Sheet, sheet import, formula reference, ODS and Worker tests."
  - "Run office typecheck, scoped ESLint, Prettier, JSDoc, source provenance, size and dependency checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T13:12:29.622Z"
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
    at: "2026-12-03T13:12:39.695Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-03T13:12:39.695Z"
doc_updated_by: "CODER"
description: "Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history."
sections:
  Summary: |-
    Connect Calc Insert Sheet From File and linked sheet import

    Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history.
  Scope: |-
    - In scope: Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history.
    - Out of scope: unrelated refactors not required for "Connect Calc Insert Sheet From File and linked sheet import".
  Plan: "Connect FID_INS_TABLE_EXT and ScInsertTableDlg file mode beside the existing blank-sheet controls. Share detached ODS, XLSX and CSV loading with External Data. Port ScViewFunc::ImportTables and ScDocument::TransferTab at their native boundaries using the existing table copy, format exchange, reference, geometry, and link metadata owners. Support source-order multi-sheet import, optional link registration, and ScUndoImportTab. Reuse existing browser storage contracts and verify source references, dialog behavior and history against pinned sources. Repeated linked-source refresh requires a separate source update operation."
  Verify Steps: |-
    1. Exercise Insert Sheet and Insert Sheet From File through mounted Calc with a local spreadsheet, including browse, default state, source order, multiple selected sheets, position, name collisions, and cancellation. Check protection and sheet limits at dispatch.
    2. Verify the native transfer owner on real documents, including cell values and formulas, portable references and names, attributes and number formats, sheet geometry, selected source link metadata, original import history, and ODS and Worker round trips.
    3. Run focused Calc tests for the changed modules, office typecheck, scoped lint, formatting and JSDoc, authored size, module boundaries, and pinned source provenance.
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

Connect Calc Insert Sheet From File and linked sheet import

Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history.

## Scope

- In scope: Connect the native Insert Sheet From File slot and dialog branch, detached file loading, cross-document sheet payload and source links, and native import history.
- Out of scope: unrelated refactors not required for "Connect Calc Insert Sheet From File and linked sheet import".

## Plan

Connect FID_INS_TABLE_EXT and ScInsertTableDlg file mode beside the existing blank-sheet controls. Share detached ODS, XLSX and CSV loading with External Data. Port ScViewFunc::ImportTables and ScDocument::TransferTab at their native boundaries using the existing table copy, format exchange, reference, geometry, and link metadata owners. Support source-order multi-sheet import, optional link registration, and ScUndoImportTab. Reuse existing browser storage contracts and verify source references, dialog behavior and history against pinned sources. Repeated linked-source refresh requires a separate source update operation.

## Verify Steps

1. Exercise Insert Sheet and Insert Sheet From File through mounted Calc with a local spreadsheet, including browse, default state, source order, multiple selected sheets, position, name collisions, and cancellation. Check protection and sheet limits at dispatch.
2. Verify the native transfer owner on real documents, including cell values and formulas, portable references and names, attributes and number formats, sheet geometry, selected source link metadata, original import history, and ODS and Worker round trips.
3. Run focused Calc tests for the changed modules, office typecheck, scoped lint, formatting and JSDoc, authored size, module boundaries, and pinned source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
