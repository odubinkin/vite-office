---
id: "202701011352-Q0NH4Z"
title: "Audit Calc arrow movement after mouse range selection"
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
  updated_at: "2027-01-01T13:52:44.065Z"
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
    body: "Start: Verify active cell, marks and range edges after mouse and keyboard interaction, correct demonstrated differences and validate targeted cases."
events:
  -
    type: "status"
    at: "2027-01-01T13:52:44.431Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify active cell, marks and range edges after mouse and keyboard interaction, correct demonstrated differences and validate targeted cases."
doc_version: 3
doc_updated_at: "2027-01-01T13:52:44.431Z"
doc_updated_by: "CODER"
description: "Verify existing mouse-selected Calc range navigation with plain and Shift arrows against pinned source. Correct demonstrated differences with focused browser tests."
sections:
  Summary: |-
    Audit Calc arrow movement after mouse range selection

    Verify existing mouse-selected Calc range navigation with plain and Shift arrows against pinned source. Correct demonstrated differences with focused browser tests.
  Scope: "Existing Calc mouse selection followed by plain and Shift arrows, including reverse drag and leading edges."
  Plan: "Verify active cell, marks and range edges after mouse and keyboard interaction, correct demonstrated differences and validate targeted cases."
  Verify Steps: "Check native select.cxx, MoveCursorRel and ExpandBlock. Target Calc Chrome, unit tests, Vite, scoped TypeScript, lint, format and diff checks."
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

Audit Calc arrow movement after mouse range selection

Verify existing mouse-selected Calc range navigation with plain and Shift arrows against pinned source. Correct demonstrated differences with focused browser tests.

## Scope

Existing Calc mouse selection followed by plain and Shift arrows, including reverse drag and leading edges.

## Plan

Verify active cell, marks and range edges after mouse and keyboard interaction, correct demonstrated differences and validate targeted cases.

## Verify Steps

Check native select.cxx, MoveCursorRel and ExpandBlock. Target Calc Chrome, unit tests, Vite, scoped TypeScript, lint, format and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
