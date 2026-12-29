---
id: "202612291949-K9EMMV"
title: "Restore Calc worksheet keyboard travel after structural modal dialogs"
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
  updated_at: "2026-12-29T19:50:36.748Z"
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
    body: "Start: Audit existing worksheet focus restoration after structural dialogs and Go to Sheet. Align sheet list keyboard travel, selected row visibility and modal focus with upstream. Add browser regressions for returning to the grid."
events:
  -
    type: "status"
    at: "2026-12-29T19:50:37.109Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing worksheet focus restoration after structural dialogs and Go to Sheet. Align sheet list keyboard travel, selected row visibility and modal focus with upstream. Add browser regressions for returning to the grid."
doc_version: 3
doc_updated_at: "2026-12-29T19:50:37.109Z"
doc_updated_by: "CODER"
description: "Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests."
sections:
  Summary: |-
    Restore Calc worksheet keyboard travel after structural modal dialogs

    Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests.
  Scope: |-
    - In scope: Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests.
    - Out of scope: unrelated refactors not required for "Restore Calc worksheet keyboard travel after structural modal dialogs".
  Plan: "Audit existing worksheet focus restoration after structural dialogs and Go to Sheet. Align sheet list keyboard travel, selected row visibility and modal focus with upstream. Add browser regressions for returning to the grid."
  Verify Steps: "Compare Calc Go to Sheet and modal focus with pinned VCL and Calc sources. Run focused Calc unit and Chrome scenarios covering dialog travel, acceptance, cancellation and immediate worksheet arrows. Run Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Restore Calc worksheet keyboard travel after structural modal dialogs

Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests.

## Scope

- In scope: Audit focus ownership across existing Calc dialogs and worksheet commands. Correct confirmed keyboard travel regressions on cancellation and acceptance with targeted tests.
- Out of scope: unrelated refactors not required for "Restore Calc worksheet keyboard travel after structural modal dialogs".

## Plan

Audit existing worksheet focus restoration after structural dialogs and Go to Sheet. Align sheet list keyboard travel, selected row visibility and modal focus with upstream. Add browser regressions for returning to the grid.

## Verify Steps

Compare Calc Go to Sheet and modal focus with pinned VCL and Calc sources. Run focused Calc unit and Chrome scenarios covering dialog travel, acceptance, cancellation and immediate worksheet arrows. Run Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
