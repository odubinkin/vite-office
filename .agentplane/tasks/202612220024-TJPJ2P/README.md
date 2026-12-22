---
id: "202612220024-TJPJ2P"
title: "Align Writer row press and in-window reveal at vertical boundaries"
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
  updated_at: "2026-12-22T00:24:52.537Z"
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
    body: "Start: inspect Writer row selection and vertical clipping on press and in-window travel."
events:
  -
    type: "status"
    at: "2026-12-22T00:24:52.897Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Writer row selection and vertical clipping on press and in-window travel."
doc_version: 3
doc_updated_at: "2026-12-22T00:24:52.897Z"
doc_updated_by: "CODER"
description: "Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames."
sections:
  Summary: |-
    Align Writer row press and in-window reveal at vertical boundaries

    Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames.
  Scope: |-
    - In scope: Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames.
    - Out of scope: unrelated refactors not required for "Align Writer row press and in-window reveal at vertical boundaries".
  Plan: "Check Writer row selection and vertical clipping on press and in-window travel against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace SwCursorShell::SelTableRowOrCol, UpdateCursor and SwView::CalcPt. Run targeted Writer row selection and scrolling unit and browser checks. Run scoped lint, typecheck and whitespace validation."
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

Align Writer row press and in-window reveal at vertical boundaries

Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames.

## Scope

- In scope: Verify enhanced Writer row selection in a clipped viewport against SwCursorShell and correct in-window scrolling for row frames.
- Out of scope: unrelated refactors not required for "Align Writer row press and in-window reveal at vertical boundaries".

## Plan

Check Writer row selection and vertical clipping on press and in-window travel against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace SwCursorShell::SelTableRowOrCol, UpdateCursor and SwView::CalcPt. Run targeted Writer row selection and scrolling unit and browser checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
