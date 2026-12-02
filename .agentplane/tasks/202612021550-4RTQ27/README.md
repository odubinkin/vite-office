---
id: "202612021550-4RTQ27"
title: "Navigate and comment on Writer tracked changes"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 4
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify:
  - "Run focused Writer tracked-change command, dialog, search and ODF tests and the generated Writer resource and standard source checks. No full test suite."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:50:43.704Z"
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
    body: "Start: Navigate and comment on Writer tracked changes. Guided shortcut created the task, approved the plan, and entered execution."
events:
  -
    type: "status"
    at: "2026-12-02T15:50:43.705Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Navigate and comment on Writer tracked changes. Guided shortcut created the task, approved the plan, and entered execution."
doc_version: 3
doc_updated_at: "2026-12-02T15:50:43.705Z"
doc_updated_by: "CODER"
description: "Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog."
sections:
  Summary: |-
    Navigate and comment on Writer tracked changes

    Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog.
  Scope: |-
    - In scope: Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog.
    - Out of scope: unrelated refactors not required for "Navigate and comment on Writer tracked changes".
  Plan: "Port the native range lookup and travel behavior, bind the generated slot IDs and request arguments, and use the existing Writer dialog controller for the comment dialog. Persist comments through the existing ODF and Worker paths. Verify navigation, range selection, disabled states, comment editing, travel, cancel and save/reopen with focused tests."
  Verify Steps: |-
    PLANNER fallback scaffold. Replace with task-specific acceptance checks when PLANNER context is available.

    1. Run `Run focused Writer tracked-change command, dialog, search and ODF tests and the generated Writer resource and standard source checks. No full test suite.`. Expected: it succeeds and confirms the requested outcome for this task.
    2. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
    3. Compare the final result against the task summary and touched scope. Expected: remaining follow-up is either resolved or explicit in ## Findings.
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

Navigate and comment on Writer tracked changes

Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog.

## Scope

- In scope: Connect canonical text and structural redline ranges and author/comment metadata to the existing menu, native Next and Previous slots and tracked-change comment dialog. Preserve wrapped traversal, author/type adjacency, native direction and document state, including editing and travel in the dialog.
- Out of scope: unrelated refactors not required for "Navigate and comment on Writer tracked changes".

## Plan

Port the native range lookup and travel behavior, bind the generated slot IDs and request arguments, and use the existing Writer dialog controller for the comment dialog. Persist comments through the existing ODF and Worker paths. Verify navigation, range selection, disabled states, comment editing, travel, cancel and save/reopen with focused tests.

## Verify Steps

PLANNER fallback scaffold. Replace with task-specific acceptance checks when PLANNER context is available.

1. Run `Run focused Writer tracked-change command, dialog, search and ODF tests and the generated Writer resource and standard source checks. No full test suite.`. Expected: it succeeds and confirms the requested outcome for this task.
2. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
3. Compare the final result against the task summary and touched scope. Expected: remaining follow-up is either resolved or explicit in ## Findings.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
