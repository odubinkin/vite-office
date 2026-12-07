---
id: "202612071435-C8DFJM"
title: "Connect Calc native AutoFill handle, direct command and matrix resize"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 5
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-07T14:37:01.043Z"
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
    at: "2026-12-07T14:37:22.778Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-12-07T14:37:22.778Z"
doc_updated_by: "CODER"
description: "Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests."
sections:
  Summary: |-
    Connect Calc native AutoFill handle, direct command and matrix resize

    Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests.
  Scope: |-
    - In scope: Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests.
    - Out of scope: unrelated refactors not required for "Connect Calc native AutoFill handle, direct command and matrix resize".
  Plan: |-
    1. Bind the source grid fill marker and its original mouse precedence, hit geometry, captured source and reference state, midpoint and visibility behavior, directional extent, live expansion/shrink preview, fixed pane/autoscroll behavior and Escape. Show the handle for the original eligible simple range and verify ordinary selection, formula references and Page Break Preview cooperate.
    2. Port the native direct AutoFill cell slot and view operation from cellsh1.cxx and viewfun2.cxx. Use its original EndCell and Copy item identities, keyboard modifier, destination bounds and source-only operation. Port original double-click adjacent-data and overwrite paths. Route selection shrinking through existing DeleteContents.
    3. Port the missing FillAutoOperation and reuse the existing source-model Fill, protection checks, history snapshot, sparse cell geometry, attributes, fill sequence and custom list owners. Preserve source Copy/series behavior, redo/repeat and fixed matrix resize through native DeleteContents and EnterMatrix grouping. Keep database-range resizing a distinct database operation.
    4. Port comparable pinned source tests and add critical browser and document cases for both axes, series/copy, adjacent double-click, shrink, native command, matrix resize, cancellation, protection and Undo/Redo. Record confirmed source quirks and run only affected suites with one worker and static/provenance checks.
  Verify Steps: |-
    1. Verify live mounted worksheet AutoFill in both axes, midpoint snapping and visibility, Ctrl/primary modifier copy, double-click with neighboring and populated columns, shrink deletion, cancellation, anchored pane geometry, protection and competing pointer gestures. Verify the original direct Sfx slot and arguments, matrix resize and grouped history.
    2. Run targeted AutoFill/Fill Series, matrix, grid-pointer, pane, page-break and underlying fill model tests with one Vitest worker. Run TypeScript, scoped ESLint/Prettier, docs, resources, dependency, file-size, source-tree, provenance and whitespace checks. Do not run the full suite.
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

Connect Calc native AutoFill handle, direct command and matrix resize

Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests.

## Scope

- In scope: Wire the native worksheet corner to AutoFill and matrix dragging. Port original pointer admission, visible drag and shrink previews, directional series and Copy behavior, double-click fill, original FID_FILL_AUTO arguments, destination validation and grouping through source document operations. Preserve established print gesture ordering and use only targeted tests.
- Out of scope: unrelated refactors not required for "Connect Calc native AutoFill handle, direct command and matrix resize".

## Plan

1. Bind the source grid fill marker and its original mouse precedence, hit geometry, captured source and reference state, midpoint and visibility behavior, directional extent, live expansion/shrink preview, fixed pane/autoscroll behavior and Escape. Show the handle for the original eligible simple range and verify ordinary selection, formula references and Page Break Preview cooperate.
2. Port the native direct AutoFill cell slot and view operation from cellsh1.cxx and viewfun2.cxx. Use its original EndCell and Copy item identities, keyboard modifier, destination bounds and source-only operation. Port original double-click adjacent-data and overwrite paths. Route selection shrinking through existing DeleteContents.
3. Port the missing FillAutoOperation and reuse the existing source-model Fill, protection checks, history snapshot, sparse cell geometry, attributes, fill sequence and custom list owners. Preserve source Copy/series behavior, redo/repeat and fixed matrix resize through native DeleteContents and EnterMatrix grouping. Keep database-range resizing a distinct database operation.
4. Port comparable pinned source tests and add critical browser and document cases for both axes, series/copy, adjacent double-click, shrink, native command, matrix resize, cancellation, protection and Undo/Redo. Record confirmed source quirks and run only affected suites with one worker and static/provenance checks.

## Verify Steps

1. Verify live mounted worksheet AutoFill in both axes, midpoint snapping and visibility, Ctrl/primary modifier copy, double-click with neighboring and populated columns, shrink deletion, cancellation, anchored pane geometry, protection and competing pointer gestures. Verify the original direct Sfx slot and arguments, matrix resize and grouped history.
2. Run targeted AutoFill/Fill Series, matrix, grid-pointer, pane, page-break and underlying fill model tests with one Vitest worker. Run TypeScript, scoped ESLint/Prettier, docs, resources, dependency, file-size, source-tree, provenance and whitespace checks. Do not run the full suite.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings
