---
id: "202612300023-SKRYPG"
title: "Keep Calc edit selection endpoints visible in overflowing cells"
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
  updated_at: "2026-12-30T00:23:45.945Z"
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
    body: "Start: Correct the existing Calc caret reveal and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-30T00:23:46.309Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Calc caret reveal and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-30T00:23:46.309Z"
doc_updated_by: "CODER"
description: "Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry."
sections:
  Summary: |-
    Keep Calc edit selection endpoints visible in overflowing cells

    Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry.
  Scope: |-
    - In scope: Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry.
    - Out of scope: unrelated refactors not required for "Keep Calc edit selection endpoints visible in overflowing cells".
  Plan: "Measure the cell editor caret in rich, multiline and vertical drafts. Match EditEngine two-axis reveal after navigation and Shift selection without scrolling the sheet. Test active and mirrored input views."
  Verify Steps: "Compare pinned ImpEditView ShowCursor and ImplGetCursorRectAndMaybeScroll. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Keep Calc edit selection endpoints visible in overflowing cells

Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry.

## Scope

- In scope: Audit existing cell edit scrolling against EditEngine ShowCursor. Correct hidden caret and selection endpoints without moving the sheet and verify real viewport geometry.
- Out of scope: unrelated refactors not required for "Keep Calc edit selection endpoints visible in overflowing cells".

## Plan

Measure the cell editor caret in rich, multiline and vertical drafts. Match EditEngine two-axis reveal after navigation and Shift selection without scrolling the sheet. Test active and mirrored input views.

## Verify Steps

Compare pinned ImpEditView ShowCursor and ImplGetCursorRectAndMaybeScroll. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
