---
id: "202611290542-ZSC50X"
title: "Connect Writer To Frame anchors for nested flies"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "writer"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:42:56.147Z"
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
    body: "Start: connect the original To Frame command, nested frame layout and document transport."
events:
  -
    type: "status"
    at: "2026-11-29T05:43:01.991Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the original To Frame command, nested frame layout and document transport."
doc_version: 3
doc_updated_at: "2026-11-29T05:43:01.991Z"
doc_updated_by: "CODER"
description: "Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior."
sections:
  Summary: |-
    Connect Writer To Frame anchors for nested flies

    Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior.
  Scope: |-
    - In scope: Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior.
    - Out of scope: unrelated refactors not required for "Connect Writer To Frame anchors for nested flies".
  Plan: "1. Resolve the eligible containing fly with the original shell and browser layout hit test. Use the actual section start as the native anchor; reject incomplete and cyclic ownership. 2. Render native frame-bound text and graphic children against the parent frame, wiring selection, placement and history. 3. Connect ODT frame anchoring and Worker transport using existing native format and content ownership paths. 4. Verify pinned behavior and representative nested-frame fixtures through focused native and browser checks."
  Verify Steps: "Run targeted native fly-anchor, nested frame ownership and protection, ODT import/export and Worker transfer tests. Run focused Chromium Anchor commands for a selected nested object with Undo/Redo and regressions for existing modes. Run the workspace TypeScript and Vite build, changed-file ESLint and Prettier, file-size, module boundaries, source provenance, and JSDoc. Use targeted tests only."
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

Connect Writer To Frame anchors for nested flies

Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior.

## Scope

- In scope: Connect native FLY_AT_FLY menu state and selection geometry to nested text and graphic frame layout, preserve native ownership with Undo/Redo and through ODT and Worker transfer, and verify pinned LibreOffice fixtures and focused UI behavior.
- Out of scope: unrelated refactors not required for "Connect Writer To Frame anchors for nested flies".

## Plan

1. Resolve the eligible containing fly with the original shell and browser layout hit test. Use the actual section start as the native anchor; reject incomplete and cyclic ownership. 2. Render native frame-bound text and graphic children against the parent frame, wiring selection, placement and history. 3. Connect ODT frame anchoring and Worker transport using existing native format and content ownership paths. 4. Verify pinned behavior and representative nested-frame fixtures through focused native and browser checks.

## Verify Steps

Run targeted native fly-anchor, nested frame ownership and protection, ODT import/export and Worker transfer tests. Run focused Chromium Anchor commands for a selected nested object with Undo/Redo and regressions for existing modes. Run the workspace TypeScript and Vite build, changed-file ESLint and Prettier, file-size, module boundaries, source provenance, and JSDoc. Use targeted tests only.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
