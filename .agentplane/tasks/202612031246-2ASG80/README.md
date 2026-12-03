---
id: "202612031246-2ASG80"
title: "Connect Calc External Data insertion to native area links"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202612031228-RMXR8Z"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run office typecheck, scoped formatting, documentation, lint, source provenance and module boundary checks."
  - "Run targeted mounted External Data and existing Links tests plus native clipboard, Worker and ODS coverage."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T12:47:34.170Z"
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
    at: "2026-12-03T12:47:56.940Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-03T12:47:56.940Z"
doc_updated_by: "CODER"
description: "Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history."
sections:
  Summary: |-
    Connect Calc External Data insertion to native area links

    Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history.
  Scope: |-
    - In scope: Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history.
    - Out of scope: unrelated refactors not required for "Connect Calc External Data insertion to native area links".
  Plan: "Connect original SID_EXTERNAL_SOURCE, ScLinkedAreaDlg and the native first-insertion path for cursor and equal-size destinations. Borrow a detached source ScDocShell and file picker for ODS, XLSX, and CSV. Preserve native ordered names, database ranges and CSV_all, resolve selection to placed rectangles separated by one blank row, and reuse source clipboard data and attributes. Port initial registration and fixed-geometry metadata/data history into the original area-link ownership, with ODS and Worker persistence. Structural range resizing, repeated source refresh and interval scheduling remain separate native operations."
  Verify Steps: |-
    1. Exercise External Data through its native worksheet slot in mounted Calc. Verify Browse, source discovery in native order, range selection, cancellation and errors, and changed sheet content.
    2. Verify initial area-link insertion and population, selected source ordering, separator rows, original data and attributes, link registration and independent undo/redo. Check ODS and Worker state with existing links.
    3. Run focused Calc source, clipboard and Links tests. Run office typecheck, scoped lint, formatting and JSDoc, module boundaries, size and provenance checks.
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

Connect Calc External Data insertion to native area links

Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history.

## Scope

- In scope: Port the External Data dialog, detached local ODS XLSX and CSV source loading, native source range discovery and resolution, first link insertion without cell shifts, clipboard data and attribute transfer, and separate native insertion and update history.
- Out of scope: unrelated refactors not required for "Connect Calc External Data insertion to native area links".

## Plan

Connect original SID_EXTERNAL_SOURCE, ScLinkedAreaDlg and the native first-insertion path for cursor and equal-size destinations. Borrow a detached source ScDocShell and file picker for ODS, XLSX, and CSV. Preserve native ordered names, database ranges and CSV_all, resolve selection to placed rectangles separated by one blank row, and reuse source clipboard data and attributes. Port initial registration and fixed-geometry metadata/data history into the original area-link ownership, with ODS and Worker persistence. Structural range resizing, repeated source refresh and interval scheduling remain separate native operations.

## Verify Steps

1. Exercise External Data through its native worksheet slot in mounted Calc. Verify Browse, source discovery in native order, range selection, cancellation and errors, and changed sheet content.
2. Verify initial area-link insertion and population, selected source ordering, separator rows, original data and attributes, link registration and independent undo/redo. Check ODS and Worker state with existing links.
3. Run focused Calc source, clipboard and Links tests. Run office typecheck, scoped lint, formatting and JSDoc, module boundaries, size and provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
