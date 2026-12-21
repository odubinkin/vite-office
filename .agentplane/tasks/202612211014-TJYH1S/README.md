---
id: "202612211014-TJYH1S"
title: "Align Calc keyboard navigation across merged and hidden cells"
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
  updated_at: "2026-12-21T10:15:10.567Z"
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
    body: "Start: trace existing Calc arrow and selection paths across merged cells and hidden lines."
events:
  -
    type: "status"
    at: "2026-12-21T10:15:10.929Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: trace existing Calc arrow and selection paths across merged cells and hidden lines."
doc_version: 3
doc_updated_at: "2026-12-21T10:15:10.929Z"
doc_updated_by: "CODER"
description: "Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests."
sections:
  Summary: |-
    Align Calc keyboard navigation across merged and hidden cells

    Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests.
  Scope: |-
    - In scope: Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests.
    - Out of scope: unrelated refactors not required for "Align Calc keyboard navigation across merged and hidden cells".
  Plan: "Trace native and browser movement over merged areas and hidden lines. Test entry, exit, axis changes and selection. Correct existing cursor paths and validate with focused tests."
  Verify Steps: "Inspect native cursor handling. Run targeted Calc cursor and selection unit tests and focused browser navigation checks. Verify scoped ESLint, office types and diff whitespace."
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

Align Calc keyboard navigation across merged and hidden cells

Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests.

## Scope

- In scope: Compare the existing arrow and selection paths to pinned Calc cursor handling, reproduce and correct discrepancies for merged and hidden cells, and verify with focused tests.
- Out of scope: unrelated refactors not required for "Align Calc keyboard navigation across merged and hidden cells".

## Plan

Trace native and browser movement over merged areas and hidden lines. Test entry, exit, axis changes and selection. Correct existing cursor paths and validate with focused tests.

## Verify Steps

Inspect native cursor handling. Run targeted Calc cursor and selection unit tests and focused browser navigation checks. Verify scoped ESLint, office types and diff whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
