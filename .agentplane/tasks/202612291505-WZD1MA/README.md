---
id: "202612291505-WZD1MA"
title: "Align Writer section options and search format notebook interactions"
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
  updated_at: "2026-12-29T15:06:20.928Z"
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
    body: "Start: Inspect section and search property notebooks and test nested keyboard behavior."
events:
  -
    type: "status"
    at: "2026-12-29T15:06:21.881Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Inspect section and search property notebooks and test nested keyboard behavior."
doc_version: 3
doc_updated_at: "2026-12-29T15:06:21.881Z"
doc_updated_by: "CODER"
description: "Trace and correct existing tab focus, nested font shortcuts and compact scroll handling in Writer section options and format search."
sections:
  Summary: |-
    Align Writer section options and search format notebook interactions

    Trace and correct existing tab focus, nested font shortcuts and compact scroll handling in Writer section options and format search.
  Scope: |-
    - In scope: Trace and correct existing tab focus, nested font shortcuts and compact scroll handling in Writer section options and format search.
    - Out of scope: unrelated refactors not required for "Align Writer section options and search format notebook interactions".
  Plan: "Trace keyboard routing against pinned VCL. Preserve parent and child drafts and repair tab focus, compact scrolling and action visibility. Verify search and section commands."
  Verify Steps: |-
    1. Compare native tab handling and inspect both Writer notebook layouts.
    2. Run targeted Writer tests and Chrome scenarios for search format and section options.
    3. Run ESLint, Prettier and git diff --check.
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

Align Writer section options and search format notebook interactions

Trace and correct existing tab focus, nested font shortcuts and compact scroll handling in Writer section options and format search.

## Scope

- In scope: Trace and correct existing tab focus, nested font shortcuts and compact scroll handling in Writer section options and format search.
- Out of scope: unrelated refactors not required for "Align Writer section options and search format notebook interactions".

## Plan

Trace keyboard routing against pinned VCL. Preserve parent and child drafts and repair tab focus, compact scrolling and action visibility. Verify search and section commands.

## Verify Steps

1. Compare native tab handling and inspect both Writer notebook layouts.
2. Run targeted Writer tests and Chrome scenarios for search format and section options.
3. Run ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
