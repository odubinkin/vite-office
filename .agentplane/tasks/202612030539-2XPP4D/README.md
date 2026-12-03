---
id: "202612030539-2XPP4D"
title: "Connect Calc clipboard paste to disjoint destination ranges"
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
  updated_at: "2026-12-03T05:39:55.850Z"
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
    body: "Start: connect the pinned multi-range destination path to worksheet clipboard."
events:
  -
    type: "status"
    at: "2026-12-03T05:39:56.214Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the pinned multi-range destination path to worksheet clipboard."
doc_version: 3
doc_updated_at: "2026-12-03T05:39:56.214Z"
doc_updated_by: "CODER"
description: "Connect the original single-source PasteFromClipToMultiRanges branch to Calc owned paste and Paste Special. Reuse range admission, clipboard copy, overwrite confirmation, block history and spill reconciliation."
sections:
  Summary: |-
    Connect Calc clipboard paste to disjoint destination ranges

    Connect the original single-source PasteFromClipToMultiRanges branch to Calc owned paste and Paste Special. Reuse range admission, clipboard copy, overwrite confirmation, block history and spill reconciliation.
  Scope: |-
    - In scope: Connect the original single-source PasteFromClipToMultiRanges branch to Calc owned paste and Paste Special. Reuse range admission, clipboard copy, overwrite confirmation, block history and spill reconciliation.
    - Out of scope: unrelated refactors not required for "Connect Calc clipboard paste to disjoint destination ranges".
  Plan: "Use ScClipUtil range eligibility and native multi-range snapshots. Route owned Copy/Paste and Paste Special into disjoint destination marks, preserving supported skip-empty behavior, protected cells and matrix boundaries. Preserve the source function return and publish applied edits on the existing shell notification. Verify disjoint history and spill recovery."
  Verify Steps: |-
    1. Run targeted clipboard, copy/paste core, history and matrix spill tests.
    2. Exercise disjoint destination paste, Undo and Redo using worksheet commands in Chromium.
    3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size and registry/provenance checks.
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

Connect Calc clipboard paste to disjoint destination ranges

Connect the original single-source PasteFromClipToMultiRanges branch to Calc owned paste and Paste Special. Reuse range admission, clipboard copy, overwrite confirmation, block history and spill reconciliation.

## Scope

- In scope: Connect the original single-source PasteFromClipToMultiRanges branch to Calc owned paste and Paste Special. Reuse range admission, clipboard copy, overwrite confirmation, block history and spill reconciliation.
- Out of scope: unrelated refactors not required for "Connect Calc clipboard paste to disjoint destination ranges".

## Plan

Use ScClipUtil range eligibility and native multi-range snapshots. Route owned Copy/Paste and Paste Special into disjoint destination marks, preserving supported skip-empty behavior, protected cells and matrix boundaries. Preserve the source function return and publish applied edits on the existing shell notification. Verify disjoint history and spill recovery.

## Verify Steps

1. Run targeted clipboard, copy/paste core, history and matrix spill tests.
2. Exercise disjoint destination paste, Undo and Redo using worksheet commands in Chromium.
3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size and registry/provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
