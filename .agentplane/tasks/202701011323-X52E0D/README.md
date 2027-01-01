---
id: "202701011323-X52E0D"
title: "Audit Writer formula range replacement and selection"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2027-01-01T13:24:55.718Z"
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
    body: "Start: Reproduce insertion and selection differences with real cell picks, fix range replacement, verify drag and keyboard acceptance."
events:
  -
    type: "status"
    at: "2027-01-01T13:24:56.073Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce insertion and selection differences with real cell picks, fix range replacement, verify drag and keyboard acceptance."
doc_version: 3
doc_updated_at: "2027-01-01T13:24:56.073Z"
doc_updated_by: "CODER"
description: "Compare existing formula entry range replacement, cursor position and table range selection with pinned Writer. Correct demonstrated differences and verify targeted regressions."
sections:
  Summary: |-
    Audit Writer formula range replacement and selection

    Compare existing formula entry range replacement, cursor position and table range selection with pinned Writer. Correct demonstrated differences and verify targeted regressions.
  Scope: "Existing Writer formula toolbar reference replacement and selection only."
  Plan: "Reproduce insertion and selection differences with real cell picks, fix range replacement, verify drag and keyboard acceptance."
  Verify Steps: "Compare pinned InputEdit::UpdateRange. Focused Vitest and Chrome, scoped TS, ESLint, Prettier, git diff and Vite build."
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

Audit Writer formula range replacement and selection

Compare existing formula entry range replacement, cursor position and table range selection with pinned Writer. Correct demonstrated differences and verify targeted regressions.

## Scope

Existing Writer formula toolbar reference replacement and selection only.

## Plan

Reproduce insertion and selection differences with real cell picks, fix range replacement, verify drag and keyboard acceptance.

## Verify Steps

Compare pinned InputEdit::UpdateRange. Focused Vitest and Chrome, scoped TS, ESLint, Prettier, git diff and Vite build.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
