---
id: "202612300134-J6Z5VA"
title: "Audit compact toolbar and panel button images in Calc and Writer"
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
  updated_at: "2026-12-30T01:34:25.161Z"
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
    body: "Start: Compare existing compact toolbar button artwork with upstream and verify rendering."
events:
  -
    type: "status"
    at: "2026-12-30T01:34:25.520Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Compare existing compact toolbar button artwork with upstream and verify rendering."
doc_version: 3
doc_updated_at: "2026-12-30T01:34:25.520Z"
doc_updated_by: "CODER"
description: "Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering."
sections:
  Summary: |-
    Audit compact toolbar and panel button images in Calc and Writer

    Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering.
  Scope: |-
    - In scope: Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering.
    - Out of scope: unrelated refactors not required for "Audit compact toolbar and panel button images in Calc and Writer".
  Plan: "Inspect compact buttons in document panels and dialogs, trace mismatches to pinned toolbar and UI resources, correct existing image rendering while preserving command activation, and cover the changed surfaces."
  Verify Steps: "Compare with pinned UI and icons. Run relevant targeted unit and Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit compact toolbar and panel button images in Calc and Writer

Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering.

## Scope

- In scope: Check connected compact controls against pinned UI definitions, restore missing images and accessible names where needed, and test actual rendering.
- Out of scope: unrelated refactors not required for "Audit compact toolbar and panel button images in Calc and Writer".

## Plan

Inspect compact buttons in document panels and dialogs, trace mismatches to pinned toolbar and UI resources, correct existing image rendering while preserving command activation, and cover the changed surfaces.

## Verify Steps

Compare with pinned UI and icons. Run relevant targeted unit and Chrome scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
