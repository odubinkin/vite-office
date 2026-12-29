---
id: "202612292137-ZCZ1CZ"
title: "Align Calc Navigator input and jump behavior with upstream"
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
  updated_at: "2026-12-29T21:37:57.499Z"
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
    body: "Start: align selection and viewport handling for Navigator comment jumps."
events:
  -
    type: "status"
    at: "2026-12-29T21:37:57.854Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: align selection and viewport handling for Navigator comment jumps."
doc_version: 3
doc_updated_at: "2026-12-29T21:37:57.854Z"
doc_updated_by: "CODER"
description: "Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests."
sections:
  Summary: |-
    Align Calc Navigator input and jump behavior with upstream

    Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests.
  Scope: |-
    - In scope: Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests.
    - Out of scope: unrelated refactors not required for "Align Calc Navigator input and jump behavior with upstream".
  Plan: "Compare pinned Calc Navigator and SID_CURRENTCELL routing, reproduce keyboard differences in Chrome, correct the connected Navigator comment navigation, verify retained and cleared marks, focus and offscreen destinations. No additional commands."
  Verify Steps: "Compare content.cxx, navipi.cxx and tabvwsh3.cxx. Run targeted Calc Navigator caller and name box unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check."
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

Align Calc Navigator input and jump behavior with upstream

Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests.

## Scope

- In scope: Audit existing Navigator coordinate fields and worksheet destinations against pinned LibreOffice, fix confirmed discrepancies and verify through targeted Calc and Chrome tests.
- Out of scope: unrelated refactors not required for "Align Calc Navigator input and jump behavior with upstream".

## Plan

Compare pinned Calc Navigator and SID_CURRENTCELL routing, reproduce keyboard differences in Chrome, correct the connected Navigator comment navigation, verify retained and cleared marks, focus and offscreen destinations. No additional commands.

## Verify Steps

Compare content.cxx, navipi.cxx and tabvwsh3.cxx. Run targeted Calc Navigator caller and name box unit and Chrome grid scenarios with a Vite build. Check ESLint, Prettier, scoped TypeScript diagnostics and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
