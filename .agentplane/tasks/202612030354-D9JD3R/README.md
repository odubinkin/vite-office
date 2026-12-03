---
id: "202612030354-D9JD3R"
title: "Connect Calc automatic worksheet outlines"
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
  - "frontend"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T03:54:40.714Z"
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
    body: "Start: connect the native formula-derived Calc outline and history command."
events:
  -
    type: "status"
    at: "2026-12-03T03:54:41.248Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native formula-derived Calc outline and history command."
doc_version: 3
doc_updated_at: "2026-12-03T04:03:26.974Z"
doc_updated_by: "CODER"
description: "Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests."
sections:
  Summary: |-
    Connect Calc automatic worksheet outlines

    Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests.
  Scope: |-
    - In scope: Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests.
    - Out of scope: unrelated refactors not required for "Connect Calc automatic worksheet outlines".
  Plan: "Port the formula-reference reduction and sparse native table derivation for row and column outlines. Expose the Calc view and document command with original range, replacement, undo and redo. Connect the generated menu placement and verify formula cases, selection, geometry and ODS round-trip."
  Verify Steps: |-
    1. Run targeted Calc formula-reference, outline, history and ODS tests.
    2. Exercise the existing Data menu in a local Chromium workbook and inspect generated groups.
    3. Run typecheck, scoped ESLint, Prettier, JSDoc, module boundaries, file size and registry verification.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-sheet-outline,calc-outline-window,calc-outline}.test.tsx src/sc/source/filter/xml/ods-outline.test.ts src/sc/source/core/tool/{aggregate-formula,reftokenhelper}.test.ts --maxWorkers=2.
      Result: pass. Covers contiguous RPN references, rejected gaps and overlaps, sparse ranges, bounding marks, source scan order, hidden and filtered groups, undo, redo, repeat, and ODS outline round-trip.
    - Command: Run npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort and open /calc in Playwright Chromium. Commit the row summary and two column summaries, then invoke Data > Group and Outline > AutoOutline.
      Result: pass. Exposed the native controls for rows 1–3 and columns B–D. A later formula in the same summary column did not add a group. The row outline control collapsed its generated group.
    - Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped capability/semantic/provenance validators, and git diff --check.
      Result: pass. The recorded LibreOffice capability and 13 affected production records were checked against the pinned baseline.
    - The source row and column scan uses the first successful insertion on each summary row and column. This behavior is retained and documented in CALC-966. The browser uses compressed geometry snapshots and its existing outline window. Native LibreOfficeKit notifications and direct UNO outline invocation are outside this path.
id_source: "generated"
---
## Summary

Connect Calc automatic worksheet outlines

Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests.

## Scope

- In scope: Connect the source Data AutoOutline command to the native worksheet outline, formula-reference, geometry and history owners. Port original auto-outline derivation, selected boundaries, replacement and undo/redo. Verify the menu and persisted outline with targeted tests.
- Out of scope: unrelated refactors not required for "Connect Calc automatic worksheet outlines".

## Plan

Port the formula-reference reduction and sparse native table derivation for row and column outlines. Expose the Calc view and document command with original range, replacement, undo and redo. Connect the generated menu placement and verify formula cases, selection, geometry and ODS round-trip.

## Verify Steps

1. Run targeted Calc formula-reference, outline, history and ODS tests.
2. Exercise the existing Data menu in a local Chromium workbook and inspect generated groups.
3. Run typecheck, scoped ESLint, Prettier, JSDoc, module boundaries, file size and registry verification.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-sheet-outline,calc-outline-window,calc-outline}.test.tsx src/sc/source/filter/xml/ods-outline.test.ts src/sc/source/core/tool/{aggregate-formula,reftokenhelper}.test.ts --maxWorkers=2.
  Result: pass. Covers contiguous RPN references, rejected gaps and overlaps, sparse ranges, bounding marks, source scan order, hidden and filtered groups, undo, redo, repeat, and ODS outline round-trip.
- Command: Run npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort and open /calc in Playwright Chromium. Commit the row summary and two column summaries, then invoke Data > Group and Outline > AutoOutline.
  Result: pass. Exposed the native controls for rows 1–3 and columns B–D. A later formula in the same summary column did not add a group. The row outline control collapsed its generated group.
- Command: npm run typecheck --workspace @vite-office/office, scoped ESLint/Prettier/JSDoc, node scripts/check-module-boundaries.mjs, node scripts/check-file-size.mjs, scoped capability/semantic/provenance validators, and git diff --check.
  Result: pass. The recorded LibreOffice capability and 13 affected production records were checked against the pinned baseline.
- The source row and column scan uses the first successful insertion on each summary row and column. This behavior is retained and documented in CALC-966. The browser uses compressed geometry snapshots and its existing outline window. Native LibreOfficeKit notifications and direct UNO outline invocation are outside this path.
