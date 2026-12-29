---
id: "202612291750-JKVG18"
title: "Align remaining Calc dialog reference buttons with native controls"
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
  updated_at: "2026-12-29T17:50:43.759Z"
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
    body: "Start: Reproduce and correct reference controls in conditional formatting and function wizard dialogs."
events:
  -
    type: "status"
    at: "2026-12-29T17:50:44.119Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct reference controls in conditional formatting and function wizard dialogs."
doc_version: 3
doc_updated_at: "2026-12-29T17:50:44.119Z"
doc_updated_by: "CODER"
description: "Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions."
sections:
  Summary: |-
    Align remaining Calc dialog reference buttons with native controls

    Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions.
  Scope: |-
    - In scope: Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions.
    - Out of scope: unrelated refactors not required for "Align remaining Calc dialog reference buttons with native controls".
  Plan: "Compare conditional formatting and wizard reference buttons to pinned Calc, reproduce discrepancies in targeted tests, fix existing reference presentation and behavior, run targeted checks and close."
  Verify Steps: |-
    1. Compare conditional format and function wizard reference controls with pinned Calc sources.
    2. Run targeted Calc dialog tests including browser checks of reference icons and completion.
    3. Check changed code with ESLint, Prettier and git diff --check.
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

Align remaining Calc dialog reference buttons with native controls

Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions.

## Scope

- In scope: Audit existing reference buttons in Calc dialogs and correct remaining text substitutes, focus and completion differences with targeted regressions.
- Out of scope: unrelated refactors not required for "Align remaining Calc dialog reference buttons with native controls".

## Plan

Compare conditional formatting and wizard reference buttons to pinned Calc, reproduce discrepancies in targeted tests, fix existing reference presentation and behavior, run targeted checks and close.

## Verify Steps

1. Compare conditional format and function wizard reference controls with pinned Calc sources.
2. Run targeted Calc dialog tests including browser checks of reference icons and completion.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
