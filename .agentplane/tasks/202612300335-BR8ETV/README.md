---
id: "202612300335-BR8ETV"
title: "Align Calc validity list selection and keyboard travel"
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
  updated_at: "2026-12-30T03:35:17.924Z"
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
    body: "Start: Check Calc validation list keyboard navigation and acceptance."
events:
  -
    type: "status"
    at: "2026-12-30T03:35:18.286Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc validation list keyboard navigation and acceptance."
doc_version: 3
doc_updated_at: "2026-12-30T03:35:18.286Z"
doc_updated_by: "CODER"
description: "Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units."
sections:
  Summary: |-
    Align Calc validity list selection and keyboard travel

    Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units.
  Scope: |-
    - In scope: Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units.
    - Out of scope: unrelated refactors not required for "Align Calc validity list selection and keyboard travel".
  Plan: "Compare initial selection and keyboard traversal with pinned Calc. Reproduce discrepancies in validity lists, fix selection behavior and check cell outcomes."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc validity unit tests and Chrome dropdown scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc validity list selection and keyboard travel

Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units.

## Scope

- In scope: Audit connected sheet dropdown initial selection, keyboard travel, cancellation and acceptance against pinned Calc. Correct confirmed differences and verify in Chrome and targeted units.
- Out of scope: unrelated refactors not required for "Align Calc validity list selection and keyboard travel".

## Plan

Compare initial selection and keyboard traversal with pinned Calc. Reproduce discrepancies in validity lists, fix selection behavior and check cell outcomes.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc validity unit tests and Chrome dropdown scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
