---
id: "202612212241-N23GGX"
title: "Audit Writer table selection typing and deletion"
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
  updated_at: "2026-12-21T22:41:33.246Z"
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
    body: "Start: inspect typing, deleting and undoing selected table contents in Writer."
events:
  -
    type: "status"
    at: "2026-12-21T22:41:33.603Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect typing, deleting and undoing selected table contents in Writer."
doc_version: 3
doc_updated_at: "2026-12-21T22:41:33.603Z"
doc_updated_by: "CODER"
description: "Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies."
sections:
  Summary: |-
    Audit Writer table selection typing and deletion

    Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies.
  Scope: |-
    - In scope: Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer table selection typing and deletion".
  Plan: "Check typing, deleting and undoing selected table contents in Writer against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer selection handling and SwWrtShell insertion and deletion. Run targeted Writer table editing tests and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer table selection typing and deletion

Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies.

## Scope

- In scope: Compare existing Writer typing, deletion and undo paths on table box selections to native Writer and repair confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer table selection typing and deletion".

## Plan

Check typing, deleting and undoing selected table contents in Writer against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer selection handling and SwWrtShell insertion and deletion. Run targeted Writer table editing tests and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
