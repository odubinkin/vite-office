---
id: "202612292318-N5KXPE"
title: "Align Calc character travel after text selection"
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
  updated_at: "2026-12-29T23:19:00.540Z"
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
    body: "Start: Reproduce Calc character travel after selection in both edit surfaces."
events:
  -
    type: "status"
    at: "2026-12-29T23:19:00.898Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc character travel after selection in both edit surfaces."
doc_version: 3
doc_updated_at: "2026-12-29T23:19:00.898Z"
doc_updated_by: "CODER"
description: "Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries."
sections:
  Summary: |-
    Align Calc character travel after text selection

    Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries.
  Scope: |-
    - In scope: Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries.
    - Out of scope: unrelated refactors not required for "Align Calc character travel after text selection".
  Plan: "Compare existing Calc draft character travel after selection with pinned ImpEditEngine. Preserve the moving endpoint across selection direction, grapheme and paragraph boundaries. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine character movement. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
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

Align Calc character travel after text selection

Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries.

## Scope

- In scope: Compare existing inline arrows after forward and reverse selection in Calc cell and input line editors with EditEngine, fix mismatches and verify paragraph and grapheme boundaries.
- Out of scope: unrelated refactors not required for "Align Calc character travel after text selection".

## Plan

Compare existing Calc draft character travel after selection with pinned ImpEditEngine. Preserve the moving endpoint across selection direction, grapheme and paragraph boundaries. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine character movement. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
