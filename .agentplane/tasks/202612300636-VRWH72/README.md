---
id: "202612300636-VRWH72"
title: "Align Writer table sizing dialogs with native controls"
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
  updated_at: "2026-12-30T06:38:02.776Z"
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
    body: "Start: match native sizing dialog responses and check modal focus, geometry and edits."
events:
  -
    type: "status"
    at: "2026-12-30T06:38:03.164Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: match native sizing dialog responses and check modal focus, geometry and edits."
doc_version: 3
doc_updated_at: "2026-12-30T06:38:03.164Z"
doc_updated_by: "CODER"
description: "Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage."
sections:
  Summary: |-
    Align Writer table sizing dialogs with native controls

    Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage.
  Scope: |-
    - In scope: Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage.
    - Out of scope: unrelated refactors not required for "Align Writer table sizing dialogs with native controls".
  Plan: "1. CODER compare native row and column sizing responses and metric handling. 2. Unify the two Writer sizing forms with stock button mnemonics, held key disarming, focused responses and compact layout. Preserve draft limits and history. 3. Verify keyboard, size, undo and scroll behavior with targeted tests and static checks."
  Verify Steps: "Check pinned rowheight.ui, columnwidth.ui, rowht.cxx, colwd.cxx and VCL dialog control. Run targeted Writer sizing component tests, Chrome sizing and viewport checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer table sizing dialogs with native controls

Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage.

## Scope

- In scope: Compare existing Row Height and Column Width dialogs against pinned Writer sources and repair keyboard, size entry and layout discrepancies with targeted regression coverage.
- Out of scope: unrelated refactors not required for "Align Writer table sizing dialogs with native controls".

## Plan

1. CODER compare native row and column sizing responses and metric handling. 2. Unify the two Writer sizing forms with stock button mnemonics, held key disarming, focused responses and compact layout. Preserve draft limits and history. 3. Verify keyboard, size, undo and scroll behavior with targeted tests and static checks.

## Verify Steps

Check pinned rowheight.ui, columnwidth.ui, rowht.cxx, colwd.cxx and VCL dialog control. Run targeted Writer sizing component tests, Chrome sizing and viewport checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
