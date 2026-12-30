---
id: "202612300211-9J4H00"
title: "Audit Writer merged cell navigation after paragraph splits and joins"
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
  updated_at: "2026-12-30T02:11:36.669Z"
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
    body: "Start: Check Writer paragraph edits and navigation through vertical merges."
events:
  -
    type: "status"
    at: "2026-12-30T02:11:37.025Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Writer paragraph edits and navigation through vertical merges."
doc_version: 3
doc_updated_at: "2026-12-30T02:11:37.025Z"
doc_updated_by: "CODER"
description: "Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors."
sections:
  Summary: |-
    Audit Writer merged cell navigation after paragraph splits and joins

    Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors.
  Scope: |-
    - In scope: Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors.
    - Out of scope: unrelated refactors not required for "Audit Writer merged cell navigation after paragraph splits and joins".
  Plan: "Trace paragraph splitting and joining inside vertical merges through undo, redo and Tab. Reproduce and fix confirmed traversal mismatches and cover normal navigation."
  Verify Steps: "Compare pinned Writer sources. Run targeted Writer table and paragraph tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Writer merged cell navigation after paragraph splits and joins

Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors.

## Scope

- In scope: Compare connected Enter and Backspace paths and history with pinned Writer sources and correct confirmed cursor or traversal errors.
- Out of scope: unrelated refactors not required for "Audit Writer merged cell navigation after paragraph splits and joins".

## Plan

Trace paragraph splitting and joining inside vertical merges through undo, redo and Tab. Reproduce and fix confirmed traversal mismatches and cover normal navigation.

## Verify Steps

Compare pinned Writer sources. Run targeted Writer table and paragraph tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
