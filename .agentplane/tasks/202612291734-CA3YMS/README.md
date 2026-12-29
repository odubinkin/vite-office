---
id: "202612291734-CA3YMS"
title: "Align Calc filter header reference selection with full worksheet ranges"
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
  updated_at: "2026-12-29T17:35:00.353Z"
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
    body: "Start: Reproduce and correct Calc filter reference selection on worksheet headers."
events:
  -
    type: "status"
    at: "2026-12-29T17:35:00.715Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc filter reference selection on worksheet headers."
doc_version: 3
doc_updated_at: "2026-12-29T17:35:00.715Z"
doc_updated_by: "CODER"
description: "Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests."
sections:
  Summary: |-
    Align Calc filter header reference selection with full worksheet ranges

    Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests.
  Scope: |-
    - In scope: Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc filter header reference selection with full worksheet ranges".
  Plan: "Compare Calc filter header selections with pinned reference input, reproduce and fix range mismatches, verify existing pickers and close."
  Verify Steps: |-
    1. Compare worksheet header reference selection with pinned Calc source.
    2. Run targeted Calc unit and browser tests including header drags in filter dialogs.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Align Calc filter header reference selection with full worksheet ranges

Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests.

## Scope

- In scope: Check existing worksheet row, column and corner gestures in Calc filter pickers against upstream. Fix incorrect range interpretation and verify criteria, destination and focus with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc filter header reference selection with full worksheet ranges".

## Plan

Compare Calc filter header selections with pinned reference input, reproduce and fix range mismatches, verify existing pickers and close.

## Verify Steps

1. Compare worksheet header reference selection with pinned Calc source.
2. Run targeted Calc unit and browser tests including header drags in filter dialogs.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
