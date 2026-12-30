---
id: "202612300858-AM1R6M"
title: "Audit Calc cursor travel across hidden and merged cells"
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
  updated_at: "2026-12-30T08:58:25.135Z"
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
    body: "Start: Check Calc navigation through merged and hidden cells."
events:
  -
    type: "status"
    at: "2026-12-30T08:58:25.532Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc navigation through merged and hidden cells."
doc_version: 3
doc_updated_at: "2026-12-30T08:58:25.532Z"
doc_updated_by: "CODER"
description: "Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests."
sections:
  Summary: |-
    Audit Calc cursor travel across hidden and merged cells

    Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests.
  Scope: |-
    - In scope: Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel across hidden and merged cells".
  Plan: "Compare Calc grid travel through merges and hidden axes with upstream. Reproduce and repair navigation and selection differences in existing commands."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc navigation tests and Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc cursor travel across hidden and merged cells

Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests.

## Scope

- In scope: Compare existing Calc grid keyboard navigation and selection with pinned upstream. Correct confirmed differences and cover affected travel in focused tests.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel across hidden and merged cells".

## Plan

Compare Calc grid travel through merges and hidden axes with upstream. Reproduce and repair navigation and selection differences in existing commands.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc navigation tests and Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
