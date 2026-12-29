---
id: "202612292213-6FXGDN"
title: "Audit Calc split window editing and cursor overlays"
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
  updated_at: "2026-12-29T22:13:54.458Z"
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
    body: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
events:
  -
    type: "status"
    at: "2026-12-29T22:13:54.818Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare keyboard behavior of existing Calc grid with pinned ScTabView and test in Chrome."
doc_version: 3
doc_updated_at: "2026-12-29T22:13:54.818Z"
doc_updated_by: "CODER"
description: "Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit."
sections:
  Summary: |-
    Audit Calc split window editing and cursor overlays

    Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit.
  Scope: |-
    - In scope: Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit.
    - Out of scope: unrelated refactors not required for "Audit Calc split window editing and cursor overlays".
  Plan: "Compare split pane editing and cursor rendering against pinned ScTabView. Reproduce differences in the Calc grid editing. Correct existing editing behavior and add regression coverage."
  Verify Steps: "Inspect pinned source. Run targeted Calc grid editing unit tests and Calc grid editing Chrome scenarios, scoped ESLint, Prettier and git diff --check."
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

Audit Calc split window editing and cursor overlays

Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit.

## Scope

- In scope: Compare visible edit state, cursor and interaction in split Calc views with pinned ScTabView, repair confirmed discrepancies in existing grid editing and cover live input, cancel and commit.
- Out of scope: unrelated refactors not required for "Audit Calc split window editing and cursor overlays".

## Plan

Compare split pane editing and cursor rendering against pinned ScTabView. Reproduce differences in the Calc grid editing. Correct existing editing behavior and add regression coverage.

## Verify Steps

Inspect pinned source. Run targeted Calc grid editing unit tests and Calc grid editing Chrome scenarios, scoped ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
