---
id: "202612292106-TQAAFY"
title: "Align Calc symbol popup navigation and compact layout"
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
  updated_at: "2026-12-29T21:06:53.242Z"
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
    body: "Start: Reproduce and correct placement, navigation and dismissal of connected character history menus in the Symbol popup and shared picker. Check compact viewports, retained focus, removal and insertion without expanding commands."
events:
  -
    type: "status"
    at: "2026-12-29T21:06:53.601Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce and correct placement, navigation and dismissal of connected character history menus in the Symbol popup and shared picker. Check compact viewports, retained focus, removal and insertion without expanding commands."
doc_version: 3
doc_updated_at: "2026-12-29T21:06:53.601Z"
doc_updated_by: "CODER"
description: "Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion."
sections:
  Summary: |-
    Align Calc symbol popup navigation and compact layout

    Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion.
  Scope: |-
    - In scope: Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion.
    - Out of scope: unrelated refactors not required for "Align Calc symbol popup navigation and compact layout".
  Plan: "Reproduce and correct placement, navigation and dismissal of connected character history menus in the Symbol popup and shared picker. Check compact viewports, retained focus, removal and insertion without expanding commands."
  Verify Steps: "Compare sfx2 charmapcontainer.cxx, charviewmenu.ui and VCL menu navigation. Run targeted Calc character tests and Chrome symbol toolbar scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check."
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

Align Calc symbol popup navigation and compact layout

Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion.

## Scope

- In scope: Audit connected Calc toolbar character popup against pinned source. Correct confirmed sizing, focus and keyboard issues and cover real insertion.
- Out of scope: unrelated refactors not required for "Align Calc symbol popup navigation and compact layout".

## Plan

Reproduce and correct placement, navigation and dismissal of connected character history menus in the Symbol popup and shared picker. Check compact viewports, retained focus, removal and insertion without expanding commands.

## Verify Steps

Compare sfx2 charmapcontainer.cxx, charviewmenu.ui and VCL menu navigation. Run targeted Calc character tests and Chrome symbol toolbar scenarios, Vite build, scoped TypeScript diagnostics, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
