---
id: "202612220915-XAYM6V"
title: "Audit Calc keyboard selection of whole rows and columns"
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
  updated_at: "2026-12-22T09:15:32.312Z"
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
    body: "Start: compare Calc selection anchors and movement after whole row and column commands with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T09:15:32.673Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Calc selection anchors and movement after whole row and column commands with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T09:15:32.673Z"
doc_updated_by: "CODER"
description: "Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells."
sections:
  Summary: |-
    Audit Calc keyboard selection of whole rows and columns

    Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells.
  Scope: |-
    - In scope: Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells.
    - Out of scope: unrelated refactors not required for "Audit Calc keyboard selection of whole rows and columns".
  Plan: "Compare whole row and column selection and subsequent cursor travel with LibreOffice, reproduce mismatches and correct existing Calc routes. Retain dialog and file behavior. Verify with targeted checks."
  Verify Steps: "Trace Calc keyboard and row/column selection in upstream. Run targeted Calc selection tests and Chrome checks, typecheck, scoped lint and whitespace."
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

Audit Calc keyboard selection of whole rows and columns

Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells.

## Scope

- In scope: Compare selection shortcuts, anchor and cursor, and subsequent keyboard range changes with upstream Calc including hidden and merged cells.
- Out of scope: unrelated refactors not required for "Audit Calc keyboard selection of whole rows and columns".

## Plan

Compare whole row and column selection and subsequent cursor travel with LibreOffice, reproduce mismatches and correct existing Calc routes. Retain dialog and file behavior. Verify with targeted checks.

## Verify Steps

Trace Calc keyboard and row/column selection in upstream. Run targeted Calc selection tests and Chrome checks, typecheck, scoped lint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
