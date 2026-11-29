---
id: "202611290610-VDE9TP"
title: "Connect native Writer text frame properties and appearance"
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
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T06:10:24.356Z"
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
    body: "Start: connect selected native Writer frame properties, item exchange and frame paint."
events:
  -
    type: "status"
    at: "2026-11-29T06:10:30.183Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect selected native Writer frame properties, item exchange and frame paint."
doc_version: 3
doc_updated_at: "2026-11-29T06:10:30.183Z"
doc_updated_by: "CODER"
description: "Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames."
sections:
  Summary: |-
    Connect native Writer text frame properties and appearance

    Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames.
  Scope: |-
    - In scope: Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames.
    - Out of scope: unrelated refactors not required for "Connect native Writer text frame properties and appearance".
  Plan: "1. Add the upstream selected Frame Properties command and native tab controller for represented Position and Size, Options, Wrap, Borders, Area and Transparency. 2. Reuse pooled frame anchor and geometry state, wrap rules, shared border and fill pages, and submit one atomic format delta including changed anchors. 3. Project current native frame border, shadow, padding and fill for floating, inline and nested text frames. 4. Verify native item exchange, undo, and the visible selected-frame path in focused tests."
  Verify Steps: "Run targeted Writer frame shell, original Wrap, frame DOM paint, and related border/fill tab tests. Run focused Chromium for selected frame Properties, applied native changes and Undo. Run TypeScript production build, generated Writer resource checks, changed-file ESLint/Prettier, JSDoc, module boundaries, file size, source tree and provenance. No full suite."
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

Connect native Writer text frame properties and appearance

Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames.

## Scope

- In scope: Expose the represented native frame Position and Size, Options, Wrap, Borders, Area and Transparency controls through selected text-frame Properties, apply pooled item deltas atomically, and project native borders and fill on floating and inline text frames.
- Out of scope: unrelated refactors not required for "Connect native Writer text frame properties and appearance".

## Plan

1. Add the upstream selected Frame Properties command and native tab controller for represented Position and Size, Options, Wrap, Borders, Area and Transparency. 2. Reuse pooled frame anchor and geometry state, wrap rules, shared border and fill pages, and submit one atomic format delta including changed anchors. 3. Project current native frame border, shadow, padding and fill for floating, inline and nested text frames. 4. Verify native item exchange, undo, and the visible selected-frame path in focused tests.

## Verify Steps

Run targeted Writer frame shell, original Wrap, frame DOM paint, and related border/fill tab tests. Run focused Chromium for selected frame Properties, applied native changes and Undo. Run TypeScript production build, generated Writer resource checks, changed-file ESLint/Prettier, JSDoc, module boundaries, file size, source tree and provenance. No full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
