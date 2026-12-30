---
id: "202612300614-9MQTCP"
title: "Align Calc sort and conditional format range warnings with upstream"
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
  updated_at: "2026-12-30T06:14:52.436Z"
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
    body: "Start: fix the connected Calc sort and overlapping format dialogs and verify keyboard responses and compact presentation."
events:
  -
    type: "status"
    at: "2026-12-30T06:14:52.957Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: fix the connected Calc sort and overlapping format dialogs and verify keyboard responses and compact presentation."
doc_version: 3
doc_updated_at: "2026-12-30T06:14:52.957Z"
doc_updated_by: "CODER"
description: "Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes."
sections:
  Summary: |-
    Align Calc sort and conditional format range warnings with upstream

    Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes.
  Scope: |-
    - In scope: Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes.
    - Out of scope: unrelated refactors not required for "Align Calc sort and conditional format range warnings with upstream".
  Plan: "1. CODER compare sort and overlap choices to resource definitions. 2. Apply Calc modal styles, keyboard routing, focused response and held key cancellation, retaining all existing output routes. 3. Exercise range outcomes and keyboard behavior in targeted component and browser tests and run static checks."
  Verify Steps: "Compare pinned sortwarning.ui and Calc slot sources. Run targeted sort and conditional format component tests, compact Chrome checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc sort and conditional format range warnings with upstream

Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes.

## Scope

- In scope: Audit existing Calc sort selection and conditional formatting overlap dialogs against pinned resources. Correct modal presentation and keyboard response routing and cover outcomes.
- Out of scope: unrelated refactors not required for "Align Calc sort and conditional format range warnings with upstream".

## Plan

1. CODER compare sort and overlap choices to resource definitions. 2. Apply Calc modal styles, keyboard routing, focused response and held key cancellation, retaining all existing output routes. 3. Exercise range outcomes and keyboard behavior in targeted component and browser tests and run static checks.

## Verify Steps

Compare pinned sortwarning.ui and Calc slot sources. Run targeted sort and conditional format component tests, compact Chrome checks, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
