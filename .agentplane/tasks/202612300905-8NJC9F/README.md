---
id: "202612300905-8NJC9F"
title: "Match Calc position box input and single-cell travel to upstream"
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
  updated_at: "2026-12-30T09:05:53.433Z"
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
    body: "Start: Check Calc name box and keyboard travel."
events:
  -
    type: "status"
    at: "2026-12-30T09:05:53.827Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc name box and keyboard travel."
doc_version: 3
doc_updated_at: "2026-12-30T09:05:53.827Z"
doc_updated_by: "CODER"
description: "Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests."
sections:
  Summary: |-
    Match Calc position box input and single-cell travel to upstream

    Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests.
  Scope: |-
    - In scope: Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests.
    - Out of scope: unrelated refactors not required for "Match Calc position box input and single-cell travel to upstream".
  Plan: "Compare Calc position input, invalid addresses and single-cell jumps with upstream. Reproduce and repair navigation and selection differences in existing commands."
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

Match Calc position box input and single-cell travel to upstream

Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests.

## Scope

- In scope: Verify existing Calc position input, rejection and keyboard travel after direct jumps against the pinned native view. Repair confirmed mismatches and cover with focused tests.
- Out of scope: unrelated refactors not required for "Match Calc position box input and single-cell travel to upstream".

## Plan

Compare Calc position input, invalid addresses and single-cell jumps with upstream. Reproduce and repair navigation and selection differences in existing commands.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc navigation tests and Chrome grid scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
