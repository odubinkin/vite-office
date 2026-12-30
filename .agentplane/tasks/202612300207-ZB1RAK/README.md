---
id: "202612300207-ZB1RAK"
title: "Preserve Writer merged cell traversal across text edits"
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
  updated_at: "2026-12-30T02:07:34.334Z"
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
    body: "Start: Audit keyboard travel after editing merged Writer cells and replaying text history."
events:
  -
    type: "status"
    at: "2026-12-30T02:07:34.688Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit keyboard travel after editing merged Writer cells and replaying text history."
doc_version: 3
doc_updated_at: "2026-12-30T02:07:34.688Z"
doc_updated_by: "CODER"
description: "Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies."
sections:
  Summary: |-
    Preserve Writer merged cell traversal across text edits

    Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies.
  Scope: |-
    - In scope: Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Preserve Writer merged cell traversal across text edits".
  Plan: "Trace Writer text editing from a covered position through history and cell navigation. Reproduce failed transitions, fix confirmed differences and guard direct master navigation."
  Verify Steps: "Compare pinned Writer cursor and edit sources. Run targeted Writer editing and table tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Preserve Writer merged cell traversal across text edits

Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies.

## Scope

- In scope: Audit connected Writer text insertion and deletion and subsequent keyboard navigation and history in merged cells, compare upstream and correct confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Preserve Writer merged cell traversal across text edits".

## Plan

Trace Writer text editing from a covered position through history and cell navigation. Reproduce failed transitions, fix confirmed differences and guard direct master navigation.

## Verify Steps

Compare pinned Writer cursor and edit sources. Run targeted Writer editing and table tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
