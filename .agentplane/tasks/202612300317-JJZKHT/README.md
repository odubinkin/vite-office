---
id: "202612300317-JJZKHT"
title: "Align Calc range validation alerts with native dialogs"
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
  updated_at: "2026-12-30T03:17:18.846Z"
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
    body: "Start: Check Calc range validation dialogs."
events:
  -
    type: "status"
    at: "2026-12-30T03:17:19.205Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc range validation dialogs."
doc_version: 3
doc_updated_at: "2026-12-30T03:17:19.205Z"
doc_updated_by: "CODER"
description: "Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests."
sections:
  Summary: |-
    Align Calc range validation alerts with native dialogs

    Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests.
  Scope: |-
    - In scope: Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests.
    - Out of scope: unrelated refactors not required for "Align Calc range validation alerts with native dialogs".
  Plan: "Compare label and database range errors with Calc. Fix existing warning presentation and response handling including keyboard dismissal and draft ownership."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc range unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc range validation alerts with native dialogs

Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests.

## Scope

- In scope: Check existing database and label range validation against pinned Calc. Correct modal presentation, focus and response handling and verify invalid drafts in Chrome and unit tests.
- Out of scope: unrelated refactors not required for "Align Calc range validation alerts with native dialogs".

## Plan

Compare label and database range errors with Calc. Fix existing warning presentation and response handling including keyboard dismissal and draft ownership.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc range unit tests and Chrome dialog scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
