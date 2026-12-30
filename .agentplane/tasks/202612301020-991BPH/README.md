---
id: "202612301020-991BPH"
title: "Align connected Calc toolbar border presets and line style popup with SVX"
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
  updated_at: "2026-12-30T10:22:33.729Z"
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
    body: "Start: Check connected Calc border menus and keyboard focus."
events:
  -
    type: "status"
    at: "2026-12-30T10:22:34.109Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Check connected Calc border menus and keyboard focus."
doc_version: 3
doc_updated_at: "2026-12-30T10:22:34.109Z"
doc_updated_by: "CODER"
description: "Audit the connected border and line menus against native SVX. Correct preset glyphs, line samples and keyboard entry without adding commands."
sections:
  Summary: |-
    Align connected toolbar border line style popup with SVX

    Audit Writer and Calc toolbar line style samples and selection behavior against the pinned SVX line window. Fix existing controls and cover pointer and keyboard handling.
  Scope: |-
    - In scope: Audit Writer and Calc toolbar line style samples and selection behavior against the pinned SVX line window. Fix existing controls and cover pointer and keyboard handling.
    - Out of scope: unrelated refactors not required for "Align connected toolbar border line style popup with SVX".
  Plan: "Check linked Calc toolbar menus against SVX. Restore Colibre presets and line samples, ensure keyboard focus with unsupported styles and verify pointer and keyboard dispatch and focus return."
  Verify Steps: "Compare pinned SVX and SVTools sources. Run targeted shared and Calc border tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Align connected toolbar border line style popup with SVX

Audit Writer and Calc toolbar line style samples and selection behavior against the pinned SVX line window. Fix existing controls and cover pointer and keyboard handling.

## Scope

- In scope: Audit Writer and Calc toolbar line style samples and selection behavior against the pinned SVX line window. Fix existing controls and cover pointer and keyboard handling.
- Out of scope: unrelated refactors not required for "Align connected toolbar border line style popup with SVX".

## Plan

Check linked Calc toolbar menus against SVX. Restore Colibre presets and line samples, ensure keyboard focus with unsupported styles and verify pointer and keyboard dispatch and focus return.

## Verify Steps

Compare pinned SVX and SVTools sources. Run targeted shared and Calc border tests and Chrome toolbar scenarios, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
