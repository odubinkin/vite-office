---
id: "202701011029-CWQFQB"
title: "Preserve frozen Calc panes when reversing whole-axis selections"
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
  updated_at: "2027-01-01T10:30:03.844Z"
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
    body: "Start: Reproduce wrong active pane after whole-axis selection, align with ScTabView::ExpandBlock and test reversals and ordinary movement."
events:
  -
    type: "status"
    at: "2027-01-01T10:30:04.207Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Reproduce wrong active pane after whole-axis selection, align with ScTabView::ExpandBlock and test reversals and ordinary movement."
doc_version: 3
doc_updated_at: "2027-01-01T10:30:04.207Z"
doc_updated_by: "CODER"
description: "Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact."
sections:
  Summary: |-
    Preserve frozen Calc panes when reversing whole-axis selections

    Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact.
  Scope: |-
    - In scope: Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact.
    - Out of scope: unrelated refactors not required for "Preserve frozen Calc panes when reversing whole-axis selections".
  Plan: "Reproduce wrong active pane after whole-axis selection, align with ScTabView::ExpandBlock and test reversals and ordinary movement."
  Verify Steps: "Verify frozen and scrolling pane origins in both directions with targeted Calc unit and Chrome keyboard tests, build, scoped types, lint, formatting and diff checks."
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

Preserve frozen Calc panes when reversing whole-axis selections

Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact.

## Scope

- In scope: Compare ScTabView::ExpandBlock alignment with the active pane on both axes and verify that reversing a Ctrl Shift jump from the frozen corner leaves independent scroll positions intact.
- Out of scope: unrelated refactors not required for "Preserve frozen Calc panes when reversing whole-axis selections".

## Plan

Reproduce wrong active pane after whole-axis selection, align with ScTabView::ExpandBlock and test reversals and ordinary movement.

## Verify Steps

Verify frozen and scrolling pane origins in both directions with targeted Calc unit and Chrome keyboard tests, build, scoped types, lint, formatting and diff checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
