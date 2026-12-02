---
id: "202612021316-RZYCX0"
title: "Connect Calc active-axis highlighting and hidden-axis markers"
status: "DOING"
priority: "high"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T13:17:19.594Z"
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
    body: "Start: connect Calc active row and column highlighting and hidden-axis markers to their source commands and profile."
events:
  -
    type: "status"
    at: "2026-12-02T13:17:22.156Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Calc active row and column highlighting and hidden-axis markers to their source commands and profile."
doc_version: 3
doc_updated_at: "2026-12-02T13:17:22.156Z"
doc_updated_by: "CODER"
description: "Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes."
sections:
  Summary: |-
    Connect Calc active-axis highlighting and hidden-axis markers

    Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes.
  Scope: |-
    - In scope: Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes.
    - Out of scope: unrelated refactors not required for "Connect Calc active-axis highlighting and hidden-axis markers".
  Plan: |-
    1. Trace native command, configuration, color defaults, and geometry paths. Extend Calc application layout configuration and the View options draft for the active-cell axis highlighter; introduce the consumed application color preference for hidden-axis markers, without adding workbook fields.
    2. Connect both View commands with original checked state and completion semantics. Paint the two original visual aids from real cursor and hidden-axis geometry using the existing normal/split/frozen pane projection, respecting clipping and RTL.
    3. Verify focused mounted view, pane, options and hidden-geometry checks, pinned test witnesses and static provenance gates. Finish through AgentPlane and Graphify.
  Verify Steps: "Run targeted Calc workbench, view/options, worksheet pane, cell selection and hidden geometry tests with one worker. Verify defaults, menu checked state and publication, draft Reset/Cancel/accept, persisted profile, cursor movement, hidden contiguous runs, freeze/split clipping, RTL orientation and separation from workbook changes. Run office typecheck, path lint/format/JSDoc, scoped pinned provenance/runtime semantics, Calc inventory and resources, module boundaries, file size and policy routing. Do not run the full suite."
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

Connect Calc active-axis highlighting and hidden-axis markers

Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes.

## Scope

- In scope: Connect the native View commands and View options control to the real worksheet geometry and application profiles. Render highlight and hidden-axis indicators across normal, split and frozen panes.
- Out of scope: unrelated refactors not required for "Connect Calc active-axis highlighting and hidden-axis markers".

## Plan

1. Trace native command, configuration, color defaults, and geometry paths. Extend Calc application layout configuration and the View options draft for the active-cell axis highlighter; introduce the consumed application color preference for hidden-axis markers, without adding workbook fields.
2. Connect both View commands with original checked state and completion semantics. Paint the two original visual aids from real cursor and hidden-axis geometry using the existing normal/split/frozen pane projection, respecting clipping and RTL.
3. Verify focused mounted view, pane, options and hidden-geometry checks, pinned test witnesses and static provenance gates. Finish through AgentPlane and Graphify.

## Verify Steps

Run targeted Calc workbench, view/options, worksheet pane, cell selection and hidden geometry tests with one worker. Verify defaults, menu checked state and publication, draft Reset/Cancel/accept, persisted profile, cursor movement, hidden contiguous runs, freeze/split clipping, RTL orientation and separation from workbook changes. Run office typecheck, path lint/format/JSDoc, scoped pinned provenance/runtime semantics, Calc inventory and resources, module boundaries, file size and policy routing. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
