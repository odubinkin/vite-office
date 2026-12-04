---
id: "202612040042-P77K51"
title: "Port Calc structural formula and group updates"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202612040032-TSPRKW"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T00:43:09.935Z"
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
    at: "2026-12-04T00:43:19.857Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-04T00:43:19.857Z"
doc_updated_by: "CODER"
description: "Bind native structural reference shift to ScFormulaCell and ScColumn, including group boundary checks, undo token snapshots, deferred dirtiness and listener preparation. Preserve native group behavior and distinguish document-level range orchestration as its own owner."
sections:
  Summary: |-
    Port Calc structural formula and group updates

    Bind native structural reference shift to ScFormulaCell and ScColumn, including group boundary checks, undo token snapshots, deferred dirtiness and listener preparation. Preserve native group behavior and distinguish document-level range orchestration as its own owner.
  Scope: "Cover ScFormulaCell shift and deferred recalculation, ScTokenArray group reference-bound checks, SharedFormulaUtil ordered splitting, ScColumn shared group traversal and snapshots, and their native reference-phase tests and provenance. Keep the document-level shift, storage relocation, and end-to-end UI orchestration at their existing owners. Record suspicious upstream listener behavior and preserve the source ordering."
  Plan: "Port the original token-bound algorithms, single-cell reference state and deferred recalculation, then wire group traversal and split/rebuild metadata before storage shifts. Verify Calc pinned fixtures within this operation phase and audit the group snapshot/listening contract."
  Verify Steps: |-
    1. Run focused structural reference, shared formula, listener context and vertical storage tests, including native scenarios for deletion, insertion with expanded references, grouped formulas and undo snapshots.
    2. Run application typecheck, scoped lint, formatting, JSDoc, source provenance, module boundaries, size and diff checks.
    3. Compare production paths and recorded findings with pinned LibreOffice formulacell.cxx, column.cxx, token.cxx and sharedformula.cxx.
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

Port Calc structural formula and group updates

Bind native structural reference shift to ScFormulaCell and ScColumn, including group boundary checks, undo token snapshots, deferred dirtiness and listener preparation. Preserve native group behavior and distinguish document-level range orchestration as its own owner.

## Scope

Cover ScFormulaCell shift and deferred recalculation, ScTokenArray group reference-bound checks, SharedFormulaUtil ordered splitting, ScColumn shared group traversal and snapshots, and their native reference-phase tests and provenance. Keep the document-level shift, storage relocation, and end-to-end UI orchestration at their existing owners. Record suspicious upstream listener behavior and preserve the source ordering.

## Plan

Port the original token-bound algorithms, single-cell reference state and deferred recalculation, then wire group traversal and split/rebuild metadata before storage shifts. Verify Calc pinned fixtures within this operation phase and audit the group snapshot/listening contract.

## Verify Steps

1. Run focused structural reference, shared formula, listener context and vertical storage tests, including native scenarios for deletion, insertion with expanded references, grouped formulas and undo snapshots.
2. Run application typecheck, scoped lint, formatting, JSDoc, source provenance, module boundaries, size and diff checks.
3. Compare production paths and recorded findings with pinned LibreOffice formulacell.cxx, column.cxx, token.cxx and sharedformula.cxx.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
