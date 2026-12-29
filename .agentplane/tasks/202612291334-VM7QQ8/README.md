---
id: "202612291334-VM7QQ8"
title: "Align Calc properties and text conversion dialog surfaces"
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
  updated_at: "2026-12-29T13:34:45.805Z"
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
    at: "2026-12-29T13:34:46.170Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Calc dialog control clipping."
doc_version: 3
doc_updated_at: "2026-12-29T13:34:46.170Z"
doc_updated_by: "CODER"
description: "Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows."
sections:
  Summary: |-
    Align Calc properties and text conversion dialog surfaces

    Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows.
  Scope: |-
    - In scope: Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows.
    - Out of scope: unrelated refactors not required for "Align Calc properties and text conversion dialog surfaces".
  Plan: "Compare Calc properties and text conversion to common dialog styles, reproduce discrepancies in targeted tests, fix existing layout and control access, run targeted checks and close."
  Verify Steps: |-
    1. Compare Calc properties and text conversion layouts to shared office dialog styles.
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

Align Calc properties and text conversion dialog surfaces

Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows.

## Scope

- In scope: Check compact Calc document properties and text-to-columns controls against shared office panels. Correct clipping and inconsistent styles without changing file workflows.
- Out of scope: unrelated refactors not required for "Align Calc properties and text conversion dialog surfaces".

## Plan

Compare Calc properties and text conversion to common dialog styles, reproduce discrepancies in targeted tests, fix existing layout and control access, run targeted checks and close.

## Verify Steps

1. Compare Calc properties and text conversion layouts to shared office dialog styles.
2. Run targeted Calc component and browser tests including compact viewport checks.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
