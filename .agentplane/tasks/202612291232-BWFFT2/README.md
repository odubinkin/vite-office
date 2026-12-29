---
id: "202612291232-BWFFT2"
title: "Route Alt mnemonics to the active Writer and Calc menu bar"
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
  updated_at: "2026-12-29T12:33:03.145Z"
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
    body: "Start: Reproduce and correct Alt letter handling for existing menus."
events:
  -
    type: "status"
    at: "2026-12-29T12:33:04.642Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct Alt letter handling for existing menus."
doc_version: 3
doc_updated_at: "2026-12-29T12:33:04.642Z"
doc_updated_by: "CODER"
description: "Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests."
sections:
  Summary: |-
    Route Alt mnemonics to the active Writer and Calc menu bar

    Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests.
  Scope: |-
    - In scope: Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests.
    - Out of scope: unrelated refactors not required for "Route Alt mnemonics to the active Writer and Calc menu bar".
  Plan: "Compare Alt menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu activation, run targeted checks and close."
  Verify Steps: |-
    1. Compare Alt key routing with pinned VCL menu source.
    2. Run targeted menu tests including Alt routing and focus regressions.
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

Route Alt mnemonics to the active Writer and Calc menu bar

Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests.

## Scope

- In scope: Compare VCL menu bar Alt routing and focus ownership, fix existing root menu keyboard activation, verify popup and dialog boundaries with targeted tests.
- Out of scope: unrelated refactors not required for "Route Alt mnemonics to the active Writer and Calc menu bar".

## Plan

Compare Alt menu behavior with pinned VCL, reproduce discrepancies in targeted tests, fix existing menu activation, run targeted checks and close.

## Verify Steps

1. Compare Alt key routing with pinned VCL menu source.
2. Run targeted menu tests including Alt routing and focus regressions.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
