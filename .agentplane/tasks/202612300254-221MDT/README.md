---
id: "202612300254-221MDT"
title: "Align toolbar font name keyboard editing with upstream"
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
  updated_at: "2026-12-30T02:55:13.867Z"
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
    body: "Start: Check font name typing and keyboard acceptance."
events:
  -
    type: "status"
    at: "2026-12-30T02:55:14.279Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check font name typing and keyboard acceptance."
doc_version: 3
doc_updated_at: "2026-12-30T02:55:14.279Z"
doc_updated_by: "CODER"
description: "Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests."
sections:
  Summary: |-
    Align toolbar font name keyboard editing with upstream

    Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests.
  Scope: |-
    - In scope: Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests.
    - Out of scope: unrelated refactors not required for "Align toolbar font name keyboard editing with upstream".
  Plan: "Trace keyboard editing and list travel in the shared toolbar font name combo. Reproduce and fix discrepancies in both editors."
  Verify Steps: "Compare pinned font control sources. Run targeted font control unit tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align toolbar font name keyboard editing with upstream

Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests.

## Scope

- In scope: Verify typed font names, list travel, confirmation and cancellation in the existing Writer and Calc toolbar against pinned sources. Correct confirmed discrepancies with targeted tests.
- Out of scope: unrelated refactors not required for "Align toolbar font name keyboard editing with upstream".

## Plan

Trace keyboard editing and list travel in the shared toolbar font name combo. Reproduce and fix discrepancies in both editors.

## Verify Steps

Compare pinned font control sources. Run targeted font control unit tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
