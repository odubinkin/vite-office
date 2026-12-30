---
id: "202612300231-EC8CM8"
title: "Audit editor focus and document position after formatting dialogs"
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
  updated_at: "2026-12-30T02:31:53.299Z"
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
    body: "Start: Inspect editor focus after formatting dialogs in Calc and Writer."
events:
  -
    type: "status"
    at: "2026-12-30T02:31:53.658Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect editor focus after formatting dialogs in Calc and Writer."
doc_version: 3
doc_updated_at: "2026-12-30T02:31:53.658Z"
doc_updated_by: "CODER"
description: "Verify Writer and Calc resume keyboard editing at the original document position after closing connected formatting dialogs. Fix confirmed focus or scroll regressions."
sections:
  Summary: |-
    Audit editor focus and document position after formatting dialogs

    Verify Writer and Calc resume keyboard editing at the original document position after closing connected formatting dialogs. Fix confirmed focus or scroll regressions.
  Scope: |-
    - In scope: Verify Writer and Calc resume keyboard editing at the original document position after closing connected formatting dialogs. Fix confirmed focus or scroll regressions.
    - Out of scope: unrelated refactors not required for "Audit editor focus and document position after formatting dialogs".
  Plan: "Trace formatting dialog dismissal and keyboard editing, reproduce focus and viewport regressions and correct confirmed issues without expanding UI."
  Verify Steps: "Run targeted Calc and Writer Chrome focus and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit editor focus and document position after formatting dialogs

Verify Writer and Calc resume keyboard editing at the original document position after closing connected formatting dialogs. Fix confirmed focus or scroll regressions.

## Scope

- In scope: Verify Writer and Calc resume keyboard editing at the original document position after closing connected formatting dialogs. Fix confirmed focus or scroll regressions.
- Out of scope: unrelated refactors not required for "Audit editor focus and document position after formatting dialogs".

## Plan

Trace formatting dialog dismissal and keyboard editing, reproduce focus and viewport regressions and correct confirmed issues without expanding UI.

## Verify Steps

Run targeted Calc and Writer Chrome focus and viewport scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
