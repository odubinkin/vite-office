---
id: "202612291721-QHDQE1"
title: "Audit connected office toolbar icons and labels"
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
  updated_at: "2026-12-29T17:21:54.858Z"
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
    body: "Start: Reproduce and correct office toolbar icon mismatches."
events:
  -
    type: "status"
    at: "2026-12-29T17:21:55.222Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct office toolbar icon mismatches."
doc_version: 3
doc_updated_at: "2026-12-29T17:21:55.222Z"
doc_updated_by: "CODER"
description: "Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls."
sections:
  Summary: |-
    Audit connected office toolbar icons and labels

    Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls.
  Scope: |-
    - In scope: Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls.
    - Out of scope: unrelated refactors not required for "Audit connected office toolbar icons and labels".
  Plan: "Inspect Calc and Writer toolbar icons and accessible names, correct demonstrated mismatches with existing resources and verify in focused tests."
  Verify Steps: |-
    1. Compare connected toolbar buttons with pinned upstream icons.
    2. Run targeted toolbar checks and browser tests for affected controls.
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

Audit connected office toolbar icons and labels

Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls.

## Scope

- In scope: Inspect Calc and Writer toolbars for text substitutions or mismatched icons, align with upstream resources while preserving accessible labels and verify rendered controls.
- Out of scope: unrelated refactors not required for "Audit connected office toolbar icons and labels".

## Plan

Inspect Calc and Writer toolbar icons and accessible names, correct demonstrated mismatches with existing resources and verify in focused tests.

## Verify Steps

1. Compare connected toolbar buttons with pinned upstream icons.
2. Run targeted toolbar checks and browser tests for affected controls.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
