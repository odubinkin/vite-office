---
id: "202612291547-HPMPMH"
title: "Align Calc Consolidate and database range reference controls"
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
  updated_at: "2026-12-29T15:48:00.295Z"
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
    body: "Start: Audit existing Calc consolidation and database range reference picker surfaces, compact layout and keyboard navigation."
events:
  -
    type: "status"
    at: "2026-12-29T15:48:00.654Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Audit existing Calc consolidation and database range reference picker surfaces, compact layout and keyboard navigation."
doc_version: 3
doc_updated_at: "2026-12-29T15:48:00.654Z"
doc_updated_by: "CODER"
description: "Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests."
sections:
  Summary: |-
    Align Calc Consolidate and database range reference controls

    Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests.
  Scope: |-
    - In scope: Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests.
    - Out of scope: unrelated refactors not required for "Align Calc Consolidate and database range reference controls".
  Plan: "Inspect Calc consolidation and database range reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close."
  Verify Steps: |-
    1. Compare Calc consolidation and database range reference picker dialog with shared UI and pinned Calc reference handling.
    2. Run targeted browser scenarios for layout and keyboard travel.
    3. Check ESLint, Prettier and git diff --check.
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

Align Calc Consolidate and database range reference controls

Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests.

## Scope

- In scope: Audit existing database range and consolidation dialogs for native picker activation, focus, icon consistency and compact geometry. Verify through targeted Calc browser and unit tests.
- Out of scope: unrelated refactors not required for "Align Calc Consolidate and database range reference controls".

## Plan

Inspect Calc consolidation and database range reference picker rendering and keyboard handling, reproduce and fix discrepancies in the existing UI, validate in Chrome and close.

## Verify Steps

1. Compare Calc consolidation and database range reference picker dialog with shared UI and pinned Calc reference handling.
2. Run targeted browser scenarios for layout and keyboard travel.
3. Check ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
