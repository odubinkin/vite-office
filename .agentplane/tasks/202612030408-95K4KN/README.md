---
id: "202612030408-95K4KN"
title: "Connect Calc array formula selection and matrix edit boundaries"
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
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T04:08:23.452Z"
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
    body: "Start: connect original Calc matrix selection and complete-array edit guards."
events:
  -
    type: "status"
    at: "2026-12-03T04:08:24.665Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Calc matrix selection and complete-array edit guards."
doc_version: 3
doc_updated_at: "2026-12-03T04:08:24.665Z"
doc_updated_by: "CODER"
description: "Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas."
sections:
  Summary: |-
    Connect Calc array formula selection and matrix edit boundaries

    Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.
  Scope: |-
    - In scope: Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.
    - Out of scope: unrelated refactors not required for "Connect Calc array formula selection and matrix edit boundaries".
  Plan: "Port original matrix range and edge recovery, complete block and marked range edit guards, and the native Calc matrix-fragment error. Connect Select Array Formula through the original slot, generated Edit menu and shortcut, preserving the cursor and worksheet state. Verify normal and malformed imported matrices and existing core and browser editing routes."
  Verify Steps: |-
    1. Run focused Calc matrix, reference and format-protection tests and related paste/edit/selection tests.
    2. Exercise menu and shortcut against an imported matrix in local Chromium.
    3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size, and scoped registry evidence.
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

Connect Calc array formula selection and matrix edit boundaries

Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.

## Scope

- In scope: Connect the source Select Array Formula menu and accelerator to Calc matrix origins and ranges. Port native matrix edge recovery, rectangle and marked range editability and matrix-specific error handling so complete blocks can be edited through existing operations. Verify imported matrices, selection semantics, clipboard/edit admission and unaffected ordinary formulas.
- Out of scope: unrelated refactors not required for "Connect Calc array formula selection and matrix edit boundaries".

## Plan

Port original matrix range and edge recovery, complete block and marked range edit guards, and the native Calc matrix-fragment error. Connect Select Array Formula through the original slot, generated Edit menu and shortcut, preserving the cursor and worksheet state. Verify normal and malformed imported matrices and existing core and browser editing routes.

## Verify Steps

1. Run focused Calc matrix, reference and format-protection tests and related paste/edit/selection tests.
2. Exercise menu and shortcut against an imported matrix in local Chromium.
3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size, and scoped registry evidence.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
