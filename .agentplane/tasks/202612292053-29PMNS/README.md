---
id: "202612292053-29PMNS"
title: "Align Writer caret reveal at manual and formatted line boundaries"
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
  updated_at: "2026-12-29T20:53:28.760Z"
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
    body: "Start: Exercise keyboard reveal on manual breaks and wrapped character runs after manual scrolling. Share measured line geometry for caret reveal and travel where discrepancies are confirmed and add targeted regression coverage."
events:
  -
    type: "status"
    at: "2026-12-29T20:53:29.121Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise keyboard reveal on manual breaks and wrapped character runs after manual scrolling. Share measured line geometry for caret reveal and travel where discrepancies are confirmed and add targeted regression coverage."
doc_version: 3
doc_updated_at: "2026-12-29T20:53:29.121Z"
doc_updated_by: "CODER"
description: "Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions."
sections:
  Summary: |-
    Align Writer caret reveal at manual and formatted line boundaries

    Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions.
  Scope: |-
    - In scope: Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions.
    - Out of scope: unrelated refactors not required for "Align Writer caret reveal at manual and formatted line boundaries".
  Plan: "Exercise keyboard reveal on manual breaks and wrapped character runs after manual scrolling. Share measured line geometry for caret reveal and travel where discrepancies are confirmed and add targeted regression coverage."
  Verify Steps: "Compare pinned SwCursorShell UpdateCursor and CharCursorToLine. Run targeted Writer viewport, selection and cursor geometry unit tests and Chrome line reveal scenarios, build, scoped TS diagnostics, ESLint, Prettier and git diff --check."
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

Align Writer caret reveal at manual and formatted line boundaries

Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions.

## Scope

- In scope: Check Writer caret and scroll placement in long paragraphs and table cells at breaks and wrapped formatting boundaries. Correct confirmed discrepancies with focused regressions.
- Out of scope: unrelated refactors not required for "Align Writer caret reveal at manual and formatted line boundaries".

## Plan

Exercise keyboard reveal on manual breaks and wrapped character runs after manual scrolling. Share measured line geometry for caret reveal and travel where discrepancies are confirmed and add targeted regression coverage.

## Verify Steps

Compare pinned SwCursorShell UpdateCursor and CharCursorToLine. Run targeted Writer viewport, selection and cursor geometry unit tests and Chrome line reveal scenarios, build, scoped TS diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
