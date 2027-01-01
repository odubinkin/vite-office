---
id: "202701011344-CCK7FG"
title: "Verify Writer formula replacement at empty selection endpoints"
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
  updated_at: "2027-01-01T13:44:45.251Z"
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
    body: "Start: Test selection replacement with no deleted target text versus an actual replacement, address proven history or targeting differences, verify focused interactions."
events:
  -
    type: "status"
    at: "2027-01-01T13:44:45.615Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Test selection replacement with no deleted target text versus an actual replacement, address proven history or targeting differences, verify focused interactions."
doc_version: 3
doc_updated_at: "2027-01-01T13:44:45.615Z"
doc_updated_by: "CODER"
description: "Audit F2 acceptance and undo/redo for empty and partially populated selected tables. Match native selection collapse and protect neighboring content."
sections:
  Summary: |-
    Verify Writer formula replacement at empty selection endpoints

    Audit F2 acceptance and undo/redo for empty and partially populated selected tables. Match native selection collapse and protect neighboring content.
  Scope: "F2 on fully empty and partially populated table selections, active endpoint, adjacent cells and undo redo."
  Plan: "Test selection replacement with no deleted target text versus an actual replacement, address proven history or targeting differences, verify focused interactions."
  Verify Steps: "Compare native table deletion and format history. Run scoped Writer Vitest and Chrome, build, TypeScript diagnostics, lint, format and diff checks."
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

Verify Writer formula replacement at empty selection endpoints

Audit F2 acceptance and undo/redo for empty and partially populated selected tables. Match native selection collapse and protect neighboring content.

## Scope

F2 on fully empty and partially populated table selections, active endpoint, adjacent cells and undo redo.

## Plan

Test selection replacement with no deleted target text versus an actual replacement, address proven history or targeting differences, verify focused interactions.

## Verify Steps

Compare native table deletion and format history. Run scoped Writer Vitest and Chrome, build, TypeScript diagnostics, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
