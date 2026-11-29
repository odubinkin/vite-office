---
id: "202611290525-CH1VHQ"
title: "Connect Calc Detective invalid-data circles and removal"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T05:25:14.658Z"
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
    body: "Start: connect Calc Detective invalid data circles and their worksheet ownership."
events:
  -
    type: "status"
    at: "2026-11-29T05:25:15.066Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Calc Detective invalid data circles and their worksheet ownership."
doc_version: 3
doc_updated_at: "2026-11-29T05:35:26.792Z"
doc_updated_by: "CODER"
description: "Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer."
sections:
  Summary: |-
    Connect Calc Detective invalid-data circles and removal

    Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer.
  Scope: |-
    - In scope: Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer.
    - Out of scope: unrelated refactors not required for "Connect Calc Detective invalid-data circles and removal".
  Plan: "Port the pinned Detective circle scan, clearing, draw-page ownership and validation-result refresh. Bind Tools Detective commands and undo, project merged anchors in the grid, and preserve ODS highlighted-range objects through import, export and Worker transfer. Exercise the pinned formula circle regression and targeted validations."
  Verify Steps: |-
    Trace pinned detfunc, docfunc, drawing-related input refresh, XMLDetectiveContext and LibreOffice tdf138134.
    Run only affected Calc Detective, validation, grid and ODS modules with one worker. Cover blanks, limit, merges, rule corrections, formula recalculation, removal, Undo/Redo, and ODS and Worker transfer.
    Verify Office types, scoped lint, format and JSDoc, file size, boundaries, routing, Calc registry and provenance.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - **Command:** Office Vitest via the pinned-vendor config with `--maxWorkers=1`. **Result:** pass. **Evidence:** 25 tests in ten affected modules. **Scope:** native Detective menu and stored rules, formula correction, capped scan of sparse pattern runs and covered cells, drawing-only Worker and ODS transfer, clear and undo/redo, existing permissions, grid panes and note exports.
    - **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, Calc registry and provenance, file size, module boundaries and routing. **Result:** pass. **Scope:** affected code, ownership and repository boundaries.
    - **Source finding:** CALC-902 documents covered-cell counting and overflow at the native limit.
    - **Boundary:** The current drawing page represents Detective validation circles. Remove All Traces covers these represented objects and the distinct arrow objects remain outside this slice.
id_source: "generated"
---
## Summary

Connect Calc Detective invalid-data circles and removal

Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer.

## Scope

- In scope: Connect native ShowInvalid and ClearArrows for represented validation circles. Retain worksheet ownership and original validation scan, merged-cell and overflow behavior, native undo, formula and scalar refresh, ODS highlighted ranges and browser Worker transfer.
- Out of scope: unrelated refactors not required for "Connect Calc Detective invalid-data circles and removal".

## Plan

Port the pinned Detective circle scan, clearing, draw-page ownership and validation-result refresh. Bind Tools Detective commands and undo, project merged anchors in the grid, and preserve ODS highlighted-range objects through import, export and Worker transfer. Exercise the pinned formula circle regression and targeted validations.

## Verify Steps

Trace pinned detfunc, docfunc, drawing-related input refresh, XMLDetectiveContext and LibreOffice tdf138134.
Run only affected Calc Detective, validation, grid and ODS modules with one worker. Cover blanks, limit, merges, rule corrections, formula recalculation, removal, Undo/Redo, and ODS and Worker transfer.
Verify Office types, scoped lint, format and JSDoc, file size, boundaries, routing, Calc registry and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- **Command:** Office Vitest via the pinned-vendor config with `--maxWorkers=1`. **Result:** pass. **Evidence:** 25 tests in ten affected modules. **Scope:** native Detective menu and stored rules, formula correction, capped scan of sparse pattern runs and covered cells, drawing-only Worker and ODS transfer, clear and undo/redo, existing permissions, grid panes and note exports.
- **Command:** `npm run typecheck --workspace @vite-office/office -- --singleThreaded`, scoped ESLint, Prettier and JSDoc, Calc registry and provenance, file size, module boundaries and routing. **Result:** pass. **Scope:** affected code, ownership and repository boundaries.
- **Source finding:** CALC-902 documents covered-cell counting and overflow at the native limit.
- **Boundary:** The current drawing page represents Detective validation circles. Remove All Traces covers these represented objects and the distinct arrow objects remain outside this slice.
