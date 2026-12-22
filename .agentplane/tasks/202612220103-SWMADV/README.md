---
id: "202612220103-SWMADV"
title: "Audit Writer annotation keyboard travel and viewport"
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
  updated_at: "2026-12-22T01:03:21.177Z"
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
    body: "Start: inspect Writer annotation keyboard travel, focus and return to anchor."
events:
  -
    type: "status"
    at: "2026-12-22T01:03:21.537Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer annotation keyboard travel, focus and return to anchor."
doc_version: 3
doc_updated_at: "2026-12-22T01:03:21.537Z"
doc_updated_by: "CODER"
description: "Compare mounted Writer comment traversal and return to document with native sidebar controls, preserving dialogs and file workflows."
sections:
  Summary: |-
    Audit Writer annotation keyboard travel and viewport

    Compare mounted Writer comment traversal and return to document with native sidebar controls, preserving dialogs and file workflows.
  Scope: |-
    - In scope: Compare mounted Writer comment traversal and return to document with native sidebar controls, preserving dialogs and file workflows.
    - Out of scope: unrelated refactors not required for "Audit Writer annotation keyboard travel and viewport".
  Plan: "Check Writer annotation keyboard travel, focus and return to anchor against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SidebarTxtControl and SwPostItMgr. Run targeted Writer annotation unit tests and Chrome keyboard workflows. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer annotation keyboard travel and viewport

Compare mounted Writer comment traversal and return to document with native sidebar controls, preserving dialogs and file workflows.

## Scope

- In scope: Compare mounted Writer comment traversal and return to document with native sidebar controls, preserving dialogs and file workflows.
- Out of scope: unrelated refactors not required for "Audit Writer annotation keyboard travel and viewport".

## Plan

Check Writer annotation keyboard travel, focus and return to anchor against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SidebarTxtControl and SwPostItMgr. Run targeted Writer annotation unit tests and Chrome keyboard workflows. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
