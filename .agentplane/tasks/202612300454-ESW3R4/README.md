---
id: "202612300454-ESW3R4"
title: "Align Calc filtered selection formatting state with GetTextAttrState"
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
  updated_at: "2026-12-30T04:54:45.731Z"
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
    body: "Start: Check Calc formatting states for filtered ranges."
events:
  -
    type: "status"
    at: "2026-12-30T04:54:46.103Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc formatting states for filtered ranges."
doc_version: 3
doc_updated_at: "2026-12-30T04:54:46.103Z"
doc_updated_by: "CODER"
description: "Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks."
sections:
  Summary: |-
    Align Calc filtered selection formatting state with GetTextAttrState

    Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks.
  Scope: |-
    - In scope: Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks.
    - Out of scope: unrelated refactors not required for "Align Calc filtered selection formatting state with GetTextAttrState".
  Plan: "Compare native filtered GetTextAttrState queries and execution. Correct affected whole-cell formatting checks on working marks, guard large selections and test filtering versus manual hiding, history and mark preservation."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc filtering and formatting tests, Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc filtered selection formatting state with GetTextAttrState

Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks.

## Scope

- In scope: Correct connected character and alignment checks across filtered selections. Preserve native execution and unrelated attribute state and verify real formatting, history and marks.
- Out of scope: unrelated refactors not required for "Align Calc filtered selection formatting state with GetTextAttrState".

## Plan

Compare native filtered GetTextAttrState queries and execution. Correct affected whole-cell formatting checks on working marks, guard large selections and test filtering versus manual hiding, history and mark preservation.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc filtering and formatting tests, Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
