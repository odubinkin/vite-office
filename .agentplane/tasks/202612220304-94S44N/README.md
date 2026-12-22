---
id: "202612220304-94S44N"
title: "Audit Writer vertical table selection and scrolling"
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
  updated_at: "2026-12-22T03:04:11.708Z"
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
    body: "Start: inspect Writer vertical table selection, uneven cell travel and scrolling."
events:
  -
    type: "status"
    at: "2026-12-22T03:04:12.071Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer vertical table selection, uneven cell travel and scrolling."
doc_version: 3
doc_updated_at: "2026-12-22T03:04:12.071Z"
doc_updated_by: "CODER"
description: "Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior."
sections:
  Summary: |-
    Audit Writer vertical table selection and scrolling

    Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior.
  Scope: |-
    - In scope: Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior.
    - Out of scope: unrelated refactors not required for "Audit Writer vertical table selection and scrolling".
  Plan: "Check Writer vertical table selection, uneven cell travel and scrolling against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwCursor::UpDown and table cursor travel. Run targeted Writer unit and Chrome table navigation checks. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer vertical table selection and scrolling

Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior.

## Scope

- In scope: Compare connected Shift Up and Down travel across uneven Writer table cells with upstream, including cursor reveal. Preserve dialog and file behavior.
- Out of scope: unrelated refactors not required for "Audit Writer vertical table selection and scrolling".

## Plan

Check Writer vertical table selection, uneven cell travel and scrolling against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwCursor::UpDown and table cursor travel. Run targeted Writer unit and Chrome table navigation checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
