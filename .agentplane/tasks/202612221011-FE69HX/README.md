---
id: "202612221011-FE69HX"
title: "Match Writer oversized table cursor scrolling"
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
  updated_at: "2026-12-22T10:11:48.966Z"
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
    body: "Start: compare oversized Writer table cursor placement with upstream."
events:
  -
    type: "status"
    at: "2026-12-22T10:11:49.322Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: compare oversized Writer table cursor placement with upstream."
doc_version: 3
doc_updated_at: "2026-12-22T10:11:49.322Z"
doc_updated_by: "CODER"
description: "Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell."
sections:
  Summary: |-
    Match Writer oversized table cursor scrolling

    Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell.
  Scope: |-
    - In scope: Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell.
    - Out of scope: unrelated refactors not required for "Match Writer oversized table cursor scrolling".
  Plan: "Compare oversized Writer table cursor placement with upstream, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwView CalcPt and SwCursorShell table frame selection. Run targeted Writer tests and Chrome scenarios, lint, types and whitespace."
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

Match Writer oversized table cursor scrolling

Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell.

## Scope

- In scope: Verify and correct oversized cell cursor positioning and cross-axis margins against SwView and SwCursorShell.
- Out of scope: unrelated refactors not required for "Match Writer oversized table cursor scrolling".

## Plan

Compare oversized Writer table cursor placement with upstream, reproduce mismatches, correct connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwView CalcPt and SwCursorShell table frame selection. Run targeted Writer tests and Chrome scenarios, lint, types and whitespace.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
