---
id: "202612291716-Y7G1BE"
title: "Check Calc deletion dialog layout at reduced viewport sizes"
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
  updated_at: "2026-12-29T17:16:21.104Z"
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
    body: "Start: Reproduce and correct layout defects in Calc deletion dialogs and shared surfaces."
events:
  -
    type: "status"
    at: "2026-12-29T17:16:21.467Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct layout defects in Calc deletion dialogs and shared surfaces."
doc_version: 3
doc_updated_at: "2026-12-29T17:16:21.467Z"
doc_updated_by: "CODER"
description: "Inspect existing Calc deletion dialogs and shared surfaces for legibility, overflow and control access at narrow sizes and higher zoom, correct verified defects and cover with focused tests."
sections:
  Summary: |-
    Check Calc deletion dialog layout at reduced viewport sizes

    Inspect existing Calc deletion dialogs and shared surfaces for legibility, overflow and control access at narrow sizes and higher zoom, correct verified defects and cover with focused tests.
  Scope: |-
    - In scope: Inspect existing Calc deletion dialogs and shared surfaces for legibility, overflow and control access at narrow sizes and higher zoom, correct verified defects and cover with focused tests.
    - Out of scope: unrelated refactors not required for "Check Calc deletion dialog layout at reduced viewport sizes".
  Plan: "Audit Calc deletion dialogs and shared layout under constrained widths, heights and increased font sizes. Correct demonstrated layout defects and verify targeted cases."
  Verify Steps: |-
    1. Compare Calc deletion dialogs with shared dialog styling and upstream controls.
    2. Run targeted browser layout checks including narrow Calc dialogs and enlarged text.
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

Check Calc deletion dialog layout at reduced viewport sizes

Inspect existing Calc deletion dialogs and shared surfaces for legibility, overflow and control access at narrow sizes and higher zoom, correct verified defects and cover with focused tests.

## Scope

- In scope: Inspect existing Calc deletion dialogs and shared surfaces for legibility, overflow and control access at narrow sizes and higher zoom, correct verified defects and cover with focused tests.
- Out of scope: unrelated refactors not required for "Check Calc deletion dialog layout at reduced viewport sizes".

## Plan

Audit Calc deletion dialogs and shared layout under constrained widths, heights and increased font sizes. Correct demonstrated layout defects and verify targeted cases.

## Verify Steps

1. Compare Calc deletion dialogs with shared dialog styling and upstream controls.
2. Run targeted browser layout checks including narrow Calc dialogs and enlarged text.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
