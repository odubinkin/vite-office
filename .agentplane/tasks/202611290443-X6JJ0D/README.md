---
id: "202611290443-X6JJ0D"
title: "Connect native Writer frame and image alignment commands"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "code"
  - "writer"
verify:
  - "Run affected shell, resources, frame paint, popup and browser tests, TypeScript, build, static checks and scoped provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T04:43:47.313Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-29T04:43:51.559Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T04:43:51.559Z"
doc_updated_by: "CODER"
description: "Wire the selected fly shell alignment slots, pinned menu hierarchy and anchor-specific states to the existing orientation items, history, and supported browser paint."
sections:
  Summary: |-
    Connect native Writer frame and image alignment commands

    Wire the selected fly shell alignment slots, pinned menu hierarchy and anchor-specific states to the existing orientation items, history, and supported browser paint.
  Scope: |-
    - In scope: Wire the selected fly shell alignment slots, pinned menu hierarchy and anchor-specific states to the existing orientation items, history, and supported browser paint.
    - Out of scope: unrelated refactors not required for "Connect native Writer frame and image alignment commands".
  Plan: |-
    1. Derive frame alignment slots, labels and menu placement from pinned SDI/XML/HRC.
    2. Bind FrameShell state and execution to the original selected fly and retained format-item history. Resolve anchor-specific admission and visual position in supported browser layouts.
    3. Verify native items, undo, menu state and browser geometry with focused tests and required code checks.
  Verify Steps: "Run focused alignment, Wrap, fly paint and popup tests. Check pinned command resources and their menu order, original orientation values with Undo/Redo, selected-object protection and inline state, and a targeted Chromium flow. Run TypeScript, Vite build, scoped lint and format, dependency boundaries, file size and changed-module provenance."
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

Connect native Writer frame and image alignment commands

Wire the selected fly shell alignment slots, pinned menu hierarchy and anchor-specific states to the existing orientation items, history, and supported browser paint.

## Scope

- In scope: Wire the selected fly shell alignment slots, pinned menu hierarchy and anchor-specific states to the existing orientation items, history, and supported browser paint.
- Out of scope: unrelated refactors not required for "Connect native Writer frame and image alignment commands".

## Plan

1. Derive frame alignment slots, labels and menu placement from pinned SDI/XML/HRC.
2. Bind FrameShell state and execution to the original selected fly and retained format-item history. Resolve anchor-specific admission and visual position in supported browser layouts.
3. Verify native items, undo, menu state and browser geometry with focused tests and required code checks.

## Verify Steps

Run focused alignment, Wrap, fly paint and popup tests. Check pinned command resources and their menu order, original orientation values with Undo/Redo, selected-object protection and inline state, and a targeted Chromium flow. Run TypeScript, Vite build, scoped lint and format, dependency boundaries, file size and changed-module provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
