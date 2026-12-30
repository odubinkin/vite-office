---
id: "202612300138-E6TT2V"
title: "Align Calc validity dropdown and AutoFilter date tree controls"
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
  updated_at: "2026-12-30T01:38:32.509Z"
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
    body: "Start: Compare Calc validity and filter tree buttons with upstream controls."
events:
  -
    type: "status"
    at: "2026-12-30T01:38:32.868Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare Calc validity and filter tree buttons with upstream controls."
doc_version: 3
doc_updated_at: "2026-12-30T01:38:32.868Z"
doc_updated_by: "CODER"
description: "Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions."
sections:
  Summary: |-
    Align Calc validity dropdown and AutoFilter date tree controls

    Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions.
  Scope: |-
    - In scope: Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions.
    - Out of scope: unrelated refactors not required for "Align Calc validity dropdown and AutoFilter date tree controls".
  Plan: "Trace validity button and date expanders to VCL and Calc sources. Replace font-dependent arrows, correct confirmed interaction or positioning differences and exercise existing commands."
  Verify Steps: "Inspect pinned Calc and VCL. Run targeted Calc validation and AutoFilter unit tests and Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc validity dropdown and AutoFilter date tree controls

Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions.

## Scope

- In scope: Compare existing list and tree buttons with pinned Calc controls, fix rendering and keyboard or mouse discrepancies and cover the affected interactions.
- Out of scope: unrelated refactors not required for "Align Calc validity dropdown and AutoFilter date tree controls".

## Plan

Trace validity button and date expanders to VCL and Calc sources. Replace font-dependent arrows, correct confirmed interaction or positioning differences and exercise existing commands.

## Verify Steps

Inspect pinned Calc and VCL. Run targeted Calc validation and AutoFilter unit tests and Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
