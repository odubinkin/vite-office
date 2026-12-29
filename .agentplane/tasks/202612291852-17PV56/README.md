---
id: "202612291852-17PV56"
title: "Match shared number format code editing and error handling"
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
  updated_at: "2026-12-29T18:53:13.925Z"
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
    body: "Start: Forward native syntax positions to the shared editor. Preserve unrelated Calc changes when a malformed number format is ignored. Verify Add, correction, OK and cancellation in the connected dialogs."
events:
  -
    type: "status"
    at: "2026-12-29T18:53:14.285Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Forward native syntax positions to the shared editor. Preserve unrelated Calc changes when a malformed number format is ignored. Verify Add, correction, OK and cancellation in the connected dialogs."
doc_version: 3
doc_updated_at: "2026-12-29T18:53:14.285Z"
doc_updated_by: "CODER"
description: "Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks."
sections:
  Summary: |-
    Match shared number format code editing and error handling

    Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks.
  Scope: |-
    - In scope: Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks.
    - Out of scope: unrelated refactors not required for "Match shared number format code editing and error handling".
  Plan: "Forward native syntax positions to the shared editor. Preserve unrelated Calc changes when a malformed number format is ignored. Verify Add, correction, OK and cancellation in the connected dialogs."
  Verify Steps: "Compare pinned AddFormat and FillItemSet paths. Verify syntax error selection and preservation of unrelated formats in targeted Calc and Writer tests and Chrome. Run scoped TypeScript, ESLint, Prettier and git diff --check."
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

Match shared number format code editing and error handling

Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks.

## Scope

- In scope: Compare connected Writer and Calc Numbers page editing, Add and acceptance with pinned CUI. Fix confirmed interaction mismatches and add focused regression checks.
- Out of scope: unrelated refactors not required for "Match shared number format code editing and error handling".

## Plan

Forward native syntax positions to the shared editor. Preserve unrelated Calc changes when a malformed number format is ignored. Verify Add, correction, OK and cancellation in the connected dialogs.

## Verify Steps

Compare pinned AddFormat and FillItemSet paths. Verify syntax error selection and preservation of unrelated formats in targeted Calc and Writer tests and Chrome. Run scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
