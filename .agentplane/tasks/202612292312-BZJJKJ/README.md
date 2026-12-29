---
id: "202612292312-BZJJKJ"
title: "Align Calc paragraph arrow travel with EditEngine"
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
  updated_at: "2026-12-29T23:12:49.469Z"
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
    body: "Start: Reproduce Calc paragraph navigation in both edit surfaces."
events:
  -
    type: "status"
    at: "2026-12-29T23:12:49.825Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc paragraph navigation in both edit surfaces."
doc_version: 3
doc_updated_at: "2026-12-29T23:12:49.825Z"
doc_updated_by: "CODER"
description: "Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences."
sections:
  Summary: |-
    Align Calc paragraph arrow travel with EditEngine

    Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences.
  Scope: |-
    - In scope: Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences.
    - Out of scope: unrelated refactors not required for "Align Calc paragraph arrow travel with EditEngine".
  Plan: "Compare existing Calc draft paragraph arrows and selection with pinned ImpEditEngine. Check visual line limits, physical column retention and modifier handling. Fix confirmed mismatches. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine line movement. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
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

Align Calc paragraph arrow travel with EditEngine

Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences.

## Scope

- In scope: Audit existing Calc paragraph movement and selection in both the input line and cell editor against pinned EditEngine and fix verified differences.
- Out of scope: unrelated refactors not required for "Align Calc paragraph arrow travel with EditEngine".

## Plan

Compare existing Calc draft paragraph arrows and selection with pinned ImpEditEngine. Check visual line limits, physical column retention and modifier handling. Fix confirmed mismatches. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine line movement. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
