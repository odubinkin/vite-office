---
id: "202612300606-XR8FF0"
title: "Align Calc warning messages with native response and layout conventions"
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
  updated_at: "2026-12-30T06:07:39.047Z"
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
    body: "Start: align existing Calc warnings and subtotal confirmation with native behavior and shared modal layout."
events:
  -
    type: "status"
    at: "2026-12-30T06:07:39.466Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align existing Calc warnings and subtotal confirmation with native behavior and shared modal layout."
doc_version: 3
doc_updated_at: "2026-12-30T06:07:39.466Z"
doc_updated_by: "CODER"
description: "Review connected Calc warning dialogs against the pinned sources and correct presentation and keyboard discrepancies with targeted regressions."
sections:
  Summary: |-
    Align Calc warning messages with native response and layout conventions

    Review connected Calc warning dialogs against the pinned sources and correct presentation and keyboard discrepancies with targeted regressions.
  Scope: |-
    - In scope: Review connected Calc warning dialogs against the pinned sources and correct presentation and keyboard discrepancies with targeted regressions.
    - Out of scope: unrelated refactors not required for "Align Calc warning messages with native response and layout conventions".
  Plan: "1. CODER map existing Calc messages against pinned VCL. 2. Unify shared warnings, duplicate records, scenarios, data bars, fill series and consolidation via ScWarningDlg and use the default No question for subtotal data deletion. Preserve focus restoration and test outcomes. 3. Verify targeted interactions and static checks."
  Verify Steps: "Check pinned Calc message types and defaults. Run targeted Calc component and Chrome dialog tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc warning messages with native response and layout conventions

Review connected Calc warning dialogs against the pinned sources and correct presentation and keyboard discrepancies with targeted regressions.

## Scope

- In scope: Review connected Calc warning dialogs against the pinned sources and correct presentation and keyboard discrepancies with targeted regressions.
- Out of scope: unrelated refactors not required for "Align Calc warning messages with native response and layout conventions".

## Plan

1. CODER map existing Calc messages against pinned VCL. 2. Unify shared warnings, duplicate records, scenarios, data bars, fill series and consolidation via ScWarningDlg and use the default No question for subtotal data deletion. Preserve focus restoration and test outcomes. 3. Verify targeted interactions and static checks.

## Verify Steps

Check pinned Calc message types and defaults. Run targeted Calc component and Chrome dialog tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
