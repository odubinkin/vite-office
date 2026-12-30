---
id: "202612300357-BNDHGK"
title: "Align Calc formula reference feedback across merged cells"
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
  updated_at: "2026-12-30T03:57:40.505Z"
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
    body: "Start: Check Calc formula reference feedback across merged cells."
events:
  -
    type: "status"
    at: "2026-12-30T03:57:40.888Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check Calc formula reference feedback across merged cells."
doc_version: 3
doc_updated_at: "2026-12-30T03:57:40.888Z"
doc_updated_by: "CODER"
description: "Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI."
sections:
  Summary: |-
    Align Calc formula reference feedback across merged cells

    Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI.
  Scope: |-
    - In scope: Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI.
    - Out of scope: unrelated refactors not required for "Align Calc formula reference feedback across merged cells".
  Plan: "Trace Calc formula pointing, reference updates and overlays across merged ranges. Reproduce and repair discrepancies and cover boundary movements."
  Verify Steps: "Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align Calc formula reference feedback across merged cells

Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI.

## Scope

- In scope: Compare reference selection geometry and formula input while pointing and extending across merges in either direction. Fix confirmed differences in existing UI.
- Out of scope: unrelated refactors not required for "Align Calc formula reference feedback across merged cells".

## Plan

Trace Calc formula pointing, reference updates and overlays across merged ranges. Reproduce and repair discrepancies and cover boundary movements.

## Verify Steps

Compare pinned Calc sources. Run targeted Calc cursor tests and Chrome traversal scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
