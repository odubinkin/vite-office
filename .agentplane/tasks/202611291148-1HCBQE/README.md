---
id: "202611291148-1HCBQE"
title: "Connect Calc Insert and Append Sheet workflows"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202611291130-WXE3J2"
tags:
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T11:49:00.102Z"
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
    body: "Start: connect native blank insertion and append from Calc sheet menus and tab controls."
events:
  -
    type: "status"
    at: "2026-11-29T11:49:00.690Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect native blank insertion and append from Calc sheet menus and tab controls."
doc_version: 3
doc_updated_at: "2026-11-29T11:49:00.690Z"
doc_updated_by: "CODER"
description: "Route native Insert and Add from Calc menus and the tab strip. Implement blank sheet insertion and append as the native document and view commands, with grouped history, formula reference maintenance, and initial dialog state."
sections:
  Summary: |-
    Connect Calc Insert and Append Sheet workflows

    Route native Insert and Add from Calc menus and the tab strip. Implement blank sheet insertion and append as the native document and view commands, with grouped history, formula reference maintenance, and initial dialog state.
  Scope: "Blank-sheet insertion, append and the existing tab-strip shortcut. Include native dialog positions, counts and names, typed arguments, sheet reference owner updates, one action per insertion, keyboard or button entry and source evidence. The From File branch needs the separate cross-document sheet-transfer and link model and remains outside this task."
  Plan: "Extend native ScDocument tab creation and its sheet reference owner for contiguous insertion. Add the document and view operations and reusable insertion history, preserving native single and grouped selection on undo. Route Insert and Add to their native structure in the Sheet menu and context popup and route the existing plus button through the direct append operation. Render the original position, count and name controls, use native slot arguments, preserve native naming defaults, and cover source-backed UI scenarios and reference and history regressions. Verify affected tests only."
  Verify Steps: "Run one-worker Calc tests for the Insert and Add Sheet dialog controls, naming, direct and typed entry points, single and grouped history, scenario placement, sheet references and the adjacent sheet UI. Verify Office types, scoped Prettier, ESLint and JSDoc, routing, dependency rules, file size, Calc inventory and pinned-source provenance."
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

Connect Calc Insert and Append Sheet workflows

Route native Insert and Add from Calc menus and the tab strip. Implement blank sheet insertion and append as the native document and view commands, with grouped history, formula reference maintenance, and initial dialog state.

## Scope

Blank-sheet insertion, append and the existing tab-strip shortcut. Include native dialog positions, counts and names, typed arguments, sheet reference owner updates, one action per insertion, keyboard or button entry and source evidence. The From File branch needs the separate cross-document sheet-transfer and link model and remains outside this task.

## Plan

Extend native ScDocument tab creation and its sheet reference owner for contiguous insertion. Add the document and view operations and reusable insertion history, preserving native single and grouped selection on undo. Route Insert and Add to their native structure in the Sheet menu and context popup and route the existing plus button through the direct append operation. Render the original position, count and name controls, use native slot arguments, preserve native naming defaults, and cover source-backed UI scenarios and reference and history regressions. Verify affected tests only.

## Verify Steps

Run one-worker Calc tests for the Insert and Add Sheet dialog controls, naming, direct and typed entry points, single and grouped history, scenario placement, sheet references and the adjacent sheet UI. Verify Office types, scoped Prettier, ESLint and JSDoc, routing, dependency rules, file size, Calc inventory and pinned-source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
