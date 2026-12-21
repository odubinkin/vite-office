---
id: "202612212201-KC5M44"
title: "Align Calc cursor follow with visible pane boundaries"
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
  updated_at: "2026-12-21T22:01:53.157Z"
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
    body: "Start: inspect Calc pane cursor follow after pixel scrolling including trailing edges and large cells."
events:
  -
    type: "status"
    at: "2026-12-21T22:01:53.516Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: inspect Calc pane cursor follow after pixel scrolling including trailing edges and large cells."
doc_version: 3
doc_updated_at: "2026-12-21T22:01:53.516Z"
doc_updated_by: "CODER"
description: "Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests."
sections:
  Summary: |-
    Align Calc cursor follow with visible pane boundaries

    Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests.
  Scope: |-
    - In scope: Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests.
    - Out of scope: unrelated refactors not required for "Align Calc cursor follow with visible pane boundaries".
  Plan: "Check Calc pane cursor follow after pixel scrolling including trailing edges and large cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior."
  Verify Steps: "Trace ScTabView::AlignToCursor, visible cell counts and pane geometry. Run targeted Calc viewport and browser pane navigation checks. Run scoped lint, typecheck and whitespace validation."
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

Align Calc cursor follow with visible pane boundaries

Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests.

## Scope

- In scope: Review grid arrow travel after pixel scrolling in regular, frozen and split panes, including trailing edges and large cells. Fix observed view jumps or clipping against native Calc and verify by focused tests.
- Out of scope: unrelated refactors not required for "Align Calc cursor follow with visible pane boundaries".

## Plan

Check Calc pane cursor follow after pixel scrolling including trailing edges and large cells against upstream, reproduce mismatches, correct the connected paths and exercise focused tests. Preserve existing commands, dialog and file behavior.

## Verify Steps

Trace ScTabView::AlignToCursor, visible cell counts and pane geometry. Run targeted Calc viewport and browser pane navigation checks. Run scoped lint, typecheck and whitespace validation.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
