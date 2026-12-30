---
id: "202612300153-VFP9QM"
title: "Align Writer multi-match search and replacement viewport with active selection"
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
  updated_at: "2026-12-30T01:54:03.443Z"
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
    body: "Start: Verify Writer multi-match search and replacement focus and scrolling."
events:
  -
    type: "status"
    at: "2026-12-30T01:54:03.801Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Verify Writer multi-match search and replacement focus and scrolling."
doc_version: 3
doc_updated_at: "2026-12-30T01:54:03.801Z"
doc_updated_by: "CODER"
description: "Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior."
sections:
  Summary: |-
    Align Writer multi-match search and replacement viewport with active selection

    Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior.
  Scope: |-
    - In scope: Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior.
    - Out of scope: unrelated refactors not required for "Align Writer multi-match search and replacement viewport with active selection".
  Plan: "Trace Find All primary selection and replacement follow-up through Writer search state, highlights and viewport. Reproduce discrepancies on distant matches and verify direction, focus and scroll after fixes."
  Verify Steps: "Compare pinned Writer search and cursor sources. Run targeted Writer search tests and multi-page Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Writer multi-match search and replacement viewport with active selection

Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior.

## Scope

- In scope: Compare Writer search and replace selection order, focus and viewport across pages with pinned Writer. Fix verified discrepancies and cover browser behavior.
- Out of scope: unrelated refactors not required for "Align Writer multi-match search and replacement viewport with active selection".

## Plan

Trace Find All primary selection and replacement follow-up through Writer search state, highlights and viewport. Reproduce discrepancies on distant matches and verify direction, focus and scroll after fixes.

## Verify Steps

Compare pinned Writer search and cursor sources. Run targeted Writer search tests and multi-page Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
