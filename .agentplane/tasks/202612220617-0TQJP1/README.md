---
id: "202612220617-0TQJP1"
title: "Check Calc edit growth and caret scrolling in split and frozen panes"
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
  updated_at: "2026-12-22T06:17:38.529Z"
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
    body: "Start: compare Calc pane editing with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T06:17:38.893Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc pane editing with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T06:17:38.893Z"
doc_updated_by: "CODER"
description: "Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies."
sections:
  Summary: |-
    Check Calc edit growth and caret scrolling in split and frozen panes

    Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies.
  Scope: |-
    - In scope: Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies.
    - Out of scope: unrelated refactors not required for "Check Calc edit growth and caret scrolling in split and frozen panes".
  Plan: "Compare live edit bounds and caret scrolling with upstream in frozen and split panes. Reproduce, fix connected editor mismatches and run focused checks. Preserve dialogs and file behavior."
  Verify Steps: "Trace EditGrowY and scrolling. Run focused Chrome split and frozen pane cases, targeted Calc input tests, lint, types and whitespace."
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

Check Calc edit growth and caret scrolling in split and frozen panes

Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies.

## Scope

- In scope: Compare live editor bounds and caret visibility with upstream in connected Calc panes and correct verified discrepancies.
- Out of scope: unrelated refactors not required for "Check Calc edit growth and caret scrolling in split and frozen panes".

## Plan

Compare live edit bounds and caret scrolling with upstream in frozen and split panes. Reproduce, fix connected editor mismatches and run focused checks. Preserve dialogs and file behavior.

## Verify Steps

Trace EditGrowY and scrolling. Run focused Chrome split and frozen pane cases, targeted Calc input tests, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
