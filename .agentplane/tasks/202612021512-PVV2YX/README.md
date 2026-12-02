---
id: "202612021512-PVV2YX"
title: "Resolve Writer anchored objects across hidden tracked deletions"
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
  - "Run build and Writer resources, source provenance and boundaries, JSDoc, file size, scoped lint/format, doctor, routing, and diff/status checks. No full test suite."
  - "Run targeted Writer redline, frame anchor, split fly, page story and search tests, including the pinned toggle scenarios."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T15:12:13.816Z"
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
    body: "Start: Resolve Writer anchored objects across hidden tracked deletions. Guided shortcut created the task, approved the plan, and entered execution."
events:
  -
    type: "status"
    at: "2026-12-02T15:12:13.819Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Resolve Writer anchored objects across hidden tracked deletions. Guided shortcut created the task, approved the plan, and entered execution."
doc_version: 3
doc_updated_at: "2026-12-02T15:12:13.819Z"
doc_updated_by: "CODER"
description: "Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects."
sections:
  Summary: |-
    Resolve Writer anchored objects across hidden tracked deletions

    Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.
  Scope: |-
    - In scope: Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.
    - Out of scope: unrelated refactors not required for "Resolve Writer anchored objects across hidden tracked deletions".
  Plan: "Port native anchor extent admission and map visible anchor coordinates to the correct master or follow. Reuse the resulting layout anchor for text and graphic paint, page stories, split tables and search. Port pinned redline-frame visibility toggle cases and test hidden anchors and original document ownership."
  Verify Steps: |-
    PLANNER fallback scaffold. Replace with task-specific acceptance checks when PLANNER context is available.

    1. Run `Run targeted Writer redline, frame anchor, split fly, page story and search tests, including the pinned toggle scenarios.`. Expected: it succeeds and confirms the requested outcome for this task.
    2. Run `Run build and Writer resources, source provenance and boundaries, JSDoc, file size, scoped lint/format, doctor, routing, and diff/status checks. No full test suite.`. Expected: it succeeds and confirms the requested outcome for this task.
    3. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
    4. Compare the final result against the task summary and touched scope. Expected: remaining follow-up is either resolved or explicit in ## Findings.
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

Resolve Writer anchored objects across hidden tracked deletions

Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.

## Scope

- In scope: Display text and graphic flies on their native merged text frames when their model anchors remain visible. Keep document anchors and exports intact. Align split fly layout and searchable frame admission. Preserve pinned LibreOffice anchor boundary decisions and report suspected defects.
- Out of scope: unrelated refactors not required for "Resolve Writer anchored objects across hidden tracked deletions".

## Plan

Port native anchor extent admission and map visible anchor coordinates to the correct master or follow. Reuse the resulting layout anchor for text and graphic paint, page stories, split tables and search. Port pinned redline-frame visibility toggle cases and test hidden anchors and original document ownership.

## Verify Steps

PLANNER fallback scaffold. Replace with task-specific acceptance checks when PLANNER context is available.

1. Run `Run targeted Writer redline, frame anchor, split fly, page story and search tests, including the pinned toggle scenarios.`. Expected: it succeeds and confirms the requested outcome for this task.
2. Run `Run build and Writer resources, source provenance and boundaries, JSDoc, file size, scoped lint/format, doctor, routing, and diff/status checks. No full test suite.`. Expected: it succeeds and confirms the requested outcome for this task.
3. Review the changed artifact or behavior for the `code` task. Expected: the requested outcome is visible and matches the approved scope.
4. Compare the final result against the task summary and touched scope. Expected: remaining follow-up is either resolved or explicit in ## Findings.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
