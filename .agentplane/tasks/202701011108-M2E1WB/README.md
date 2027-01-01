---
id: "202701011108-M2E1WB"
title: "Retain Writer viewport on deletion of selected table cells"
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
  updated_at: "2027-01-01T11:09:06.729Z"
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
    body: "Start: Reproduce empty active cell deletion and selection reset after manual scrolling, compare native SwWrtShell actions, fix cursor visibility for initial edits and replay, verify and commit."
events:
  -
    type: "status"
    at: "2027-01-01T11:09:07.091Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce empty active cell deletion and selection reset after manual scrolling, compare native SwWrtShell actions, fix cursor visibility for initial edits and replay, verify and commit."
doc_version: 3
doc_updated_at: "2027-01-01T11:09:07.091Z"
doc_updated_by: "CODER"
description: "Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay."
sections:
  Summary: |-
    Retain Writer viewport on deletion of selected table cells

    Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay.
  Scope: |-
    - In scope: Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay.
    - Out of scope: unrelated refactors not required for "Retain Writer viewport on deletion of selected table cells".
  Plan: "Reproduce empty active cell deletion and selection reset after manual scrolling, compare native SwWrtShell actions, fix cursor visibility for initial edits and replay, verify and commit."
  Verify Steps: "Run targeted Writer Chrome table selection and viewport deletion tests, Writer cursor ring and native editing tests, Vite build, scoped TypeScript, lint, formatting and diff checks."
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

Retain Writer viewport on deletion of selected table cells

Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay.

## Scope

- In scope: Match native cursor visibility on Delete and Backspace when a selected row starts with an empty cell, including reset of empty selections and history replay.
- Out of scope: unrelated refactors not required for "Retain Writer viewport on deletion of selected table cells".

## Plan

Reproduce empty active cell deletion and selection reset after manual scrolling, compare native SwWrtShell actions, fix cursor visibility for initial edits and replay, verify and commit.

## Verify Steps

Run targeted Writer Chrome table selection and viewport deletion tests, Writer cursor ring and native editing tests, Vite build, scoped TypeScript, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
