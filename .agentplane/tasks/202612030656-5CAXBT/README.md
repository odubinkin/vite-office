---
id: "202612030656-5CAXBT"
title: "Connect Calc Paste Special arithmetic"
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
  updated_at: "2026-12-03T06:56:37.861Z"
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
    body: "Start: Port pinned arithmetic clipboard and wire the existing Paste Special operation controls."
events:
  -
    type: "status"
    at: "2026-12-03T06:56:38.385Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Port pinned arithmetic clipboard and wire the existing Paste Special operation controls."
doc_version: 3
doc_updated_at: "2026-12-03T06:56:38.385Z"
doc_updated_by: "CODER"
description: "Port the native document, table and column arithmetic paste, and connect four Operations controls, clipboard routes and grouped history."
sections:
  Summary: |-
    Connect Calc Paste Special arithmetic

    Port the native document, table and column arithmetic paste, and connect four Operations controls, clipboard routes and grouped history.
  Scope: |-
    - In scope: Port the native document, table and column arithmetic paste, and connect four Operations controls, clipboard routes and grouped history.
    - Out of scope: unrelated refactors not required for "Connect Calc Paste Special arithmetic".
  Plan: "Implement native arithmetic cell mixing with all four operations, sparse cell owners, formula-token operands, error and text branches, and grouped history. Connect existing Paste Special controls and shared normal, transposed and disjoint clipboard paths. Preserve source-specific empty and overwrite policies. Scope includes Calc dialog/workflow, clipboard view and core mix owners, tests and registry/known issues."
  Verify Steps: |-
    1. Run focused arithmetic, clipboard, disjoint and paste-block scenarios on one worker.
    2. Exercise arithmetic Paste Special through Chromium and check grouped Undo/Redo.
    3. Run typecheck, scoped source and registry validation, module boundaries, file size and git diff checks.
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

Connect Calc Paste Special arithmetic

Port the native document, table and column arithmetic paste, and connect four Operations controls, clipboard routes and grouped history.

## Scope

- In scope: Port the native document, table and column arithmetic paste, and connect four Operations controls, clipboard routes and grouped history.
- Out of scope: unrelated refactors not required for "Connect Calc Paste Special arithmetic".

## Plan

Implement native arithmetic cell mixing with all four operations, sparse cell owners, formula-token operands, error and text branches, and grouped history. Connect existing Paste Special controls and shared normal, transposed and disjoint clipboard paths. Preserve source-specific empty and overwrite policies. Scope includes Calc dialog/workflow, clipboard view and core mix owners, tests and registry/known issues.

## Verify Steps

1. Run focused arithmetic, clipboard, disjoint and paste-block scenarios on one worker.
2. Exercise arithmetic Paste Special through Chromium and check grouped Undo/Redo.
3. Run typecheck, scoped source and registry validation, module boundaries, file size and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
