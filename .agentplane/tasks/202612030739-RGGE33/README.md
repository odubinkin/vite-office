---
id: "202612030739-RGGE33"
title: "Connect Calc tracked change comments"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T07:39:58.329Z"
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
    body: "Start: Connect original tracked change comments to the existing loaded Calc action model."
events:
  -
    type: "status"
    at: "2026-12-03T07:39:58.705Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect original tracked change comments to the existing loaded Calc action model."
doc_version: 3
doc_updated_at: "2026-12-03T07:39:58.705Z"
doc_updated_by: "CODER"
description: "Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence."
sections:
  Summary: |-
    Connect Calc tracked change comments

    Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence.
  Scope: |-
    - In scope: Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence.
    - Out of scope: unrelated refactors not required for "Connect Calc tracked change comments".
  Plan: "Port native cursor lookup, change action visibility, comment mutation and dialog navigation for loaded tracked changes. Reuse existing Calc display criteria, change track and ODS codec. Add the native typed slot, browser comment dialog, focused UI and ODS coverage, and registry evidence. Keep native commit-on-navigation and no dedicated undo."
  Verify Steps: |-
    1. Run focused Calc tracked change comment, highlighting, ODS and codec tests on one worker.
    2. Verify command, navigation and cancellation in the mounted Calc UI with an upstream fixture.
    3. Run office typechecking, scoped lint, formatting, JSDoc, boundaries, file-size, provenance and git diff checks.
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

Connect Calc tracked change comments

Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence.

## Scope

- In scope: Expose existing change actions and their comments through the original Edit Track Changes slot and native comment dialog, including navigation and ODS persistence.
- Out of scope: unrelated refactors not required for "Connect Calc tracked change comments".

## Plan

Port native cursor lookup, change action visibility, comment mutation and dialog navigation for loaded tracked changes. Reuse existing Calc display criteria, change track and ODS codec. Add the native typed slot, browser comment dialog, focused UI and ODS coverage, and registry evidence. Keep native commit-on-navigation and no dedicated undo.

## Verify Steps

1. Run focused Calc tracked change comment, highlighting, ODS and codec tests on one worker.
2. Verify command, navigation and cancellation in the mounted Calc UI with an upstream fixture.
3. Run office typechecking, scoped lint, formatting, JSDoc, boundaries, file-size, provenance and git diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
