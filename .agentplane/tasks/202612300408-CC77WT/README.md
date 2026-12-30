---
id: "202612300408-CC77WT"
title: "Unify Calc RTL pointer pixels for worksheet gestures"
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
  updated_at: "2026-12-30T04:09:14.124Z"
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
    body: "Start: Check Calc RTL pointer boundaries across grid gestures."
events:
  -
    type: "status"
    at: "2026-12-30T04:09:14.505Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc RTL pointer boundaries across grid gestures."
doc_version: 3
doc_updated_at: "2026-12-30T04:09:14.505Z"
doc_updated_by: "CODER"
description: "Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment."
sections:
  Summary: |-
    Unify Calc RTL pointer pixels for worksheet gestures

    Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment.
  Scope: |-
    - In scope: Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment.
    - Out of scope: unrelated refactors not required for "Unify Calc RTL pointer pixels for worksheet gestures".
  Plan: "Trace Calc RTL grid coordinates through selection, AutoFill, page breaks and range finder drags. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc pointer tests and Chrome drag scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Unify Calc RTL pointer pixels for worksheet gestures

Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment.

## Scope

- In scope: Compare pointer mapping in grid selection, AutoFill, page break and range finder drags with native Calc. Fix verified boundary errors and prevent double adjustment.
- Out of scope: unrelated refactors not required for "Unify Calc RTL pointer pixels for worksheet gestures".

## Plan

Trace Calc RTL grid coordinates through selection, AutoFill, page breaks and range finder drags. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc pointer tests and Chrome drag scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
