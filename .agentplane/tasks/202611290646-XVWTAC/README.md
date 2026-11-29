---
id: "202611290646-XVWTAC"
title: "Convert selected Writer tables into native floating frames"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on:
  - "202611290635-YCQFW4"
tags:
  - "code"
  - "writer"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:46:34.503Z"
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
    at: "2026-11-29T06:46:51.033Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T06:46:51.033Z"
doc_updated_by: "CODER"
description: "Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression."
sections:
  Summary: |-
    Convert selected Writer tables into native floating frames

    Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression.
  Scope: |-
    - In scope: Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression.
    - Out of scope: unrelated refactors not required for "Convert selected Writer tables into native floating frames".
  Plan: "Recognize the native whole-table selection in InsertFrame, seed the original size and clear outer borders, and use the existing complete-node move to preserve table/cell ownership across one insertion history entry. Share the source-backed split format control with eligible selected frame Properties. Port LibreOffice floating-table dialog expectations and cover the actual menu and ODT roundtrip. Verify touched modules only."
  Verify Steps: |-
    1. Convert a whole selected Writer table through Insert > Frame. Verify table width, empty outer frame borders, paragraph anchor, and split setting state.
    2. Verify source table and cell identity over Undo/Redo, check split flag on an eligible existing frame and after ODT roundtrip.
    3. Run focused Writer tests and Chromium, production build, and applicable static checks.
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

Convert selected Writer tables into native floating frames

Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression.

## Scope

- In scope: Connect the whole-table InsertFrame branch to the shared Frame dialog. Preserve original table and cell ownership through the native node move and one undo action. Expose source-backed frame split item admission, width, and border defaults and port the upstream floating-table dialog regression.
- Out of scope: unrelated refactors not required for "Convert selected Writer tables into native floating frames".

## Plan

Recognize the native whole-table selection in InsertFrame, seed the original size and clear outer borders, and use the existing complete-node move to preserve table/cell ownership across one insertion history entry. Share the source-backed split format control with eligible selected frame Properties. Port LibreOffice floating-table dialog expectations and cover the actual menu and ODT roundtrip. Verify touched modules only.

## Verify Steps

1. Convert a whole selected Writer table through Insert > Frame. Verify table width, empty outer frame borders, paragraph anchor, and split setting state.
2. Verify source table and cell identity over Undo/Redo, check split flag on an eligible existing frame and after ODT roundtrip.
3. Run focused Writer tests and Chromium, production build, and applicable static checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
