---
id: "202612220229-2N7DT8"
title: "Audit shared undo and redo toolbar interactions"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-22T02:29:39.710Z"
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
    body: "Start: inspect Writer and Calc undo and redo controls, history gestures and focus."
events:
  -
    type: "status"
    at: "2026-12-22T02:29:40.072Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer and Calc undo and redo controls, history gestures and focus."
doc_version: 3
doc_updated_at: "2026-12-22T02:29:40.072Z"
doc_updated_by: "CODER"
description: "Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs."
sections:
  Summary: |-
    Audit shared undo and redo toolbar interactions

    Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs.
  Scope: |-
    - In scope: Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs.
    - Out of scope: unrelated refactors not required for "Audit shared undo and redo toolbar interactions".
  Plan: "Check Writer and Calc undo and redo controls, history gestures and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace LibreOffice undo and redo toolbox controllers. Run targeted toolbar and history tests and Chrome UI checks. Run scoped lint, typecheck and whitespace validation."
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

Audit shared undo and redo toolbar interactions

Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs.

## Scope

- In scope: Compare connected Writer and Calc undo and redo toolbar commands, history controls and focus with upstream. Preserve existing UI scope, file handling and dialogs.
- Out of scope: unrelated refactors not required for "Audit shared undo and redo toolbar interactions".

## Plan

Check Writer and Calc undo and redo controls, history gestures and focus against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace LibreOffice undo and redo toolbox controllers. Run targeted toolbar and history tests and Chrome UI checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
