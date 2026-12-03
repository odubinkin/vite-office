---
id: "202612030518-K73DD8"
title: "Connect whole-matrix cut and worksheet paste history"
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
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T05:18:41.202Z"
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
    body: "Start: admit and move whole matrices through the native worksheet cut path."
events:
  -
    type: "status"
    at: "2026-12-03T05:18:41.823Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: admit and move whole matrices through the native worksheet cut path."
doc_version: 3
doc_updated_at: "2026-12-03T05:30:54.943Z"
doc_updated_by: "CODER"
description: "Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state."
sections:
  Summary: |-
    Connect whole-matrix cut and worksheet paste history

    Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state.
  Scope: |-
    - In scope: Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state.
    - Out of scope: unrelated refactors not required for "Connect whole-matrix cut and worksheet paste history".
  Plan: "Use the original editable-selection test for whole-matrix cuts. Route the existing cut and drag transfer owners through matrix-aware copy, reference updates, and history, including spill state when cut/paste is undone or repeated. Verify preserved protection and fragment rejection."
  Verify Steps: |-
    1. Run targeted cut, reference and matrix clipboard/history tests.
    2. Move a complete matrix through the real worksheet clipboard in Chromium and verify Undo/Redo and reference behavior.
    3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and scoped registry/provenance checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-cut,calc-matrix-clipboard,calc-matrix-entry,calc-matrix-selection,calc-cell-clipboard,calc-clear-contents}.test.tsx src/sc/browser/presentation/calc-matrix-spill.test.ts src/sc/source/core/data/clipboard-{reference,undo-copy,copy}.test.ts src/sc/source/ui/{undo/undocell,view/paste-editability}.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts --testTimeout=90000 --maxWorkers=2.
      Result: pass.
      Evidence: 107 targeted scenarios passed across 13 suites.
      Scope: Same-sheet and cross-sheet moves, complete and partial matrix admission, source and destination history, reference updates, regular clipboard, spill state, and ODS regressions.
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-cut.test.tsx --testTimeout=90000 --maxWorkers=1.
      Result: pass.
      Evidence: 10 Cut cases passed with the final test selector syntax, including CALC-972 and CALC-973.
      Scope: Final Cut suite.
    - Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort; exercise Cut, Paste, Undo and Redo from worksheet controls in Chromium.
      Result: pass.
      Evidence: A1:A3 moved to D1:D3 and the outside formula changed to =SUM(D1:D3). Undo and Redo restored the proper cells and selected the source and destination blocks.
      Scope: Settled browser clipboard, native worksheet history and live selection.
    - Command: npm run typecheck --workspace @vite-office/office; xargs node_modules/.bin/eslint < output/calc-next/K73DD8-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/K73DD8-paths.txt; node output/calc-next/K73DD8-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/K73DD8-provenance.ts; node_modules/.bin/tsx output/calc-next/K73DD8-semantics.ts; git diff --check.
      Result: pass.
      Evidence: 7 authored files passed scoped checks, 6 runtime modules resolved source provenance, and 3 capabilities resolved 106 evidence markers.
      Scope: Changed source, metadata and pinned upstream references.
    - CALC-972 documents the difference between live Cut reconciliation and Cut history. CALC-973 documents the distinct single-range and multi-range paste paths. This task represents the existing worksheet clipboard commands. Dragging a selection uses a separate MoveBlock operation in the source and the current browser worksheet has no such transfer owner.
id_source: "generated"
---
## Summary

Connect whole-matrix cut and worksheet paste history

Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state.

## Scope

- In scope: Use native matrix fragment admission and the existing transfer/reference owners for cut and paste of whole arrays. Verify same-sheet and cross-sheet moves, tracked dependencies, source and destination history, and spill state.
- Out of scope: unrelated refactors not required for "Connect whole-matrix cut and worksheet paste history".

## Plan

Use the original editable-selection test for whole-matrix cuts. Route the existing cut and drag transfer owners through matrix-aware copy, reference updates, and history, including spill state when cut/paste is undone or repeated. Verify preserved protection and fragment rejection.

## Verify Steps

1. Run targeted cut, reference and matrix clipboard/history tests.
2. Move a complete matrix through the real worksheet clipboard in Chromium and verify Undo/Redo and reference behavior.
3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and scoped registry/provenance checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/{calc-cut,calc-matrix-clipboard,calc-matrix-entry,calc-matrix-selection,calc-cell-clipboard,calc-clear-contents}.test.tsx src/sc/browser/presentation/calc-matrix-spill.test.ts src/sc/source/core/data/clipboard-{reference,undo-copy,copy}.test.ts src/sc/source/ui/{undo/undocell,view/paste-editability}.test.ts src/sc/source/filter/xml/ods-matrix-formulas.test.ts --testTimeout=90000 --maxWorkers=2.
  Result: pass.
  Evidence: 107 targeted scenarios passed across 13 suites.
  Scope: Same-sheet and cross-sheet moves, complete and partial matrix admission, source and destination history, reference updates, regular clipboard, spill state, and ODS regressions.
- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-cut.test.tsx --testTimeout=90000 --maxWorkers=1.
  Result: pass.
  Evidence: 10 Cut cases passed with the final test selector syntax, including CALC-972 and CALC-973.
  Scope: Final Cut suite.
- Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort; exercise Cut, Paste, Undo and Redo from worksheet controls in Chromium.
  Result: pass.
  Evidence: A1:A3 moved to D1:D3 and the outside formula changed to =SUM(D1:D3). Undo and Redo restored the proper cells and selected the source and destination blocks.
  Scope: Settled browser clipboard, native worksheet history and live selection.
- Command: npm run typecheck --workspace @vite-office/office; xargs node_modules/.bin/eslint < output/calc-next/K73DD8-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/K73DD8-paths.txt; node output/calc-next/K73DD8-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/K73DD8-provenance.ts; node_modules/.bin/tsx output/calc-next/K73DD8-semantics.ts; git diff --check.
  Result: pass.
  Evidence: 7 authored files passed scoped checks, 6 runtime modules resolved source provenance, and 3 capabilities resolved 106 evidence markers.
  Scope: Changed source, metadata and pinned upstream references.
- CALC-972 documents the difference between live Cut reconciliation and Cut history. CALC-973 documents the distinct single-range and multi-range paste paths. This task represents the existing worksheet clipboard commands. Dragging a selection uses a separate MoveBlock operation in the source and the current browser worksheet has no such transfer owner.
