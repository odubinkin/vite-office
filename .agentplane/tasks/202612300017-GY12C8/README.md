---
id: "202612300017-GY12C8"
title: "Audit Calc caret movement at wrapped line boundaries"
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
  updated_at: "2026-12-30T00:18:41.880Z"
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
    body: "Start: Correct the existing Calc line movement and verify it against pinned resources."
events:
  -
    type: "status"
    at: "2026-12-30T00:18:42.242Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Correct the existing Calc line movement and verify it against pinned resources."
doc_version: 3
doc_updated_at: "2026-12-30T00:18:42.242Z"
doc_updated_by: "CODER"
description: "Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome."
sections:
  Summary: |-
    Audit Calc caret movement at wrapped line boundaries

    Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome.
  Scope: |-
    - In scope: Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome.
    - Out of scope: unrelated refactors not required for "Audit Calc caret movement at wrapped line boundaries".
  Plan: "Compare visual line travel across wrapped, short and empty lines in the Calc input editors with EditEngine. Correct loss of the remembered inline position in vertical writing, including Shift and changes of direction. Check insertion and editor focus in Chrome."
  Verify Steps: "Compare pinned EditEngine MoveCursor, CursorUp and CursorDown. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check."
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

Audit Calc caret movement at wrapped line boundaries

Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome.

## Scope

- In scope: Compare the connected cell and formula editors with pinned EditEngine at line boundaries. Fix confirmed cursor and selection mismatches and verify actual edits in Chrome.
- Out of scope: unrelated refactors not required for "Audit Calc caret movement at wrapped line boundaries".

## Plan

Compare visual line travel across wrapped, short and empty lines in the Calc input editors with EditEngine. Correct loss of the remembered inline position in vertical writing, including Shift and changes of direction. Check insertion and editor focus in Chrome.

## Verify Steps

Compare pinned EditEngine MoveCursor, CursorUp and CursorDown. Run targeted Calc input unit and Chrome scenarios, scoped TypeScript, ESLint, Prettier and git diff --check.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
