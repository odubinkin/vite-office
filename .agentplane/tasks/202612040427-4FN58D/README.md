---
id: "202612040427-4FN58D"
title: "Connect Calc Sort Lists options and native AutoFill list usage"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on:
  - "202612040356-SQ8CJS"
tags:
  - "calc"
  - "fill"
  - "options"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T04:27:39.682Z"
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
    body: "Start: connect the native Sort Lists option page, app preferences, range copy and AutoFill lookup."
events:
  -
    type: "status"
    at: "2026-12-04T04:27:47.177Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Sort Lists option page, app preferences, range copy and AutoFill lookup."
doc_version: 3
doc_updated_at: "2026-12-04T04:27:47.177Z"
doc_updated_by: "CODER"
description: "Connect the original Sort Lists options page, configurable case-sensitive list ownership, copying lists from marked cells and the AutoFill consumer."
sections:
  Summary: |-
    Connect Calc Sort Lists options and native AutoFill list usage

    Connect the original Sort Lists options page, configurable case-sensitive list ownership, copying lists from marked cells and the AutoFill consumer.
  Scope: "Connect the original Calc Sort Lists option page and ScUserList/ScUserListData owners, including default locale lists, user edits, copied rows or columns, lifecycle and persistence. Use original case prioritization and cyclic sequences in Fill Series AutoFill. Preserve existing file and recovery behavior."
  Plan: "Trace pinned ScUserList, app config and ScTpUserLists with the local and pinned graphs. Reuse the existing Calc options workspace and real range and cell-string owners. Bind the consuming AutoFill analyzer, then port tdf79983 and focused list editing, ordering and preferences cases."
  Verify Steps: "1. Run targeted tests for Sort Lists editing, cancellation, persistence, copied lists, exact-case matching and AutoFill/undo. 2. Rerun affected Calc options, locale, Fill Series and directional fill suites. 3. Verify typecheck, scoped lint, Prettier, JSDoc, Calc resources, dependencies, file size, provenance and whitespace."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: "Revert the task implementation commit to remove the Sort Lists option page and restore default locale AutoFill. Existing Calc sheet and file operations need no migration."
  Findings: ""
id_source: "generated"
---
## Summary

Connect Calc Sort Lists options and native AutoFill list usage

Connect the original Sort Lists options page, configurable case-sensitive list ownership, copying lists from marked cells and the AutoFill consumer.

## Scope

Connect the original Calc Sort Lists option page and ScUserList/ScUserListData owners, including default locale lists, user edits, copied rows or columns, lifecycle and persistence. Use original case prioritization and cyclic sequences in Fill Series AutoFill. Preserve existing file and recovery behavior.

## Plan

Trace pinned ScUserList, app config and ScTpUserLists with the local and pinned graphs. Reuse the existing Calc options workspace and real range and cell-string owners. Bind the consuming AutoFill analyzer, then port tdf79983 and focused list editing, ordering and preferences cases.

## Verify Steps

1. Run targeted tests for Sort Lists editing, cancellation, persistence, copied lists, exact-case matching and AutoFill/undo. 2. Rerun affected Calc options, locale, Fill Series and directional fill suites. 3. Verify typecheck, scoped lint, Prettier, JSDoc, Calc resources, dependencies, file size, provenance and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

Revert the task implementation commit to remove the Sort Lists option page and restore default locale AutoFill. Existing Calc sheet and file operations need no migration.

## Findings
