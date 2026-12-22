---
id: "202612221002-JQ13SP"
title: "Audit Writer viewport recovery in long table edits"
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
  updated_at: "2026-12-22T10:03:03.237Z"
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
    body: "Start: compare Writer cursor reveal during long table editing and history."
events:
  -
    type: "status"
    at: "2026-12-22T10:03:03.594Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer cursor reveal during long table editing and history."
doc_version: 3
doc_updated_at: "2026-12-22T10:03:03.594Z"
doc_updated_by: "CODER"
description: "Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths."
sections:
  Summary: |-
    Audit Writer viewport recovery in long table edits

    Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths.
  Scope: |-
    - In scope: Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport recovery in long table edits".
  Plan: "Compare Writer viewport recovery for edits and undo in long table paragraphs with upstream. Reproduce mismatches and fix connected behavior. Preserve existing file and dialog behavior."
  Verify Steps: "Trace native cursor visibility and viewport paths. Run targeted Writer tests and Chrome editing scenarios, scoped lint, types and whitespace."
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

Audit Writer viewport recovery in long table edits

Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths.

## Scope

- In scope: Compare cursor reveal in long table paragraphs during editing and history with Writer upstream and correct connected paths.
- Out of scope: unrelated refactors not required for "Audit Writer viewport recovery in long table edits".

## Plan

Compare Writer viewport recovery for edits and undo in long table paragraphs with upstream. Reproduce mismatches and fix connected behavior. Preserve existing file and dialog behavior.

## Verify Steps

Trace native cursor visibility and viewport paths. Run targeted Writer tests and Chrome editing scenarios, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
