---
id: "202612211849-RMN369"
title: "Audit Writer viewport and cursor after undo and redo"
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
  updated_at: "2026-12-21T18:49:33.171Z"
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
    body: "Start: inspect Writer cursor position and viewport on undo and redo in long documents."
events:
  -
    type: "status"
    at: "2026-12-21T18:49:33.529Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer cursor position and viewport on undo and redo in long documents."
doc_version: 3
doc_updated_at: "2026-12-21T18:49:33.529Z"
doc_updated_by: "CODER"
description: "Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions."
sections:
  Summary: |-
    Audit Writer viewport and cursor after undo and redo

    Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions.
  Scope: |-
    - In scope: Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport and cursor after undo and redo".
  Plan: "Check Writer cursor position and viewport on undo and redo in long documents against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer undo handlers and scroll-to-cursor behavior for body text and table edits. Run targeted Writer undo and viewport unit and Chrome checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer viewport and cursor after undo and redo

Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions.

## Scope

- In scope: Compare existing Writer undo and redo in long documents and tables with upstream cursor restoration and viewport behavior. Correct confirmed differences and add focused regressions.
- Out of scope: unrelated refactors not required for "Audit Writer viewport and cursor after undo and redo".

## Plan

Check Writer cursor position and viewport on undo and redo in long documents against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer undo handlers and scroll-to-cursor behavior for body text and table edits. Run targeted Writer undo and viewport unit and Chrome checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
