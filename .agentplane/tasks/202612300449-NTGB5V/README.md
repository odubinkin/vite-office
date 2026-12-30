---
id: "202612300449-NTGB5V"
title: "Keep plain Calc edit selections when moving focus to formatting controls"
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
  updated_at: "2026-12-30T04:49:50.363Z"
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
    body: "Start: Check Calc selection retention during toolbar focus changes."
events:
  -
    type: "status"
    at: "2026-12-30T04:49:50.741Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc selection retention during toolbar focus changes."
doc_version: 3
doc_updated_at: "2026-12-30T04:49:50.741Z"
doc_updated_by: "CODER"
description: "Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input."
sections:
  Summary: |-
    Keep plain Calc edit selections when moving focus to formatting controls

    Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input.
  Scope: |-
    - In scope: Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input.
    - Out of scope: unrelated refactors not required for "Keep plain Calc edit selections when moving focus to formatting controls".
  Plan: "Reproduce immediate selection and focus changes for plain cell, rich cell and input line. Keep the active selection for formatting and verify focus, cancellation and history."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc input and formatting tests, Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Keep plain Calc edit selections when moving focus to formatting controls

Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input.

## Scope

- In scope: Compare Calc edit view ownership and reproduce immediate toolbar focus transfers from plain in-cell and formula bar editors. Align selection capture without disrupting edits or reference input.
- Out of scope: unrelated refactors not required for "Keep plain Calc edit selections when moving focus to formatting controls".

## Plan

Reproduce immediate selection and focus changes for plain cell, rich cell and input line. Keep the active selection for formatting and verify focus, cancellation and history.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc input and formatting tests, Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
