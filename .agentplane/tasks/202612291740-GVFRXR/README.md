---
id: "202612291740-GVFRXR"
title: "Align worksheet corner behavior across Calc reference dialogs"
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
  updated_at: "2026-12-29T17:40:27.535Z"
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
    body: "Start: Reproduce and correct sheet corner handling for existing Calc reference dialogs."
events:
  -
    type: "status"
    at: "2026-12-29T17:40:27.898Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct sheet corner handling for existing Calc reference dialogs."
doc_version: 3
doc_updated_at: "2026-12-29T17:40:27.898Z"
doc_updated_by: "CODER"
description: "Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections."
sections:
  Summary: |-
    Align worksheet corner behavior across Calc reference dialogs

    Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections.
  Scope: |-
    - In scope: Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections.
    - Out of scope: unrelated refactors not required for "Align worksheet corner behavior across Calc reference dialogs".
  Plan: "Compare header gestures to pinned Calc, reproduce discrepancies in targeted tests, fix existing dialog reference routing, run targeted checks and close."
  Verify Steps: |-
    1. Compare header and corner actions with pinned Calc grid source.
    2. Run targeted Calc reference and header tests including a sheet corner regression.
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

Align worksheet corner behavior across Calc reference dialogs

Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections.

## Scope

- In scope: Audit existing Calc sheet reference inputs and match upstream header and sheet corner behavior while preserving normal selections.
- Out of scope: unrelated refactors not required for "Align worksheet corner behavior across Calc reference dialogs".

## Plan

Compare header gestures to pinned Calc, reproduce discrepancies in targeted tests, fix existing dialog reference routing, run targeted checks and close.

## Verify Steps

1. Compare header and corner actions with pinned Calc grid source.
2. Run targeted Calc reference and header tests including a sheet corner regression.
3. Check changed code with ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
