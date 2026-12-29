---
id: "202612292111-226EFA"
title: "Align shared character dialog navigation and compact layout"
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
  updated_at: "2026-12-29T21:12:04.137Z"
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
    body: "Start: Check search focus, glyph visibility and existing fields on compact layouts in the shared picker. Correct confirmed navigation and acceptance discrepancies without adding controls and cover them with regressions."
events:
  -
    type: "status"
    at: "2026-12-29T21:12:04.493Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check search focus, glyph visibility and existing fields on compact layouts in the shared picker. Correct confirmed navigation and acceptance discrepancies without adding controls and cover them with regressions."
doc_version: 3
doc_updated_at: "2026-12-29T21:12:04.493Z"
doc_updated_by: "CODER"
description: "Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies."
sections:
  Summary: |-
    Align shared character dialog navigation and compact layout

    Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies.
  Scope: |-
    - In scope: Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies.
    - Out of scope: unrelated refactors not required for "Align shared character dialog navigation and compact layout".
  Plan: "Check search focus, glyph visibility and existing fields on compact layouts in the shared picker. Correct confirmed navigation and acceptance discrepancies without adding controls and cover them with regressions."
  Verify Steps: "Compare pinned cuicharmap.cxx and charmap.cxx. Run Calc and Writer targeted character unit tests, Chrome character search and navigation checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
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

Align shared character dialog navigation and compact layout

Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies.

## Scope

- In scope: Audit the existing special character dialog grid, search and field focus against pinned behavior, fixing confirmed interaction and compact layout discrepancies.
- Out of scope: unrelated refactors not required for "Align shared character dialog navigation and compact layout".

## Plan

Check search focus, glyph visibility and existing fields on compact layouts in the shared picker. Correct confirmed navigation and acceptance discrepancies without adding controls and cover them with regressions.

## Verify Steps

Compare pinned cuicharmap.cxx and charmap.cxx. Run Calc and Writer targeted character unit tests, Chrome character search and navigation checks, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
