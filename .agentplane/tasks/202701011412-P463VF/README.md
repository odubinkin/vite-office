---
id: "202701011412-P463VF"
title: "Audit Calc header context menus during cell input"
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
  updated_at: "2027-01-01T14:13:24.928Z"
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
    body: "Start: Reproduce right-click targeting on scrolled axes, align header menu selection and cursor with native MarkRange and verify subsequent travel and edit commitment."
events:
  -
    type: "status"
    at: "2027-01-01T14:13:25.291Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce right-click targeting on scrolled axes, align header menu selection and cursor with native MarkRange and verify subsequent travel and edit commitment."
doc_version: 3
doc_updated_at: "2027-01-01T14:13:25.291Z"
doc_updated_by: "CODER"
description: "Compare existing row and column header context menus during editing with pinned header control. Correct proven selection and edit lifetime differences."
sections:
  Summary: |-
    Audit Calc header context menus during cell input

    Compare existing row and column header context menus during editing with pinned header control. Correct proven selection and edit lifetime differences.
  Scope: "Calc row and column header context selection, including edits, retained marks and scrolled axes."
  Plan: "Reproduce right-click targeting on scrolled axes, align header menu selection and cursor with native MarkRange and verify subsequent travel and edit commitment."
  Verify Steps: "Check pinned ScHeaderControl::Command, MarkRange and selection handling. Focused Calc Chrome and unit tests, scoped TypeScript, lint, formatting, build and diff checks."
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

Audit Calc header context menus during cell input

Compare existing row and column header context menus during editing with pinned header control. Correct proven selection and edit lifetime differences.

## Scope

Calc row and column header context selection, including edits, retained marks and scrolled axes.

## Plan

Reproduce right-click targeting on scrolled axes, align header menu selection and cursor with native MarkRange and verify subsequent travel and edit commitment.

## Verify Steps

Check pinned ScHeaderControl::Command, MarkRange and selection handling. Focused Calc Chrome and unit tests, scoped TypeScript, lint, formatting, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
