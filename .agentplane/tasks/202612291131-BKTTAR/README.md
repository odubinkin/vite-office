---
id: "202612291131-BKTTAR"
title: "Preserve Writer selection visibility over authored table backgrounds"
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
  updated_at: "2026-12-29T11:31:17.427Z"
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
    body: "Start: Reproduce and correct Writer selection visibility over formatted cells."
events:
  -
    type: "status"
    at: "2026-12-29T11:31:17.886Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Writer selection visibility over formatted cells."
doc_version: 3
doc_updated_at: "2026-12-29T11:31:17.886Z"
doc_updated_by: "CODER"
description: "Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting."
sections:
  Summary: |-
    Preserve Writer selection visibility over authored table backgrounds

    Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting.
  Scope: |-
    - In scope: Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting.
    - Out of scope: unrelated refactors not required for "Preserve Writer selection visibility over authored table backgrounds".
  Plan: "Compare Writer table selection painting to pinned Writer, reproduce discrepancies in targeted tests, fix existing highlight rendering, run targeted checks and close."
  Verify Steps: |-
    1. Compare table selection paint with pinned Writer overlay source.
    2. Run targeted Writer selection tests and a browser regression for cell fills and Escape.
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

Preserve Writer selection visibility over authored table backgrounds

Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting.

## Scope

- In scope: Check existing Writer table selection paint over cell and row fills and borders against pinned overlay behavior. Correct visual conflicts and verify selection dismissal without mutating document formatting.
- Out of scope: unrelated refactors not required for "Preserve Writer selection visibility over authored table backgrounds".

## Plan

Compare Writer table selection painting to pinned Writer, reproduce discrepancies in targeted tests, fix existing highlight rendering, run targeted checks and close.

## Verify Steps

1. Compare table selection paint with pinned Writer overlay source.
2. Run targeted Writer selection tests and a browser regression for cell fills and Escape.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
