---
id: "202612212044-KH8X9A"
title: "Audit Writer column insertion at merged cells"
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
  updated_at: "2026-12-21T20:44:28.772Z"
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
    body: "Start: inspect Writer column insertion to either side of merged cells and undo history."
events:
  -
    type: "status"
    at: "2026-12-21T20:44:29.136Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer column insertion to either side of merged cells and undo history."
doc_version: 3
doc_updated_at: "2026-12-21T20:44:29.136Z"
doc_updated_by: "CODER"
description: "Compare existing Writer column insertion at vertical merges with the pinned upstream, correct confirmed differences and verify editable targets and undo history."
sections:
  Summary: |-
    Audit Writer column insertion at merged cells

    Compare existing Writer column insertion at vertical merges with the pinned upstream, correct confirmed differences and verify editable targets and undo history.
  Scope: |-
    - In scope: Compare existing Writer column insertion at vertical merges with the pinned upstream, correct confirmed differences and verify editable targets and undo history.
    - Out of scope: unrelated refactors not required for "Audit Writer column insertion at merged cells".
  Plan: "Check Writer column insertion to either side of merged cells and undo history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer InsertCol and SwTable new model insertion. Run targeted Writer column command tests and Chrome insertion and history checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer column insertion at merged cells

Compare existing Writer column insertion at vertical merges with the pinned upstream, correct confirmed differences and verify editable targets and undo history.

## Scope

- In scope: Compare existing Writer column insertion at vertical merges with the pinned upstream, correct confirmed differences and verify editable targets and undo history.
- Out of scope: unrelated refactors not required for "Audit Writer column insertion at merged cells".

## Plan

Check Writer column insertion to either side of merged cells and undo history against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer InsertCol and SwTable new model insertion. Run targeted Writer column command tests and Chrome insertion and history checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
