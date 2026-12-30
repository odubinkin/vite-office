---
id: "202612300718-4S3KZR"
title: "Audit Calc arrow selection around hidden and merged cells"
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
  updated_at: "2026-12-30T07:23:01.298Z"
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
    body: "Start: Check Calc keyboard travel across hidden and merged boundaries."
events:
  -
    type: "status"
    at: "2026-12-30T07:23:03.644Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc keyboard travel across hidden and merged boundaries."
doc_version: 3
doc_updated_at: "2026-12-30T07:23:03.644Z"
doc_updated_by: "CODER"
description: "Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input."
sections:
  Summary: |-
    Audit Calc arrow selection around hidden and merged cells

    Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input.
  Scope: |-
    - In scope: Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input.
    - Out of scope: unrelated refactors not required for "Audit Calc arrow selection around hidden and merged cells".
  Plan: "Compare Calc arrow travel and range extension at hidden runs and merges against ScTabView. Cover confirmed gaps in existing movement, focus or viewport handling with native calculation and browser regression tests."
  Verify Steps: "Compare pinned Calc movement code. Run targeted Calc selection tests and Chrome grid travel scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc arrow selection around hidden and merged cells

Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input.

## Scope

- In scope: Compare connected Calc keyboard movement and selection with pinned ScTabView, repair confirmed differences at hidden or merged boundaries and verify real grid input.
- Out of scope: unrelated refactors not required for "Audit Calc arrow selection around hidden and merged cells".

## Plan

Compare Calc arrow travel and range extension at hidden runs and merges against ScTabView. Cover confirmed gaps in existing movement, focus or viewport handling with native calculation and browser regression tests.

## Verify Steps

Compare pinned Calc movement code. Run targeted Calc selection tests and Chrome grid travel scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
