---
id: "202701011230-S44BCQ"
title: "Audit Writer table drag selection at viewport edges"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T12:31:43.385Z"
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
    body: "Start: Exercise Writer table drag cleanup on pointer loss and verify ordinary release behavior."
events:
  -
    type: "status"
    at: "2027-01-01T12:31:43.769Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise Writer table drag cleanup on pointer loss and verify ordinary release behavior."
doc_version: 3
doc_updated_at: "2027-01-01T12:31:43.769Z"
doc_updated_by: "CODER"
description: "Compare existing mouse selection across table cells with pinned Writer outside-window tracking. Verify scrolling, selection growth and release and correct observed differences."
sections:
  Summary: |-
    Audit Writer table drag selection at viewport edges

    Compare existing mouse selection across table cells with pinned Writer outside-window tracking. Verify scrolling, selection growth and release and correct observed differences.
  Scope: "Writer browser edit-window mouse capture, existing drag timers, row and cell selection and separator cancellation. Add targeted Writer browser regression tests."
  Plan: "Reproduce interrupted pointer gestures and lost primary releases on paged tables, ensure timer and tracking cleanup preserves selection and cancels pending geometry, then verify active and interrupted paths."
  Verify Steps: "Compare pinned SwEditWin mouse release and selection timer handling. Build Office with Vite, run targeted Chrome Writer drag scenarios and focused Writer unit tests, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Writer table drag selection at viewport edges

Compare existing mouse selection across table cells with pinned Writer outside-window tracking. Verify scrolling, selection growth and release and correct observed differences.

## Scope

Writer browser edit-window mouse capture, existing drag timers, row and cell selection and separator cancellation. Add targeted Writer browser regression tests.

## Plan

Reproduce interrupted pointer gestures and lost primary releases on paged tables, ensure timer and tracking cleanup preserves selection and cancels pending geometry, then verify active and interrupted paths.

## Verify Steps

Compare pinned SwEditWin mouse release and selection timer handling. Build Office with Vite, run targeted Chrome Writer drag scenarios and focused Writer unit tests, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
