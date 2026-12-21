---
id: "202612212142-BPMZZV"
title: "Audit Writer page boundary edits and viewport recovery"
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
  updated_at: "2026-12-21T21:43:00.453Z"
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
    body: "Start: inspect Writer cursor and scroll recovery during multi-page edits and history."
events:
  -
    type: "status"
    at: "2026-12-21T21:43:00.810Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer cursor and scroll recovery during multi-page edits and history."
doc_version: 3
doc_updated_at: "2026-12-21T21:43:00.810Z"
doc_updated_by: "CODER"
description: "Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start."
sections:
  Summary: |-
    Audit Writer page boundary edits and viewport recovery

    Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start.
  Scope: |-
    - In scope: Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start.
    - Out of scope: unrelated refactors not required for "Audit Writer page boundary edits and viewport recovery".
  Plan: "Check Writer cursor and scroll recovery during multi-page edits and history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursorShell updates, Writer visible area and split paragraph projection. Run targeted Writer page boundary edits, history and scrolling checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer page boundary edits and viewport recovery

Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start.

## Scope

- In scope: Exercise editing, keyboard movement and history in paragraphs spanning multiple pages. Align the connected caret and scroll behavior with Writer and check for jumps to the document start.
- Out of scope: unrelated refactors not required for "Audit Writer page boundary edits and viewport recovery".

## Plan

Check Writer cursor and scroll recovery during multi-page edits and history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursorShell updates, Writer visible area and split paragraph projection. Run targeted Writer page boundary edits, history and scrolling checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
