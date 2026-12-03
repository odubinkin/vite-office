---
id: "202612030445-RDPV9T"
title: "Connect Calc matrix spill reconciliation to worksheet edits"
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
  updated_at: "2026-12-03T04:46:13.056Z"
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
    body: "Start: connect original Calc spill recovery and collapse to worksheet changes."
events:
  -
    type: "status"
    at: "2026-12-03T04:46:13.421Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Calc spill recovery and collapse to worksheet changes."
doc_version: 3
doc_updated_at: "2026-12-03T04:56:15.907Z"
doc_updated_by: "CODER"
description: "Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo."
sections:
  Summary: |-
    Connect Calc matrix spill reconciliation to worksheet edits

    Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo.
  Scope: |-
    - In scope: Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo.
    - Out of scope: unrelated refactors not required for "Connect Calc matrix spill reconciliation to worksheet edits".
  Plan: "Add native tracking of spilled and expanded masters and defer geometry changes until calculation traversal is safe. Connect native edit, delete and history owners to the shell reconciliation, preserve complete-matrix clipboard protection and static dimensions, and port supported source regressions."
  Verify Steps: |-
    1. Run targeted Calc matrix, spill, history, current worksheet editing and ODS tests.
    2. Verify clearing a blocker and undo/redo with real Chromium worksheet operations.
    3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and scoped provenance/registry checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-matrix-spill.test.ts src/sc/browser/presentation/{calc-matrix-entry,calc-matrix-selection,calc-clear-contents,calc-clear-format,calc-input-group,calc-input-mode,calc-cell-clipboard,calc-edit-clipboard}.test.tsx src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/source/ui/{undo/undocell,view/paste-editability}.test.ts src/sc/source/core/data/{document.ui-edit,document-string-input,clipboard-undo-copy}.test.ts --testTimeout=90000 --maxWorkers=2.
      Result: pass.
      Evidence: 15 files and 91 tests passed.
      Scope: Blocker deletion, member editing, master replacement, worksheet history, clipboard editability, and ODS matrix round-trip.
    - Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort; exercise real grid input, Delete, Undo, and Redo at /calc in Chromium.
      Result: pass.
      Evidence: A1 showed #SPILL! while A2 was occupied, expanded after Delete, returned to #SPILL! on Undo, and re-expanded on Redo. Typing into A2 preserved the new value and collapsed the matrix. The only error-level browser entry was a missing favicon.
      Scope: Mounted worksheet editor and toolbar history.
    - Command: npm run typecheck --workspace @vite-office/office; xargs node_modules/.bin/eslint < output/calc-next/RDPV9T-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/RDPV9T-paths.txt; node output/calc-next/RDPV9T-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/RDPV9T-provenance.ts; node_modules/.bin/tsx output/calc-next/RDPV9T-semantics.ts; git diff --check.
      Result: pass.
      Evidence: 24 authored source files passed JSDoc, formatting and lint. The capability resolved 53 evidence markers and 22 scoped provenance mappings.
      Scope: Updated Calc production modules, targeted tests, pinned source mapping and capability registry.
    - CALC-970 records the source predicate that removes matrix reference cells from other origins when collapsing a blocked matrix. Dynamic-array formula entry and Pivot Table spill handling remain outside this matrix edit scope.
id_source: "generated"
---
## Summary

Connect Calc matrix spill reconciliation to worksheet edits

Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo.

## Scope

- In scope: Port the source spill and expanded-array tracking, guarded matrix resizing and shell reconciliation. Apply it to normal worksheet input, deletion and history. Recover blocked arrays, collapse on writes into members and retain explicit static array dimensions during ordinary recalc. Verify browser editing, original spill regressions and undo/redo.
- Out of scope: unrelated refactors not required for "Connect Calc matrix spill reconciliation to worksheet edits".

## Plan

Add native tracking of spilled and expanded masters and defer geometry changes until calculation traversal is safe. Connect native edit, delete and history owners to the shell reconciliation, preserve complete-matrix clipboard protection and static dimensions, and port supported source regressions.

## Verify Steps

1. Run targeted Calc matrix, spill, history, current worksheet editing and ODS tests.
2. Verify clearing a blocker and undo/redo with real Chromium worksheet operations.
3. Run typecheck, scoped lint/format/JSDoc, boundaries, file size and scoped provenance/registry checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-matrix-spill.test.ts src/sc/browser/presentation/{calc-matrix-entry,calc-matrix-selection,calc-clear-contents,calc-clear-format,calc-input-group,calc-input-mode,calc-cell-clipboard,calc-edit-clipboard}.test.tsx src/sc/source/filter/xml/ods-matrix-formulas.test.ts src/sc/source/ui/{undo/undocell,view/paste-editability}.test.ts src/sc/source/core/data/{document.ui-edit,document-string-input,clipboard-undo-copy}.test.ts --testTimeout=90000 --maxWorkers=2.
  Result: pass.
  Evidence: 15 files and 91 tests passed.
  Scope: Blocker deletion, member editing, master replacement, worksheet history, clipboard editability, and ODS matrix round-trip.
- Command: npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort; exercise real grid input, Delete, Undo, and Redo at /calc in Chromium.
  Result: pass.
  Evidence: A1 showed #SPILL! while A2 was occupied, expanded after Delete, returned to #SPILL! on Undo, and re-expanded on Redo. Typing into A2 preserved the new value and collapsed the matrix. The only error-level browser entry was a missing favicon.
  Scope: Mounted worksheet editor and toolbar history.
- Command: npm run typecheck --workspace @vite-office/office; xargs node_modules/.bin/eslint < output/calc-next/RDPV9T-paths.txt; xargs node_modules/.bin/prettier --check < output/calc-next/RDPV9T-paths.txt; node output/calc-next/RDPV9T-jsdoc.mjs; node scripts/check-module-boundaries.mjs; node scripts/check-file-size.mjs; node_modules/.bin/tsx output/calc-next/RDPV9T-provenance.ts; node_modules/.bin/tsx output/calc-next/RDPV9T-semantics.ts; git diff --check.
  Result: pass.
  Evidence: 24 authored source files passed JSDoc, formatting and lint. The capability resolved 53 evidence markers and 22 scoped provenance mappings.
  Scope: Updated Calc production modules, targeted tests, pinned source mapping and capability registry.
- CALC-970 records the source predicate that removes matrix reference cells from other origins when collapsing a blocked matrix. Dynamic-array formula entry and Pivot Table spill handling remain outside this matrix edit scope.
