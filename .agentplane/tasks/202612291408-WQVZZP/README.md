---
id: "202612291408-WQVZZP"
title: "Audit Calc cursor travel across merged and hidden cells"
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
  updated_at: "2026-12-29T14:08:59.269Z"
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
    body: "Start: Verify existing Calc cursor behavior around merged and hidden cells against ScTabView."
events:
  -
    type: "status"
    at: "2026-12-29T14:08:59.626Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify existing Calc cursor behavior around merged and hidden cells against ScTabView."
doc_version: 3
doc_updated_at: "2026-12-29T14:08:59.626Z"
doc_updated_by: "CODER"
description: "Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions."
sections:
  Summary: |-
    Audit Calc cursor travel across merged and hidden cells

    Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions.
  Scope: |-
    - In scope: Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions.
    - Out of scope: unrelated refactors not required for "Audit Calc cursor travel across merged and hidden cells".
  Plan: "Trace cursor movement through browser commands and ScTabView. Compare merged and hidden cell behavior against pinned Calc, add regression cases and fix confirmed mismatches. Run targeted checks."
  Verify Steps: |-
    1. Compare movement with pinned ScTabView source.
    2. Run targeted Calc navigation and selection regressions.
    3. Check changed files with ESLint, Prettier and git diff --check.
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

Audit Calc cursor travel across merged and hidden cells

Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions.

## Scope

- In scope: Compare existing Calc keyboard movement across merged cells and hidden rows or columns with pinned LibreOffice, correct confirmed differences and cover them with focused regressions.
- Out of scope: unrelated refactors not required for "Audit Calc cursor travel across merged and hidden cells".

## Plan

Trace cursor movement through browser commands and ScTabView. Compare merged and hidden cell behavior against pinned Calc, add regression cases and fix confirmed mismatches. Run targeted checks.

## Verify Steps

1. Compare movement with pinned ScTabView source.
2. Run targeted Calc navigation and selection regressions.
3. Check changed files with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
