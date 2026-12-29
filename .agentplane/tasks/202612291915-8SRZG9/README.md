---
id: "202612291915-8SRZG9"
title: "Align Writer modified Shift arrow movement through table paragraphs"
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
  updated_at: "2026-12-29T19:16:25.894Z"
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
    body: "Start: Share the existing covered-row resolution across character and word boundary steps. Retain logical row through skipped empty paragraphs without mutating the cursor before navigation is accepted. Verify both directions and selection."
events:
  -
    type: "status"
    at: "2026-12-29T19:16:26.251Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Share the existing covered-row resolution across character and word boundary steps. Retain logical row through skipped empty paragraphs without mutating the cursor before navigation is accepted. Verify both directions and selection."
doc_version: 3
doc_updated_at: "2026-12-29T19:16:26.251Z"
doc_updated_by: "CODER"
description: "Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation."
sections:
  Summary: |-
    Align Writer modified Shift arrow movement through table paragraphs

    Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation.
  Scope: |-
    - In scope: Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation.
    - Out of scope: unrelated refactors not required for "Align Writer modified Shift arrow movement through table paragraphs".
  Plan: "Share the existing covered-row resolution across character and word boundary steps. Retain logical row through skipped empty paragraphs without mutating the cursor before navigation is accepted. Verify both directions and selection."
  Verify Steps: "Compare pinned SwWrtShell NxtWrd and PrvWrd with SwCursor LeftRight. Test Ctrl and Ctrl Shift word travel through vertical merges, empty cells, reversal, ordinary arrows and Tab in Chrome. Run targeted Writer cursor and geometry tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer modified Shift arrow movement through table paragraphs

Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation.

## Scope

- In scope: Review paragraph and word extension and reversal through Writer table cells against the pinned key bindings and cursor handlers, then fix confirmed gaps in existing navigation.
- Out of scope: unrelated refactors not required for "Align Writer modified Shift arrow movement through table paragraphs".

## Plan

Share the existing covered-row resolution across character and word boundary steps. Retain logical row through skipped empty paragraphs without mutating the cursor before navigation is accepted. Verify both directions and selection.

## Verify Steps

Compare pinned SwWrtShell NxtWrd and PrvWrd with SwCursor LeftRight. Test Ctrl and Ctrl Shift word travel through vertical merges, empty cells, reversal, ordinary arrows and Tab in Chrome. Run targeted Writer cursor and geometry tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
