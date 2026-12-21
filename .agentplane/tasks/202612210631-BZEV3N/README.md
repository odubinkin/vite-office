---
id: "202612210631-BZEV3N"
title: "Align Writer cursor travel across table frames and cell selections"
status: "DOING"
priority: "high"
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
  updated_at: "2026-12-21T06:31:34.315Z"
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
    body: "Start: Verify native frame transitions and selection admission in existing Writer table interactions."
events:
  -
    type: "status"
    at: "2026-12-21T06:31:34.722Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify native frame transitions and selection admission in existing Writer table interactions."
doc_version: 3
doc_updated_at: "2026-12-21T06:31:34.722Z"
doc_updated_by: "CODER"
description: "Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths."
sections:
  Summary: |-
    Align Writer cursor travel across table frames and cell selections

    Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths.
  Scope: |-
    - In scope: Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths.
    - Out of scope: unrelated refactors not required for "Align Writer cursor travel across table frames and cell selections".
  Plan: "Compare mounted table geometry and editing admission with upstream, fix frame transitions and protect cell selection semantics, and verify production interaction without adding commands."
  Verify Steps: |-
    1. Trace source behavior in the vendored Writer layout and cursor code.
    2. Run focused Writer Vitest and Chromium tests for cell traversal, selection and protected content, checking actual node destinations and edit effects.
    3. Check office types, lint changed files and run git diff --check.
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

Align Writer cursor travel across table frames and cell selections

Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths.

## Scope

- In scope: Check connected directional navigation across adjacent, nested, merged, protected and multi-paragraph Writer cells against native cursor handling. Correct verified discrepancies and exercise real editing paths.
- Out of scope: unrelated refactors not required for "Align Writer cursor travel across table frames and cell selections".

## Plan

Compare mounted table geometry and editing admission with upstream, fix frame transitions and protect cell selection semantics, and verify production interaction without adding commands.

## Verify Steps

1. Trace source behavior in the vendored Writer layout and cursor code.
2. Run focused Writer Vitest and Chromium tests for cell traversal, selection and protected content, checking actual node destinations and edit effects.
3. Check office types, lint changed files and run git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
