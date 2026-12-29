---
id: "202612292325-SEGESQ"
title: "Align Calc visual line boundary navigation"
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
  updated_at: "2026-12-29T23:25:22.446Z"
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
    body: "Start: Reproduce Calc line start and end navigation in both edit surfaces."
events:
  -
    type: "status"
    at: "2026-12-29T23:25:22.806Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce Calc line start and end navigation in both edit surfaces."
doc_version: 3
doc_updated_at: "2026-12-29T23:25:22.806Z"
doc_updated_by: "CODER"
description: "Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests."
sections:
  Summary: |-
    Align Calc visual line boundary navigation

    Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests.
  Scope: |-
    - In scope: Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests.
    - Out of scope: unrelated refactors not required for "Align Calc visual line boundary navigation".
  Plan: "Compare existing Calc draft Home and End commands with pinned ImpEditEngine. Reproduce and correct line boundaries with automatic wrapping and explicit paragraphs. Preserve grid and IME handling. Cover cell and formula-line edits."
  Verify Steps: "Inspect pinned EditEngine line boundaries. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check."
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

Align Calc visual line boundary navigation

Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests.

## Scope

- In scope: Review existing Calc Home and End navigation and selection across line wraps and paragraphs in cell and formula bar against pinned EditEngine. Fix confirmed mismatches with targeted tests.
- Out of scope: unrelated refactors not required for "Align Calc visual line boundary navigation".

## Plan

Compare existing Calc draft Home and End commands with pinned ImpEditEngine. Reproduce and correct line boundaries with automatic wrapping and explicit paragraphs. Preserve grid and IME handling. Cover cell and formula-line edits.

## Verify Steps

Inspect pinned EditEngine line boundaries. Run targeted Calc input unit tests and Chrome cell and formula-line scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
