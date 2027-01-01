---
id: "202701011036-YPCM1F"
title: "Respect Calc formula syntax when pointing to cells and whole axes"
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
  updated_at: "2027-01-01T10:36:31.441Z"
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
    body: "Start: Reproduce formula pointing under Excel conventions, match native SetReference using the editing origin, verify local range and whole-axis movement and commit."
events:
  -
    type: "status"
    at: "2027-01-01T10:36:31.801Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce formula pointing under Excel conventions, match native SetReference using the editing origin, verify local range and whole-axis movement and commit."
doc_version: 3
doc_updated_at: "2027-01-01T10:36:31.801Z"
doc_updated_by: "CODER"
description: "Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax."
sections:
  Summary: |-
    Respect Calc formula syntax when pointing to cells and whole axes

    Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax.
  Scope: |-
    - In scope: Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax.
    - Out of scope: unrelated refactors not required for "Respect Calc formula syntax when pointing to cells and whole axes".
  Plan: "Reproduce formula pointing under Excel conventions, match native SetReference using the editing origin, verify local range and whole-axis movement and commit."
  Verify Steps: "Run targeted Calc formula pointing tests and Chrome scenarios, Vite build, scoped TypeScript, lint, formatting and diff checks."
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

Respect Calc formula syntax when pointing to cells and whole axes

Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax.

## Scope

- In scope: Match ScInputHandler::SetReference for local references inserted through the existing formula editor and configured Calc syntax.
- Out of scope: unrelated refactors not required for "Respect Calc formula syntax when pointing to cells and whole axes".

## Plan

Reproduce formula pointing under Excel conventions, match native SetReference using the editing origin, verify local range and whole-axis movement and commit.

## Verify Steps

Run targeted Calc formula pointing tests and Chrome scenarios, Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
