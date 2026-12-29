---
id: "202612291327-J9TDV3"
title: "Align Calc options and validity dialogs with shared office surfaces"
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
  updated_at: "2026-12-29T13:27:47.142Z"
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
    body: "Start: Reproduce and correct Calc dialog control clipping."
events:
  -
    type: "status"
    at: "2026-12-29T13:27:47.526Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc dialog control clipping."
doc_version: 3
doc_updated_at: "2026-12-29T13:27:47.526Z"
doc_updated_by: "CODER"
description: "Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests."
sections:
  Summary: |-
    Align Calc options and validity dialogs with shared office surfaces

    Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests.
  Scope: |-
    - In scope: Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests.
    - Out of scope: unrelated refactors not required for "Align Calc options and validity dialogs with shared office surfaces".
  Plan: "Compare Calc settings and validation to common dialog styles, reproduce discrepancies in targeted tests, fix existing layout and control access, run targeted checks and close."
  Verify Steps: |-
    1. Compare Calc settings and validity layouts to shared office dialog styles.
    2. Run targeted Calc component and browser tests including compact viewport checks.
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

Align Calc options and validity dialogs with shared office surfaces

Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests.

## Scope

- In scope: Verify Calc options, child dialogs and validity tabs on narrow and short screens. Correct clipping, styling and control access with targeted regression tests.
- Out of scope: unrelated refactors not required for "Align Calc options and validity dialogs with shared office surfaces".

## Plan

Compare Calc settings and validation to common dialog styles, reproduce discrepancies in targeted tests, fix existing layout and control access, run targeted checks and close.

## Verify Steps

1. Compare Calc settings and validity layouts to shared office dialog styles.
2. Run targeted Calc component and browser tests including compact viewport checks.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
