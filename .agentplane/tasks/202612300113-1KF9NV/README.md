---
id: "202612300113-1KF9NV"
title: "Preserve Calc fixed-width preview state during ruler edits"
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
  updated_at: "2026-12-30T01:14:28.701Z"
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
    body: "Start: Restore fixed column state and split movement with targeted preview and clipboard evidence."
events:
  -
    type: "status"
    at: "2026-12-30T01:14:29.060Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Restore fixed column state and split movement with targeted preview and clipboard evidence."
doc_version: 3
doc_updated_at: "2026-12-30T01:14:29.060Z"
doc_updated_by: "CODER"
description: "Compare split insertion, movement and deletion in the existing Calc clipboard import ruler to upstream. Verify type and selection continuity and resulting worksheet values."
sections:
  Summary: |-
    Preserve Calc fixed-width preview state during ruler edits

    Compare split insertion, movement and deletion in the existing Calc clipboard import ruler to upstream. Verify type and selection continuity and resulting worksheet values.
  Scope: "Calc fixed-width clipboard import ruler, preview selection and type state, helper for split transitions, targeted unit and browser cases. No document open/save changes."
  Plan: "Preserve adjacent types and selection on split moves, inherit or merge state on insert and remove. Follow ruler modifier rules and verify imported leading zeros and undo in Chrome."
  Verify Steps: "Compare pinned csvgrid.cxx and csvruler.cxx. Run targeted Calc import Chrome scenarios, split and clipboard/Text to Columns units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Preserve Calc fixed-width preview state during ruler edits

Compare split insertion, movement and deletion in the existing Calc clipboard import ruler to upstream. Verify type and selection continuity and resulting worksheet values.

## Scope

Calc fixed-width clipboard import ruler, preview selection and type state, helper for split transitions, targeted unit and browser cases. No document open/save changes.

## Plan

Preserve adjacent types and selection on split moves, inherit or merge state on insert and remove. Follow ruler modifier rules and verify imported leading zeros and undo in Chrome.

## Verify Steps

Compare pinned csvgrid.cxx and csvruler.cxx. Run targeted Calc import Chrome scenarios, split and clipboard/Text to Columns units, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
