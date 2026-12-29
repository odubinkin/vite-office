---
id: "202612292047-943YS9"
title: "Align Writer caret travel at formatted line boundaries"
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
  updated_at: "2026-12-29T20:48:00.373Z"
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
    body: "Start: Reproduce Writer mixed formatting boundary travel on forced and soft wraps in table cells. Preserve upstream line affinity and verify actual typing locations before and after scrolling, keeping existing control scope."
events:
  -
    type: "status"
    at: "2026-12-29T20:48:00.732Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Writer mixed formatting boundary travel on forced and soft wraps in table cells. Preserve upstream line affinity and verify actual typing locations before and after scrolling, keeping existing control scope."
doc_version: 3
doc_updated_at: "2026-12-29T20:48:00.732Z"
doc_updated_by: "CODER"
description: "Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches."
sections:
  Summary: |-
    Align Writer caret travel at formatted line boundaries

    Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches.
  Scope: |-
    - In scope: Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches.
    - Out of scope: unrelated refactors not required for "Align Writer caret travel at formatted line boundaries".
  Plan: "Reproduce Writer mixed formatting boundary travel on forced and soft wraps in table cells. Preserve upstream line affinity and verify actual typing locations before and after scrolling, keeping existing control scope."
  Verify Steps: "Compare pinned CharCursorToLine and SwCursor UpDown. Run Writer geometry and margin tests plus Chrome formatted line and table arrow scenarios, build, scoped TS diagnostics, ESLint, Prettier and git diff --check."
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

Align Writer caret travel at formatted line boundaries

Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches.

## Scope

- In scope: Check connected arrow travel across mixed-format manual breaks and soft wraps in Writer cells against pinned source and correct verified geometry mismatches.
- Out of scope: unrelated refactors not required for "Align Writer caret travel at formatted line boundaries".

## Plan

Reproduce Writer mixed formatting boundary travel on forced and soft wraps in table cells. Preserve upstream line affinity and verify actual typing locations before and after scrolling, keeping existing control scope.

## Verify Steps

Compare pinned CharCursorToLine and SwCursor UpDown. Run Writer geometry and margin tests plus Chrome formatted line and table arrow scenarios, build, scoped TS diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
