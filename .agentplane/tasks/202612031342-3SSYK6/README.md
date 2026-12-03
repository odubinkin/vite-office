---
id: "202612031342-3SSYK6"
title: "Connect Calc linked sheet Update and Change Source"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612031312-X009XR"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused Calc Links, linked sheet, ODS and clipboard tests, including tdf157897."
  - "Run office typecheck, scoped lint and formatting, JSDoc, boundaries, size and source provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T13:42:41.510Z"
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
    at: "2026-12-03T13:42:53.588Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-03T13:42:53.588Z"
doc_updated_by: "CODER"
description: "Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes."
sections:
  Summary: |-
    Connect Calc linked sheet Update and Change Source

    Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes.
  Scope: |-
    - In scope: Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes.
    - Out of scope: unrelated refactors not required for "Connect Calc linked sheet Update and Change Source".
  Plan: "Bind CUI Edit Links Update and Change Source controls for registered table links. Reopen authorized local files through the browser picker and existing detached native readers. Route on-call reload and source replacement through ScTableLink Refresh, preserve sheet identity, CSV automatic name admission and filter parameters, and support both original normal and results-only modes and missing-sheet messages. Record one native ScUndoRefreshLink per source file with deferred redo snapshots and update registered file records. Area-link structural refresh and automatic loading are independent owners."
  Verify Steps: |-
    1. Exercise Update and Modify in the real Edit Links dialog. Verify matching local file acquisition, cancellation, file/source identity, more than one sheet per client, visual state, and link metadata.
    2. Verify original ScTableLink refresh, normal and values-only transfer, missing-sheet behavior, geometry, protection and worksheet identity, undo/redo, and saved linked-sheet state. Exercise the original tdf157897 print-range fixture.
    3. Run focused Calc link, ODS, sheet import and transfer tests, office typecheck, scoped lint/format/JSDoc, module boundaries, authored size, and pinned provenance.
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

Connect Calc linked sheet Update and Change Source

Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes.

## Scope

- In scope: Enable native linked-sheet actions in Edit Links, use browser-mediated source reopening, port original table-link refresh for both link modes, and record native refresh history and persisted changes.
- Out of scope: unrelated refactors not required for "Connect Calc linked sheet Update and Change Source".

## Plan

Bind CUI Edit Links Update and Change Source controls for registered table links. Reopen authorized local files through the browser picker and existing detached native readers. Route on-call reload and source replacement through ScTableLink Refresh, preserve sheet identity, CSV automatic name admission and filter parameters, and support both original normal and results-only modes and missing-sheet messages. Record one native ScUndoRefreshLink per source file with deferred redo snapshots and update registered file records. Area-link structural refresh and automatic loading are independent owners.

## Verify Steps

1. Exercise Update and Modify in the real Edit Links dialog. Verify matching local file acquisition, cancellation, file/source identity, more than one sheet per client, visual state, and link metadata.
2. Verify original ScTableLink refresh, normal and values-only transfer, missing-sheet behavior, geometry, protection and worksheet identity, undo/redo, and saved linked-sheet state. Exercise the original tdf157897 print-range fixture.
3. Run focused Calc link, ODS, sheet import and transfer tests, office typecheck, scoped lint/format/JSDoc, module boundaries, authored size, and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
