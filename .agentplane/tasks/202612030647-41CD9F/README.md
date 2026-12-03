---
id: "202612030647-41CD9F"
title: "Connect merged Calc clipboard rectangles and transpose history"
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
  updated_at: "2026-12-03T06:47:37.078Z"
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
    body: "Start: Connect represented native merged clipboard rectangles, transposition and worksheet history."
events:
  -
    type: "status"
    at: "2026-12-03T06:47:37.445Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect represented native merged clipboard rectangles, transposition and worksheet history."
doc_version: 3
doc_updated_at: "2026-12-03T06:47:37.445Z"
doc_updated_by: "CODER"
description: "Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special."
sections:
  Summary: |-
    Connect merged Calc clipboard rectangles and transpose history

    Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special.
  Scope: |-
    - In scope: Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special.
    - Out of scope: unrelated refactors not required for "Connect merged Calc clipboard rectangles and transpose history".
  Plan: "Connect native rectangular clipboard merge geometry, paste-time destination unmerge through the existing DocFunc and grouped Undo, and merge dimensions in attribute transposition including filtered source rows. Keep the original selected-sheet admission, active-sheet traversal and attribute masks. Scope includes clipboard transfer, document and table, cell attributes, iterator and view paste modules, their focused browser and native tests, and corresponding Calc registry and suspected-issue records."
  Verify Steps: |-
    1. Run targeted merge, clipboard, transpose, filtered worksheet, and view paste tests on one worker.
    2. Exercise merged Copy, Paste Transposed and grouped history through Chromium.
    3. Run typecheck, scoped ESLint/Prettier/JSDoc, boundaries, file size, scoped registry/provenance and git diff.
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

Connect merged Calc clipboard rectangles and transpose history

Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special.

## Scope

- In scope: Port rectangular clipboard overlap handling, merge attribute transposition, and native grouped Undo through Calc Copy and Paste Special.
- Out of scope: unrelated refactors not required for "Connect merged Calc clipboard rectangles and transpose history".

## Plan

Connect native rectangular clipboard merge geometry, paste-time destination unmerge through the existing DocFunc and grouped Undo, and merge dimensions in attribute transposition including filtered source rows. Keep the original selected-sheet admission, active-sheet traversal and attribute masks. Scope includes clipboard transfer, document and table, cell attributes, iterator and view paste modules, their focused browser and native tests, and corresponding Calc registry and suspected-issue records.

## Verify Steps

1. Run targeted merge, clipboard, transpose, filtered worksheet, and view paste tests on one worker.
2. Exercise merged Copy, Paste Transposed and grouped history through Chromium.
3. Run typecheck, scoped ESLint/Prettier/JSDoc, boundaries, file size, scoped registry/provenance and git diff.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
