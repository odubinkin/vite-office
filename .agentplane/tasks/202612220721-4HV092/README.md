---
id: "202612220721-4HV092"
title: "Audit Writer viewport after inline and border formatting"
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
  updated_at: "2026-12-22T07:21:20.568Z"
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
    body: "Start: compare Writer inline formatting and borders with upstream cursor updates."
events:
  -
    type: "status"
    at: "2026-12-22T07:21:20.929Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare Writer inline formatting and borders with upstream cursor updates."
doc_version: 3
doc_updated_at: "2026-12-22T07:21:20.929Z"
doc_updated_by: "CODER"
description: "Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies."
sections:
  Summary: |-
    Audit Writer viewport after inline and border formatting

    Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies.
  Scope: |-
    - In scope: Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport after inline and border formatting".
  Plan: "Compare connected inline and table border formatting and cursor reveal with upstream. Reproduce stationary text or table selection mismatches on later pages, fix and verify. Preserve passive scrolling, dialog and file behavior."
  Verify Steps: "Trace upstream cursor updates for inline and table border commands. Run focused later-page formatting and history Chrome regressions, relevant Writer tests, scoped lint, types and whitespace."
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

Audit Writer viewport after inline and border formatting

Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies.

## Scope

- In scope: Compare connected Writer formatting with upstream cursor reveal for stationary text and table selections and fix confirmed discrepancies.
- Out of scope: unrelated refactors not required for "Audit Writer viewport after inline and border formatting".

## Plan

Compare connected inline and table border formatting and cursor reveal with upstream. Reproduce stationary text or table selection mismatches on later pages, fix and verify. Preserve passive scrolling, dialog and file behavior.

## Verify Steps

Trace upstream cursor updates for inline and table border commands. Run focused later-page formatting and history Chrome regressions, relevant Writer tests, scoped lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
