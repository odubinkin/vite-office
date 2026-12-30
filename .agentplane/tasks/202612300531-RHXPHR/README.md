---
id: "202612300531-RHXPHR"
title: "Align Calc iteration threshold validation and correction in Options"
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
  updated_at: "2026-12-30T05:32:47.604Z"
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
    body: "Start: align Calc iteration increment validation, modal warning and return to the invalid minimum change field with native behavior."
events:
  -
    type: "status"
    at: "2026-12-30T05:32:47.979Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align Calc iteration increment validation, modal warning and return to the invalid minimum change field with native behavior."
doc_version: 3
doc_updated_at: "2026-12-30T05:32:47.979Z"
doc_updated_by: "CODER"
description: "Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission."
sections:
  Summary: |-
    Align Calc iteration threshold validation and correction in Options

    Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission.
  Scope: |-
    - In scope: Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission.
    - Out of scope: unrelated refactors not required for "Align Calc iteration threshold validation and correction in Options".
  Plan: "1. CODER compare the native positive increment check and warning focus. 2. Preserve typed input, validate with RTL and locale separators and reuse the shared warning on page changes and submission. 3. Verify correction, cancellation and accepted values in focused tests."
  Verify Steps: "Compare pinned ScDoubleField, Calc options and locale parsing. Test invalid and valid drafts through targeted Calc options tests, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc iteration threshold validation and correction in Options

Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission.

## Scope

- In scope: Check the connected minimum change field against pinned Calc validation and restore native correction behavior on page changes and submission.
- Out of scope: unrelated refactors not required for "Align Calc iteration threshold validation and correction in Options".

## Plan

1. CODER compare the native positive increment check and warning focus. 2. Preserve typed input, validate with RTL and locale separators and reuse the shared warning on page changes and submission. 3. Verify correction, cancellation and accepted values in focused tests.

## Verify Steps

Compare pinned ScDoubleField, Calc options and locale parsing. Test invalid and valid drafts through targeted Calc options tests, Chrome options and view scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
