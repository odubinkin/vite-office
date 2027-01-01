---
id: "202701011437-GB6GHG"
title: "Audit Writer vertical travel through multiline table cells"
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
  updated_at: "2027-01-01T14:37:35.161Z"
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
    body: "Start: Trace vertical movement in existing table cells. Reproduce differences, correct cursor behavior and verify navigation and scroll retention with targeted tests."
events:
  -
    type: "status"
    at: "2027-01-01T14:37:35.588Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Trace vertical movement in existing table cells. Reproduce differences, correct cursor behavior and verify navigation and scroll retention with targeted tests."
doc_version: 3
doc_updated_at: "2027-01-01T14:37:35.588Z"
doc_updated_by: "CODER"
description: "Compare existing Writer table arrow navigation, caret geometry and viewport retention with pinned native behavior. Fix confirmed discrepancies without extending the UI."
sections:
  Summary: |-
    Audit Writer vertical travel through multiline table cells

    Compare existing Writer table arrow navigation, caret geometry and viewport retention with pinned native behavior. Fix confirmed discrepancies without extending the UI.
  Scope: "Existing Writer table vertical cursor travel and retained position across multiline and neighboring cells. No new commands or dialog changes."
  Plan: "Trace vertical movement in existing table cells. Reproduce differences, correct cursor behavior and verify navigation and scroll retention with targeted tests."
  Verify Steps: "Check pinned Writer cursor sources. Run focused Writer browser and unit scenarios, scoped TS, lint, formatting, build and diff checks."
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

Audit Writer vertical travel through multiline table cells

Compare existing Writer table arrow navigation, caret geometry and viewport retention with pinned native behavior. Fix confirmed discrepancies without extending the UI.

## Scope

Existing Writer table vertical cursor travel and retained position across multiline and neighboring cells. No new commands or dialog changes.

## Plan

Trace vertical movement in existing table cells. Reproduce differences, correct cursor behavior and verify navigation and scroll retention with targeted tests.

## Verify Steps

Check pinned Writer cursor sources. Run focused Writer browser and unit scenarios, scoped TS, lint, formatting, build and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
