---
id: "202612291745-2EZE4T"
title: "Align Calc Show Changes range picker with upstream"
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
  updated_at: "2026-12-29T17:45:33.553Z"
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
    body: "Start: Reproduce and correct Show Changes range dialog behavior."
events:
  -
    type: "status"
    at: "2026-12-29T17:45:33.913Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Show Changes range dialog behavior."
doc_version: 3
doc_updated_at: "2026-12-29T17:45:33.913Z"
doc_updated_by: "CODER"
description: "Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests."
sections:
  Summary: |-
    Align Calc Show Changes range picker with upstream

    Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests.
  Scope: |-
    - In scope: Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc Show Changes range picker with upstream".
  Plan: "Compare Show Changes range picker to pinned Calc, reproduce discrepancies in targeted tests, fix existing picker presentation and completion, run targeted checks and close."
  Verify Steps: |-
    1. Compare Show Changes picker with pinned highred.cxx.
    2. Run targeted Calc Show Changes tests covering the icon and reference completion.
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

Align Calc Show Changes range picker with upstream

Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests.

## Scope

- In scope: Correct the existing Show Changes dialog reference control, appearance, focus and completion behavior using the pinned Calc implementation and targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc Show Changes range picker with upstream".

## Plan

Compare Show Changes range picker to pinned Calc, reproduce discrepancies in targeted tests, fix existing picker presentation and completion, run targeted checks and close.

## Verify Steps

1. Compare Show Changes picker with pinned highred.cxx.
2. Run targeted Calc Show Changes tests covering the icon and reference completion.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
