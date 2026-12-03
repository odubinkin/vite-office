---
id: "202612030709-5PH7G4"
title: "Connect Calc Paste as Link for the owned worksheet clipboard"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T07:09:28.563Z"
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
    body: "Start: Connect the native owned clipboard link formula path and its selected dialog and worksheet history."
events:
  -
    type: "status"
    at: "2026-12-03T07:09:29.204Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect the native owned clipboard link formula path and its selected dialog and worksheet history."
doc_version: 3
doc_updated_at: "2026-12-03T07:09:29.204Z"
doc_updated_by: "CODER"
description: "Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior."
sections:
  Summary: |-
    Connect Calc Paste as Link for the owned worksheet clipboard

    Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior.
  Scope: |-
    - In scope: Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior.
    - Out of scope: unrelated refactors not required for "Connect Calc Paste as Link for the owned worksheet clipboard".
  Plan: "Port the native owned-cell clipboard link slot and dialog selection, build absolute worksheet formula references in the original clipboard content and transpose paths, carry flags and native range restrictions through history, and retain selected upstream empty and filter behavior. Covers Calc clipboard workflow and dialog, clipboard document/table/column and view partitions, targeted UX/core tests, registry and suspected issue records. External documents and formats keep their existing independent paste routes."
  Verify Steps: |-
    1. Run focused link, reference, transpose, filtered and disjoint clipboard scenarios on one worker.
    2. Exercise real system clipboard with Paste Special As Link in Chromium, including subsequent source edit and grouped history.
    3. Typecheck and run scoped ESLint/Prettier/JSDoc, boundaries, size, registry/provenance and git diff checks.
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

Connect Calc Paste as Link for the owned worksheet clipboard

Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior.

## Scope

- In scope: Connect the native link option and slot, absolute sheet references, transposed and disjoint clipboard paths, history and source-specific filter and empty-cell behavior.
- Out of scope: unrelated refactors not required for "Connect Calc Paste as Link for the owned worksheet clipboard".

## Plan

Port the native owned-cell clipboard link slot and dialog selection, build absolute worksheet formula references in the original clipboard content and transpose paths, carry flags and native range restrictions through history, and retain selected upstream empty and filter behavior. Covers Calc clipboard workflow and dialog, clipboard document/table/column and view partitions, targeted UX/core tests, registry and suspected issue records. External documents and formats keep their existing independent paste routes.

## Verify Steps

1. Run focused link, reference, transpose, filtered and disjoint clipboard scenarios on one worker.
2. Exercise real system clipboard with Paste Special As Link in Chromium, including subsequent source edit and grouped history.
3. Typecheck and run scoped ESLint/Prettier/JSDoc, boundaries, size, registry/provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
