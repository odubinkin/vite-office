---
id: "202612300549-839VAC"
title: "Audit Calc sheet deletion confirmation and native response feedback"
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
  updated_at: "2026-12-30T05:52:04.662Z"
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
    body: "Start: synchronize shared Calc question visuals with the actual focused answer and restore the VCL query image and accelerator hints."
events:
  -
    type: "status"
    at: "2026-12-30T05:52:05.033Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: synchronize shared Calc question visuals with the actual focused answer and restore the VCL query image and accelerator hints."
doc_version: 3
doc_updated_at: "2026-12-30T05:52:05.033Z"
doc_updated_by: "CODER"
description: "Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only."
sections:
  Summary: |-
    Audit Calc sheet deletion confirmation and native response feedback

    Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only.
  Scope: |-
    - In scope: Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only.
    - Out of scope: unrelated refactors not required for "Audit Calc sheet deletion confirmation and native response feedback".
  Plan: "1. CODER compare native sheet deletion and shared Yes/No response feedback. 2. Align highlighted answer with keyboard focus, restore question glyph and Alt cues using existing actions. 3. Check confirmation, cancellation, focus restoration and short viewport behavior with targeted tests."
  Verify Steps: "Compare pinned sheet deletion, VCL question layout, Colibre asset and default focus behavior. Run targeted Calc sheet and shared question tests, Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc sheet deletion confirmation and native response feedback

Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only.

## Scope

- In scope: Compare connected sheet deletion with upstream question behavior, keyboard response and return to the worksheet. Fix confirmed differences only.
- Out of scope: unrelated refactors not required for "Audit Calc sheet deletion confirmation and native response feedback".

## Plan

1. CODER compare native sheet deletion and shared Yes/No response feedback. 2. Align highlighted answer with keyboard focus, restore question glyph and Alt cues using existing actions. 3. Check confirmation, cancellation, focus restoration and short viewport behavior with targeted tests.

## Verify Steps

Compare pinned sheet deletion, VCL question layout, Colibre asset and default focus behavior. Run targeted Calc sheet and shared question tests, Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
