---
id: "202612301032-CVYWH9"
title: "Keep Calc formula references stable when scrolling by keyboard"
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
  updated_at: "2026-12-30T10:32:21.898Z"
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
    body: "Start: verify typed formula keyboard ScCellShell routing and reproduce unwanted reference edits."
events:
  -
    type: "status"
    at: "2026-12-30T10:32:22.287Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: verify typed formula keyboard ScCellShell routing and reproduce unwanted reference edits."
doc_version: 3
doc_updated_at: "2026-12-30T10:32:22.287Z"
doc_updated_by: "CODER"
description: "Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension."
sections:
  Summary: |-
    Keep Calc formula references stable when scrolling by keyboard

    Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension.
  Scope: |-
    - In scope: Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension.
    - Out of scope: unrelated refactors not required for "Keep Calc formula references stable when scrolling by keyboard".
  Plan: "Reproduce premature reference movement with Scroll Lock while typing, align existing relative and page dispatch with native source, verify formula contents, selection and edit focus with targeted tests and commit."
  Verify Steps: "Run focused Calc formula and page navigation tests, Chrome Scroll Lock selection scenarios, build, scoped types, lint, formatting and diff checks. Verify reference contents, input focus and scroll positions with and without a reference."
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

Keep Calc formula references stable when scrolling by keyboard

Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension.

## Scope

- In scope: Align existing typed formula cursor commands with native ScCellShell Scroll Lock dispatch, preserving formula text and focus while scrolling and retaining Shift reference extension.
- Out of scope: unrelated refactors not required for "Keep Calc formula references stable when scrolling by keyboard".

## Plan

Reproduce premature reference movement with Scroll Lock while typing, align existing relative and page dispatch with native source, verify formula contents, selection and edit focus with targeted tests and commit.

## Verify Steps

Run focused Calc formula and page navigation tests, Chrome Scroll Lock selection scenarios, build, scoped types, lint, formatting and diff checks. Verify reference contents, input focus and scroll positions with and without a reference.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
