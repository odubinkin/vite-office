---
id: "202612300222-Z4AE62"
title: "Keep tabbed formatting dialogs usable on compact screens"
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
  updated_at: "2026-12-30T02:22:46.023Z"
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
    body: "Start: Inspect formatting dialog tabs, fields and actions in Calc and Writer."
events:
  -
    type: "status"
    at: "2026-12-30T02:22:46.382Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect formatting dialog tabs, fields and actions in Calc and Writer."
doc_version: 3
doc_updated_at: "2026-12-30T02:22:46.382Z"
doc_updated_by: "CODER"
description: "Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs."
sections:
  Summary: |-
    Keep tabbed formatting dialogs usable on compact screens

    Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs.
  Scope: |-
    - In scope: Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs.
    - Out of scope: unrelated refactors not required for "Keep tabbed formatting dialogs usable on compact screens".
  Plan: "Trace Writer Character and Calc Format Cells tab layout and keyboard travel, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Keep tabbed formatting dialogs usable on compact screens

Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs.

## Scope

- In scope: Audit Writer Character and Calc Format Cells layout, keyboard access and scrolling at compact sizes. Fix confirmed clipping within the connected formatting dialogs.
- Out of scope: unrelated refactors not required for "Keep tabbed formatting dialogs usable on compact screens".

## Plan

Trace Writer Character and Calc Format Cells tab layout and keyboard travel, reproduce defects at different viewport sizes and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome layout scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
