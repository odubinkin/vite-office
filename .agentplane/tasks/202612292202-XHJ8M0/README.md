---
id: "202612292202-XHJ8M0"
title: "Audit Calc travel within marked cell ranges"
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
  updated_at: "2026-12-29T22:02:27.165Z"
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
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
events:
  -
    type: "status"
    at: "2026-12-29T22:02:27.527Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
doc_version: 3
doc_updated_at: "2026-12-29T22:02:27.527Z"
doc_updated_by: "CODER"
description: "Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage."
sections:
  Summary: |-
    Audit Calc travel within marked cell ranges

    Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage.
  Scope: |-
    - In scope: Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage.
    - Out of scope: unrelated refactors not required for "Audit Calc travel within marked cell ranges".
  Plan: "Compare navigation and selection against pinned ScTabView. Reproduce differences in the Calc navigation. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc navigation unit tests and Calc navigation Chrome scenarios, scoped ESLint, Prettier and git diff --check."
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

Audit Calc travel within marked cell ranges

Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage.

## Scope

- In scope: Compare connected Calc Tab, Enter and arrow movement against pinned ScTabView and document traversal, fix verified discrepancies and add focused regression coverage.
- Out of scope: unrelated refactors not required for "Audit Calc travel within marked cell ranges".

## Plan

Compare navigation and selection against pinned ScTabView. Reproduce differences in the Calc navigation. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc navigation unit tests and Calc navigation Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
