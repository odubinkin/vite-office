---
id: "202612211026-DBHY9R"
title: "Align Writer Home and End travel in tables with upstream"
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
  updated_at: "2026-12-21T10:26:43.958Z"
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
    body: "Start: audit Writer boundary navigation in table cells and verify the existing shortcuts."
events:
  -
    type: "status"
    at: "2026-12-21T10:26:44.364Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: audit Writer boundary navigation in table cells and verify the existing shortcuts."
doc_version: 3
doc_updated_at: "2026-12-21T10:26:44.364Z"
doc_updated_by: "CODER"
description: "Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs."
sections:
  Summary: |-
    Align Writer Home and End travel in tables with upstream

    Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs.
  Scope: |-
    - In scope: Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs.
    - Out of scope: unrelated refactors not required for "Align Writer Home and End travel in tables with upstream".
  Plan: "Trace existing Writer line and document boundary shortcuts through table cells, compare with pinned native owners, regression-test and correct mismatches in movement or selection. Exclude dialogs, file workflow, new commands and full test runs."
  Verify Steps: "Inspect native Writer cursor owners. Run focused Writer navigation tests and Chrome checks for table boundaries. Check types, scoped ESLint and whitespace."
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

Align Writer Home and End travel in tables with upstream

Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs.

## Scope

- In scope: Audit existing document and line boundary shortcuts in Writer table cells against the pinned native handlers. Correct navigation and selection discrepancies without adding commands or touching dialogs.
- Out of scope: unrelated refactors not required for "Align Writer Home and End travel in tables with upstream".

## Plan

Trace existing Writer line and document boundary shortcuts through table cells, compare with pinned native owners, regression-test and correct mismatches in movement or selection. Exclude dialogs, file workflow, new commands and full test runs.

## Verify Steps

Inspect native Writer cursor owners. Run focused Writer navigation tests and Chrome checks for table boundaries. Check types, scoped ESLint and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
