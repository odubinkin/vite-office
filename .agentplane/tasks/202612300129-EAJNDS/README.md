---
id: "202612300129-EAJNDS"
title: "Audit Calc area navigation through hidden data"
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
  updated_at: "2026-12-30T01:30:11.684Z"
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
    body: "Start: Audit existing area movement and selection through hidden data and verify both axes."
events:
  -
    type: "status"
    at: "2026-12-30T01:30:12.044Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing area movement and selection through hidden data and verify both axes."
doc_version: 3
doc_updated_at: "2026-12-30T01:30:12.044Z"
doc_updated_by: "CODER"
description: "Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns."
sections:
  Summary: |-
    Audit Calc area navigation through hidden data

    Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns.
  Scope: |-
    - In scope: Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns.
    - Out of scope: unrelated refactors not required for "Audit Calc area navigation through hidden data".
  Plan: "Compare FindAreaPos and tab view movement on hidden data and gaps. Reproduce and correct confirmed differences, then verify Ctrl and Ctrl+Shift travel."
  Verify Steps: "Inspect pinned Calc sources. Run targeted Calc area and cursor unit tests, Chrome sheet navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc area navigation through hidden data

Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns.

## Scope

- In scope: Compare connected area travel and selection to pinned Calc and fix discrepancies involving hidden rows or columns.
- Out of scope: unrelated refactors not required for "Audit Calc area navigation through hidden data".

## Plan

Compare FindAreaPos and tab view movement on hidden data and gaps. Reproduce and correct confirmed differences, then verify Ctrl and Ctrl+Shift travel.

## Verify Steps

Inspect pinned Calc sources. Run targeted Calc area and cursor unit tests, Chrome sheet navigation scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
