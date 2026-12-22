---
id: "202612220855-T1E9QC"
title: "Keep Writer editing and history on the active repeated table heading"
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
  updated_at: "2026-12-22T08:55:45.867Z"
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
    body: "Start: compare Writer editing and undo on follow table frames with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T08:55:46.225Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer editing and undo on follow table frames with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T08:55:46.225Z"
doc_updated_by: "CODER"
description: "Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes."
sections:
  Summary: |-
    Keep Writer editing and history on the active repeated table heading

    Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes.
  Scope: |-
    - In scope: Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes.
    - Out of scope: unrelated refactors not required for "Keep Writer editing and history on the active repeated table heading".
  Plan: "Compare caret and scroll recovery during editing and history in a repeated table heading with upstream. Reproduce mismatches, correct connected Writer paths and exercise focused tests. Preserve dialog and file behavior."
  Verify Steps: "Trace native Writer edit and undo frame routing. Run targeted Writer history, heading and Chrome checks, scoped lint, types and whitespace."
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

Keep Writer editing and history on the active repeated table heading

Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes.

## Scope

- In scope: Compare existing Writer editing, undo and redo in a repeated heading with native frame resolution and repair unexpected scroll and caret changes.
- Out of scope: unrelated refactors not required for "Keep Writer editing and history on the active repeated table heading".

## Plan

Compare caret and scroll recovery during editing and history in a repeated table heading with upstream. Reproduce mismatches, correct connected Writer paths and exercise focused tests. Preserve dialog and file behavior.

## Verify Steps

Trace native Writer edit and undo frame routing. Run targeted Writer history, heading and Chrome checks, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
