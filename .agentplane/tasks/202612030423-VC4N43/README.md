---
id: "202612030423-VC4N43"
title: "Connect Calc matrix formula entry and history"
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
  updated_at: "2026-12-03T04:23:51.732Z"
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
    body: "Start: connect live matrix entry through the native input and worksheet operation."
events:
  -
    type: "status"
    at: "2026-12-03T04:23:52.176Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect live matrix entry through the native input and worksheet operation."
doc_version: 3
doc_updated_at: "2026-12-03T04:23:52.176Z"
doc_updated_by: "CODER"
description: "Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence."
sections:
  Summary: |-
    Connect Calc matrix formula entry and history

    Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence.
  Scope: |-
    - In scope: Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence.
    - Out of scope: unrelated refactors not required for "Connect Calc matrix formula entry and history".
  Plan: "Port the native matrix input mode, EnterMatrix view and document operation, live master and relative member insertion using existing formula owners, original initial spill handling, and block undo/redo/repeat. Connect the grid and formula line accelerator and test matrix conversion, grouping, protection, ODS persistence and ordinary input."
  Verify Steps: |-
    1. Run targeted matrix entry, formula, keyboard, input validation and ODS tests.
    2. Exercise grid and input-line matrix entry, inferred area and undo in local Chromium.
    3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size and scoped provenance/registry checks.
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

Connect Calc matrix formula entry and history

Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence.

## Scope

- In scope: Connect the native matrix input mode in the grid and input line to Calc formula evaluation and matrix storage. Port source explicit and inferred matrix areas, initial spill checking, grouped worksheet and edit admission, native history, and the unmodified formula conversion regression. Verify the keyboard workflow and ODS persistence.
- Out of scope: unrelated refactors not required for "Connect Calc matrix formula entry and history".

## Plan

Port the native matrix input mode, EnterMatrix view and document operation, live master and relative member insertion using existing formula owners, original initial spill handling, and block undo/redo/repeat. Connect the grid and formula line accelerator and test matrix conversion, grouping, protection, ODS persistence and ordinary input.

## Verify Steps

1. Run targeted matrix entry, formula, keyboard, input validation and ODS tests.
2. Exercise grid and input-line matrix entry, inferred area and undo in local Chromium.
3. Run typecheck, scoped lint/format/JSDoc, module boundaries, file size and scoped provenance/registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
