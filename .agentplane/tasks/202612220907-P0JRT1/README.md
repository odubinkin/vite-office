---
id: "202612220907-P0JRT1"
title: "Audit Calc cursor and range travel across hidden and merged cells"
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
  updated_at: "2026-12-22T09:07:43.107Z"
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
    body: "Start: compare Calc cursor and selection travel over hidden and merged cells with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T09:07:43.468Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc cursor and selection travel over hidden and merged cells with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T09:07:43.468Z"
doc_updated_by: "CODER"
description: "Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells."
sections:
  Summary: |-
    Audit Calc cursor and range travel across hidden and merged cells

    Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells.
  Scope: |-
    - In scope: Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor and range travel across hidden and merged cells".
  Plan: "Compare cursor and range movement over hidden and merged cells with upstream Calc. Reproduce mismatches, repair connected navigation and validate in focused tests. Preserve dialog and file behavior."
  Verify Steps: "Trace native Calc movement routes. Run targeted Calc cursor and selection tests, Chrome checks, types, scoped lint and whitespace."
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

Audit Calc cursor and range travel across hidden and merged cells

Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells.

## Scope

- In scope: Match existing arrow and selection navigation against the native Calc view for hidden columns, rows and merged cells.
- Out of scope: unrelated refactors not required for "Audit Calc cursor and range travel across hidden and merged cells".

## Plan

Compare cursor and range movement over hidden and merged cells with upstream Calc. Reproduce mismatches, repair connected navigation and validate in focused tests. Preserve dialog and file behavior.

## Verify Steps

Trace native Calc movement routes. Run targeted Calc cursor and selection tests, Chrome checks, types, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
