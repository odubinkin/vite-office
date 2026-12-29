---
id: "202612291931-XG4SK3"
title: "Review Writer viewport when resizing table rows and columns"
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
  updated_at: "2026-12-29T19:33:01.148Z"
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
    body: "Start: Reveal the active Writer table caret when a consumed keyboard size request reaches a geometry limit without a document change. Reuse existing viewport logic, preserve history and pointer drags, and verify row and column boundaries."
events:
  -
    type: "status"
    at: "2026-12-29T19:33:01.503Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reveal the active Writer table caret when a consumed keyboard size request reaches a geometry limit without a document change. Reuse existing viewport logic, preserve history and pointer drags, and verify row and column boundaries."
doc_version: 3
doc_updated_at: "2026-12-29T19:33:01.503Z"
doc_updated_by: "CODER"
description: "Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior."
sections:
  Summary: |-
    Review Writer viewport when resizing table rows and columns

    Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior.
  Scope: |-
    - In scope: Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior.
    - Out of scope: unrelated refactors not required for "Review Writer viewport when resizing table rows and columns".
  Plan: "Reveal the active Writer table caret when a consumed keyboard size request reaches a geometry limit without a document change. Reuse existing viewport logic, preserve history and pointer drags, and verify row and column boundaries."
  Verify Steps: "Compare pinned SwEditWin keyboard sizing, SetColRowWidthHeight and EndAllActionAndCall with the browser route. Run focused Chrome checks for sizing limits, successful changes, dialogs, history and drag behavior. Run targeted Writer command tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Review Writer viewport when resizing table rows and columns

Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior.

## Scope

- In scope: Compare existing Writer table size commands and history with upstream cursor reveal and view locking. Correct verified differences and protect interactive drag behavior.
- Out of scope: unrelated refactors not required for "Review Writer viewport when resizing table rows and columns".

## Plan

Reveal the active Writer table caret when a consumed keyboard size request reaches a geometry limit without a document change. Reuse existing viewport logic, preserve history and pointer drags, and verify row and column boundaries.

## Verify Steps

Compare pinned SwEditWin keyboard sizing, SetColRowWidthHeight and EndAllActionAndCall with the browser route. Run focused Chrome checks for sizing limits, successful changes, dialogs, history and drag behavior. Run targeted Writer command tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
