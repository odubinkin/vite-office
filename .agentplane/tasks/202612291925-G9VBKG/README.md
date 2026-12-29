---
id: "202612291925-G9VBKG"
title: "Audit Writer viewport and focus after table edits and dialog actions"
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
  updated_at: "2026-12-29T19:27:11.230Z"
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
    body: "Start: Restore the active Writer cell after explicit number formatting and history even if displayed text does not change. Preserve manual scrolling on cancellation and avoid changing passive number recognition or resize behavior."
events:
  -
    type: "status"
    at: "2026-12-29T19:27:11.588Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Restore the active Writer cell after explicit number formatting and history even if displayed text does not change. Preserve manual scrolling on cancellation and avoid changing passive number recognition or resize behavior."
doc_version: 3
doc_updated_at: "2026-12-29T19:27:11.588Z"
doc_updated_by: "CODER"
description: "Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps."
sections:
  Summary: |-
    Audit Writer viewport and focus after table edits and dialog actions

    Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps.
  Scope: |-
    - In scope: Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps.
    - Out of scope: unrelated refactors not required for "Audit Writer viewport and focus after table edits and dialog actions".
  Plan: "Restore the active Writer cell after explicit number formatting and history even if displayed text does not change. Preserve manual scrolling on cancellation and avoid changing passive number recognition or resize behavior."
  Verify Steps: "Compare SwEditShell SetTableBoxFormulaAttrs and SwCursorShell EndAction with Writer viewport requests. Verify a stationary text cell on later pages across dialog acceptance, cancellation and history in Chrome. Run targeted Writer number format and viewport or drag tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Writer viewport and focus after table edits and dialog actions

Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps.

## Scope

- In scope: Check existing Writer table editing and dialog commands for focus or scroll jumps on long documents, compare with pinned view behavior and correct verified gaps.
- Out of scope: unrelated refactors not required for "Audit Writer viewport and focus after table edits and dialog actions".

## Plan

Restore the active Writer cell after explicit number formatting and history even if displayed text does not change. Preserve manual scrolling on cancellation and avoid changing passive number recognition or resize behavior.

## Verify Steps

Compare SwEditShell SetTableBoxFormulaAttrs and SwCursorShell EndAction with Writer viewport requests. Verify a stationary text cell on later pages across dialog acceptance, cancellation and history in Chrome. Run targeted Writer number format and viewport or drag tests, Vite build, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
