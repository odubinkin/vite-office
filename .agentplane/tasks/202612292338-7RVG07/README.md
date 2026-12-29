---
id: "202612292338-7RVG07"
title: "Audit connected Writer and Calc toolbar icon presentation"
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
  updated_at: "2026-12-29T23:41:23.459Z"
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
    body: "Start: Correct the existing Writer Navigator icon menu and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-29T23:41:23.820Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Writer Navigator icon menu and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-29T23:41:23.820Z"
doc_updated_by: "CODER"
description: "Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands."
sections:
  Summary: |-
    Audit connected Writer and Calc toolbar icon presentation

    Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands.
  Scope: |-
    - In scope: Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands.
    - Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar icon presentation".
  Plan: "Check visible Writer and Calc toolbar button coverage against pinned Colibre aliases and UI declarations. Restore the existing Writer Navigator heading depth control as the source icon menu. Reuse the existing outline-level command, verify checked state, keyboard dismissal, filtering and persistence."
  Verify Steps: "Compare toolbar placements and pinned navigatorpanel.ui, navipi.cxx and Colibre. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit connected Writer and Calc toolbar icon presentation

Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands.

## Scope

- In scope: Compare existing toolbar controls to pinned UI resources, correct verified icon or label presentation mismatches and guard accessible button names. No new commands.
- Out of scope: unrelated refactors not required for "Audit connected Writer and Calc toolbar icon presentation".

## Plan

Check visible Writer and Calc toolbar button coverage against pinned Colibre aliases and UI declarations. Restore the existing Writer Navigator heading depth control as the source icon menu. Reuse the existing outline-level command, verify checked state, keyboard dismissal, filtering and persistence.

## Verify Steps

Compare toolbar placements and pinned navigatorpanel.ui, navipi.cxx and Colibre. Run targeted Writer Navigator unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
