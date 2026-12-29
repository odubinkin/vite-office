---
id: "202612292231-M3HX0P"
title: "Guard opaque Calc and Writer dialog surfaces"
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
  updated_at: "2026-12-29T22:31:41.635Z"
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
    body: "Start: Audit shared dialog styling and guard against transparent and misaligned panels."
events:
  -
    type: "status"
    at: "2026-12-29T22:31:42.068Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit shared dialog styling and guard against transparent and misaligned panels."
doc_version: 3
doc_updated_at: "2026-12-29T22:31:42.068Z"
doc_updated_by: "CODER"
description: "Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions."
sections:
  Summary: |-
    Guard opaque Calc and Writer dialog surfaces

    Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions.
  Scope: |-
    - In scope: Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions.
    - Out of scope: unrelated refactors not required for "Guard opaque Calc and Writer dialog surfaces".
  Plan: "Check existing modal markup and shared panel styles. Assert actual opaque, vertical panels in Calc and Writer layout scenarios, including compact dialogs, and repair verified styling gaps only."
  Verify Steps: "Run focused Chrome Calc deletion and range dialog tests and Writer layout and field confirmation scenarios. Run scoped ESLint, Prettier and git diff --check."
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

Guard opaque Calc and Writer dialog surfaces

Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions.

## Scope

- In scope: Audit existing connected dialogs for missing opaque surfaces and horizontal panel layout. Enforce the shared panel contract in real browser layout tests and repair any confirmed regressions.
- Out of scope: unrelated refactors not required for "Guard opaque Calc and Writer dialog surfaces".

## Plan

Check existing modal markup and shared panel styles. Assert actual opaque, vertical panels in Calc and Writer layout scenarios, including compact dialogs, and repair verified styling gaps only.

## Verify Steps

Run focused Chrome Calc deletion and range dialog tests and Writer layout and field confirmation scenarios. Run scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
