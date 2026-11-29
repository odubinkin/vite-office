---
id: "202611291006-J83ZS0"
title: "Connect saved Calc scenarios to grid frames and selection history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "scenarios"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:06:19.677Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-29T10:06:30.049Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T10:06:30.049Z"
doc_updated_by: "CODER"
description: "Expose the native saved scenario marks, range frames and selection, apply original content-copy and two-way lifecycle through Undo and Redo."
sections:
  Summary: |-
    Connect saved Calc scenarios to grid frames and selection history

    Expose the native saved scenario marks, range frames and selection, apply original content-copy and two-way lifecycle through Undo and Redo.
  Scope: "Apply saved contiguous scenario sheets, original marked ranges, editable-destination checks, two-way write-back, range frame and selector, SelectScenario slot and Undo/Redo. Preserve current file and scenario metadata ownership. Include affected tests, registry, source findings. Scenario creation and modification dialogs are a separate workflow."
  Plan: "Reuse original scenario marks and copy owners, port ScDocument::CopyScenario and ScDocShell::UseScenario with history, and expose native range selector in each applicable grid pane. Keep existing file policies."
  Verify Steps: "Mount scenario metadata from ODS, verify native visible frames and names, switch one-way and two-way scenarios, active flags, note/value/formula contents, protection, marks, Undo/Redo and ODS reopening. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependency and size gates, routing, Calc registry and provenance."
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

Connect saved Calc scenarios to grid frames and selection history

Expose the native saved scenario marks, range frames and selection, apply original content-copy and two-way lifecycle through Undo and Redo.

## Scope

Apply saved contiguous scenario sheets, original marked ranges, editable-destination checks, two-way write-back, range frame and selector, SelectScenario slot and Undo/Redo. Preserve current file and scenario metadata ownership. Include affected tests, registry, source findings. Scenario creation and modification dialogs are a separate workflow.

## Plan

Reuse original scenario marks and copy owners, port ScDocument::CopyScenario and ScDocShell::UseScenario with history, and expose native range selector in each applicable grid pane. Keep existing file policies.

## Verify Steps

Mount scenario metadata from ODS, verify native visible frames and names, switch one-way and two-way scenarios, active flags, note/value/formula contents, protection, marks, Undo/Redo and ODS reopening. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependency and size gates, routing, Calc registry and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
