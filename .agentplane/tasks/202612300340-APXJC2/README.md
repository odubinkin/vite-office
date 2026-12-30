---
id: "202612300340-APXJC2"
title: "Align Calc validation controls at merged cells and grid boundaries"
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
  updated_at: "2026-12-30T03:41:02.539Z"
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
    body: "Start: Check Calc validity controls at merged cells and viewport edges."
events:
  -
    type: "status"
    at: "2026-12-30T03:41:02.902Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc validity controls at merged cells and viewport edges."
doc_version: 3
doc_updated_at: "2026-12-30T03:41:02.902Z"
doc_updated_by: "CODER"
description: "Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection."
sections:
  Summary: |-
    Align Calc validation controls at merged cells and grid boundaries

    Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection.
  Scope: |-
    - In scope: Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection.
    - Out of scope: unrelated refactors not required for "Align Calc validation controls at merged cells and grid boundaries".
  Plan: "Compare Calc validation anchor, edge placement and popup extent to pinned sources. Verify merged cells, resize, keyboard and pointer selection. Correct confirmed discrepancies."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc validation unit tests and Chrome dropdown scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc validation controls at merged cells and grid boundaries

Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection.

## Scope

- In scope: Audit connected list button and popup placement against pinned Calc for merged cells and constrained grid bounds. Correct verified discrepancies and validate keyboard and pointer selection.
- Out of scope: unrelated refactors not required for "Align Calc validation controls at merged cells and grid boundaries".

## Plan

Compare Calc validation anchor, edge placement and popup extent to pinned sources. Verify merged cells, resize, keyboard and pointer selection. Correct confirmed discrepancies.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc validation unit tests and Chrome dropdown scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
