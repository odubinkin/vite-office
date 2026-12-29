---
id: "202612292038-DG4TP3"
title: "Audit Writer vertical arrow travel through uneven table content"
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
  updated_at: "2026-12-29T20:39:36.563Z"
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
    body: "Start: Exercise vertical movement across short and empty lines in table cells including forced breaks, reverse travel and transitions between cells. Correct confirmed projection gaps and add focused regressions for connected keys."
events:
  -
    type: "status"
    at: "2026-12-29T20:39:36.934Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Exercise vertical movement across short and empty lines in table cells including forced breaks, reverse travel and transitions between cells. Correct confirmed projection gaps and add focused regressions for connected keys."
doc_version: 3
doc_updated_at: "2026-12-29T20:39:36.934Z"
doc_updated_by: "CODER"
description: "Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage."
sections:
  Summary: |-
    Audit Writer vertical arrow travel through uneven table content

    Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage.
  Scope: |-
    - In scope: Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage.
    - Out of scope: unrelated refactors not required for "Audit Writer vertical arrow travel through uneven table content".
  Plan: "Exercise vertical movement across short and empty lines in table cells including forced breaks, reverse travel and transitions between cells. Correct confirmed projection gaps and add focused regressions for connected keys."
  Verify Steps: "Compare pinned SwCursor UpDown and layout travel. Run targeted Writer cursor tests and Chrome table navigation tests for multiline content and boundaries, build, scoped TS diagnostics, ESLint, Prettier and git diff --check."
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

Audit Writer vertical arrow travel through uneven table content

Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage.

## Scope

- In scope: Compare connected Writer cursor travel through table cells and their boundaries with the pinned reference. Correct confirmed navigation or selection mismatches with focused coverage.
- Out of scope: unrelated refactors not required for "Audit Writer vertical arrow travel through uneven table content".

## Plan

Exercise vertical movement across short and empty lines in table cells including forced breaks, reverse travel and transitions between cells. Correct confirmed projection gaps and add focused regressions for connected keys.

## Verify Steps

Compare pinned SwCursor UpDown and layout travel. Run targeted Writer cursor tests and Chrome table navigation tests for multiline content and boundaries, build, scoped TS diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
