---
id: "202612292244-FJMYWC"
title: "Audit Writer table cursor movement at cell boundaries"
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
  updated_at: "2026-12-29T22:46:15.117Z"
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
    body: "Start: Compare Writer modified arrow stops against source and test keyboard travel across cells."
events:
  -
    type: "status"
    at: "2026-12-29T22:46:15.479Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Writer modified arrow stops against source and test keyboard travel across cells."
doc_version: 3
doc_updated_at: "2026-12-29T22:46:15.479Z"
doc_updated_by: "CODER"
description: "Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation."
sections:
  Summary: |-
    Audit Writer table cursor movement at cell boundaries

    Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation.
  Scope: |-
    - In scope: Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation.
    - Out of scope: unrelated refactors not required for "Audit Writer table cursor movement at cell boundaries".
  Plan: "Use pinned Writer word travel rules to audit modified arrow navigation. Reproduce differences for punctuation in cells, correct movement and selection with the existing Writer break iterator and verify adjacent cell travel."
  Verify Steps: "Verify pinned SwCursorShell and SwCursor word commands. Run targeted Writer geometry and word tests, Chrome table navigation scenarios, scoped ESLint, Prettier and git diff --check."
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

Audit Writer table cursor movement at cell boundaries

Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation.

## Scope

- In scope: Compare existing Writer arrow travel and selection around table cells with pinned cursor code. Repair confirmed differences and cover actual keyboard navigation.
- Out of scope: unrelated refactors not required for "Audit Writer table cursor movement at cell boundaries".

## Plan

Use pinned Writer word travel rules to audit modified arrow navigation. Reproduce differences for punctuation in cells, correct movement and selection with the existing Writer break iterator and verify adjacent cell travel.

## Verify Steps

Verify pinned SwCursorShell and SwCursor word commands. Run targeted Writer geometry and word tests, Chrome table navigation scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
