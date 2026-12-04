---
id: "202612040056-BSHF8T"
title: "Connect Calc workbook structural reference updates"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612040042-P77K51"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T00:57:11.088Z"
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
    at: "2026-12-04T00:57:25.663Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T00:57:25.663Z"
doc_updated_by: "CODER"
description: "Admit structural shifts at ScDocument and ScTable, preserving the upstream order for names, database ranges, linked-area destinations, validation, print ranges and live formula owners. Carry forward pinned reference tests and document source edge cases."
sections:
  Summary: |-
    Connect Calc workbook structural reference updates

    Admit structural shifts at ScDocument and ScTable, preserving the upstream order for names, database ranges, linked-area destinations, validation, print ranges and live formula owners. Carry forward pinned reference tests and document source edge cases.
  Scope: "Implement the structural reference phase at document and table owners. Port named token and database range adjustment, label and validation dispatch, area-link anchor updates, print/repeat ranges, and real all-sheet formula traversal. Keep physical row and column mutation, FitBlock and UI commands at their original follow-on owners. Capture related questionable upstream behavior in the Calc findings log."
  Plan: "Port the name and database update boundaries, then wire the proven range, reference and formula owners in native document order. Verify scoped names, actual cross-sheet formulas, virtual last-row deletion, database and linked destinations, and affected print/repeat descriptors."
  Verify Steps: |-
    1. Run focused reference, named formula, database, area-link and relevant conditional or validation suites. Verify document structural dispatch with native named insertion/deletion fixtures and actual sparse sheets.
    2. Run application typecheck, scoped lint, format, JSDoc, module boundaries, file-size, source provenance and diff checks.
    3. Record represented dispatch and native quirks, then close the verified task.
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

Connect Calc workbook structural reference updates

Admit structural shifts at ScDocument and ScTable, preserving the upstream order for names, database ranges, linked-area destinations, validation, print ranges and live formula owners. Carry forward pinned reference tests and document source edge cases.

## Scope

Implement the structural reference phase at document and table owners. Port named token and database range adjustment, label and validation dispatch, area-link anchor updates, print/repeat ranges, and real all-sheet formula traversal. Keep physical row and column mutation, FitBlock and UI commands at their original follow-on owners. Capture related questionable upstream behavior in the Calc findings log.

## Plan

Port the name and database update boundaries, then wire the proven range, reference and formula owners in native document order. Verify scoped names, actual cross-sheet formulas, virtual last-row deletion, database and linked destinations, and affected print/repeat descriptors.

## Verify Steps

1. Run focused reference, named formula, database, area-link and relevant conditional or validation suites. Verify document structural dispatch with native named insertion/deletion fixtures and actual sparse sheets.
2. Run application typecheck, scoped lint, format, JSDoc, module boundaries, file-size, source provenance and diff checks.
3. Record represented dispatch and native quirks, then close the verified task.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
