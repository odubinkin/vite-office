---
id: "202612211825-BXTMKG"
title: "Audit Writer table cursor travel across inner and outer cells"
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
  updated_at: "2026-12-21T18:25:43.814Z"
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
    body: "Start: inspect Writer cursor travel and selection across inner and outer table cells."
events:
  -
    type: "status"
    at: "2026-12-21T18:25:44.175Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer cursor travel and selection across inner and outer table cells."
doc_version: 3
doc_updated_at: "2026-12-21T18:25:44.175Z"
doc_updated_by: "CODER"
description: "Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands."
sections:
  Summary: |-
    Audit Writer table cursor travel across inner and outer cells

    Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands.
  Scope: |-
    - In scope: Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands.
    - Out of scope: unrelated refactors not required for "Audit Writer table cursor travel across inner and outer cells".
  Plan: "Check Writer cursor travel and selection across inner and outer table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace Writer SwCursorShell table traversal and nested section handling. Run targeted Writer table cursor unit and browser tests. Run scoped lint, typecheck and whitespace validation."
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

Audit Writer table cursor travel across inner and outer cells

Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands.

## Scope

- In scope: Check how existing Writer UI routes imported nested table content, keyboard navigation and selection. Align connected table cursor and document boundary behavior with upstream without adding new commands.
- Out of scope: unrelated refactors not required for "Audit Writer table cursor travel across inner and outer cells".

## Plan

Check Writer cursor travel and selection across inner and outer table cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace Writer SwCursorShell table traversal and nested section handling. Run targeted Writer table cursor unit and browser tests. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
