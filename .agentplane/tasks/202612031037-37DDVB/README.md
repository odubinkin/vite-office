---
id: "202612031037-37DDVB"
title: "Connect the native Calc directional fill commands"
result_summary: "Connected all four original Calc directional fill commands, preserving selected sheet origins, visible-axis simple fill, source formulas and attributes, input line synchronization and native history."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202612031018-GXF9J7"
tags:
  - "calc"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Exercise the real Sheet Fill Cells menu and Ctrl+D, range and adjacent copying, focus and Undo in Chromium."
  - "Run office typecheck, scoped ESLint, formatting, JSDoc, module boundaries, file-size, provenance and git checks."
  - "Run the focused native fill, undo, protected selection, formula update, hidden-row and input-line regressions in Calc."
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T10:37:46.137Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T12:24:38.148Z"
  updated_by: "CODER"
  note: "20 final targeted cases passed including three pinned regressions, shared formula spans, source ownership, and matrix and protection guards. The broader run passed 80 cases and its one timeout passed on rerun. Chromium verified Ctrl+D, live input line, actual Sheet menu, grid focus and Undo. Office static and provenance checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T12:24:55.666Z"
  updated_by: "EVALUATOR"
  note: "Native FillSimple command slots, selected-sheet fill, source ownership, formula spans and current-view history were implemented and verified."
  evaluated_sha: "1ba1d996d374cb65ff7289ca4c0679034e6c8465"
  blueprint_digest: "1cb1db7445154610907f2e55b328e1e50b1373f066a4722259661fd4430792f1"
  evidence_refs:
    - ".agentplane/tasks/202612031037-37DDVB/README.md"
    - ".agentplane/tasks/202612031037-37DDVB/quality/20261203-122455666-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612031037-37DDVB/quality/20261203-122455666-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612031037-37DDVB/quality/20261203-122455666-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612031037-37DDVB/blueprint/resolved-snapshot.json"
    - "output/calc-next/fill-final-focused.log"
    - "output/calc-next/fill-final-chromium.log"
    - "output/calc-next/fill-provenance.log"
  findings:
    - "The mounted tests cover the original dependency, hidden-row, and input-line regressions. Chromium verified the live edit and focus routes."
commit:
  hash: "1ba1d996d374cb65ff7289ca4c0679034e6c8465"
  message: "✨ 37DDVB calc: connect native directional fill"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: 20 final targeted cases, the broader related cases with the one timed-out test passing on rerun, real Chromium keyboard/menu fill and Undo, and static and provenance checks."
events:
  -
    type: "status"
    at: "2026-12-03T10:38:04.105Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-03T12:24:38.148Z"
    author: "CODER"
    state: "ok"
    note: "20 final targeted cases passed including three pinned regressions, shared formula spans, source ownership, and matrix and protection guards. The broader run passed 80 cases and its one timeout passed on rerun. Chromium verified Ctrl+D, live input line, actual Sheet menu, grid focus and Undo. Office static and provenance checks passed."
  -
    type: "status"
    at: "2026-12-03T12:25:58.030Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 20 final targeted cases, the broader related cases with the one timed-out test passing on rerun, real Chromium keyboard/menu fill and Undo, and static and provenance checks."
doc_version: 3
doc_updated_at: "2026-12-03T12:25:58.031Z"
doc_updated_by: "CODER"
description: "Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions."
sections:
  Summary: |-
    Connect the native Calc directional fill commands

    Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions.
  Scope: |-
    - In scope: Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions.
    - Out of scope: unrelated refactors not required for "Connect the native Calc directional fill commands".
  Plan: "Connect the original Fill Down, Up, Right and Left slots through GetBlockState and ScViewFunc to ScDocFunc::FillSimple and its native operation. Port the simple branch of document and table fill with adjacent-strip expansion, live mark membership, source edge checks, hidden-cell behavior, relative formulas and existing native cell and attribute owners. Reuse native snapshots and Autofill history semantics for a single undo/redo step and refresh the active input line through the view. Cover the pinned directional regressions and real browser commands. Numerical series, the fill handle and Fill Sheets are independent features."
  Verify Steps: |-
    1. Run Calc tests for the original Sheet Fill Cells commands and their slot state using the pinned tdf54197, tdf48274, tdf94208 and grouped-sheet selections. Expect adjacent and rectangular fill, hidden-cell behavior, dependent calculation and live input-line refresh.
    2. Run focused core and browser tests for copied content and attributes, relative formulas, selection admission and history. Expect protected and matrix fragments to remain intact, and undo/redo to apply once across selected sheets.
    3. Exercise the Sheet menu and Ctrl+D in Chromium with a visible formula bar. Expect adjacent fill and the selected input line to agree, keyboard focus to return to the worksheet, and Undo to restore the original value.
    4. Run office typecheck, scoped ESLint, Prettier, JSDoc, module boundaries, file-size, runtime and source provenance, and Git diff checks. Record focused evidence.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-03T12:24:38.148Z — VERIFY — ok

    By: CODER

    Note: 20 final targeted cases passed including three pinned regressions, shared formula spans, source ownership, and matrix and protection guards. The broader run passed 80 cases and its one timeout passed on rerun. Chromium verified Ctrl+D, live input line, actual Sheet menu, grid focus and Undo. Office static and provenance checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T12:24:37.559Z, excerpt_hash=sha256:e70324d136933c9f3c6e0f1c170ce2155a4719e9d3cabdcf81d42e4eed271b51

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031037-37DDVB/blueprint/resolved-snapshot.json
    - old_digest: 1cb1db7445154610907f2e55b328e1e50b1373f066a4722259661fd4430792f1
    - current_digest: 1cb1db7445154610907f2e55b328e1e50b1373f066a4722259661fd4430792f1
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612031037-37DDVB

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612031037-37DDVB
    - diagnostic_command: none
    - source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
    - freshness: route=computed_local remote=remote_skipped
    - repeat_allowed: false
    - repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
    - risks: none

    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-fill-simple.test.tsx src/sc/browser/presentation/calc-recalculation.test.tsx src/sc/source/core/data/clipboard-formula-clone.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose` from `apps/office`. Result pass. Evidence 20 tests including pinned tdf54197, tdf48274 and tdf94208, keyboard and menu dispatch, ownership of repeated text, full source patterns, protected and matrix edges, grouped-sheet undo, relative formula spans and native Repeat.
    - The broader affected-module run covered input mode, recalculation, matrix entry, sheet protection, outlines, cell styles, transliteration, undo snapshots, conditional pattern copying and directional fill. Evidence 80 passes and one formula-preview timeout during the first pass. The named formula-preview case passed in the final focused run.
    - Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` plus Chromium keyboard and Sheet menu checks. Result pass. Evidence Ctrl+D filled the adjacent cell and refreshed its input line. Sheet / Fill Cells filled A2 and A3 from A1, returned focus to the grid, and Undo cleared both cells.
    - Command `npm run typecheck --workspace @vite-office/office -- --incremental` plus scoped ESLint, Prettier, JSDoc, module boundaries, authored file-size, source provenance, runtime semantics and `git diff --check`. Result pass. Evidence 14 authored files, 13 provenance modules and 39 resolved capability markers.
    - CALC-996 records the pinned empty-source behavior when the destination intersects a hidden row or column. The application preserves both source branches and exercises the filtered case.
    - The upstream Graphify index exceeds the local Graphify JSON cap. The local graph located the existing owners and the pinned source supplied the fill implementation and test details.
id_source: "generated"
---
## Summary

Connect the native Calc directional fill commands

Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions.

## Scope

- In scope: Connect Fill Down, Up, Right and Left to the pinned FillSimple operation, original worksheet slot state, marked-sheet ranges, relative cell references and one-step undo/redo. Refresh the input line after a fill and verify pinned Calc regressions.
- Out of scope: unrelated refactors not required for "Connect the native Calc directional fill commands".

## Plan

Connect the original Fill Down, Up, Right and Left slots through GetBlockState and ScViewFunc to ScDocFunc::FillSimple and its native operation. Port the simple branch of document and table fill with adjacent-strip expansion, live mark membership, source edge checks, hidden-cell behavior, relative formulas and existing native cell and attribute owners. Reuse native snapshots and Autofill history semantics for a single undo/redo step and refresh the active input line through the view. Cover the pinned directional regressions and real browser commands. Numerical series, the fill handle and Fill Sheets are independent features.

## Verify Steps

1. Run Calc tests for the original Sheet Fill Cells commands and their slot state using the pinned tdf54197, tdf48274, tdf94208 and grouped-sheet selections. Expect adjacent and rectangular fill, hidden-cell behavior, dependent calculation and live input-line refresh.
2. Run focused core and browser tests for copied content and attributes, relative formulas, selection admission and history. Expect protected and matrix fragments to remain intact, and undo/redo to apply once across selected sheets.
3. Exercise the Sheet menu and Ctrl+D in Chromium with a visible formula bar. Expect adjacent fill and the selected input line to agree, keyboard focus to return to the worksheet, and Undo to restore the original value.
4. Run office typecheck, scoped ESLint, Prettier, JSDoc, module boundaries, file-size, runtime and source provenance, and Git diff checks. Record focused evidence.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-03T12:24:38.148Z — VERIFY — ok

By: CODER

Note: 20 final targeted cases passed including three pinned regressions, shared formula spans, source ownership, and matrix and protection guards. The broader run passed 80 cases and its one timeout passed on rerun. Chromium verified Ctrl+D, live input line, actual Sheet menu, grid focus and Undo. Office static and provenance checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T12:24:37.559Z, excerpt_hash=sha256:e70324d136933c9f3c6e0f1c170ce2155a4719e9d3cabdcf81d42e4eed271b51

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612031037-37DDVB/blueprint/resolved-snapshot.json
- old_digest: 1cb1db7445154610907f2e55b328e1e50b1373f066a4722259661fd4430792f1
- current_digest: 1cb1db7445154610907f2e55b328e1e50b1373f066a4722259661fd4430792f1
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612031037-37DDVB

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612031037-37DDVB
- diagnostic_command: none
- source_of_truth: route=task_next_action diagnostic=task_next_action remote=not_checked
- freshness: route=computed_local remote=remote_skipped
- repeat_allowed: false
- repeat_stop_condition: do not repeat task verify-show; complete the approved semantic work and verification before recomputing the route
- risks: none

<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-fill-simple.test.tsx src/sc/browser/presentation/calc-recalculation.test.tsx src/sc/source/core/data/clipboard-formula-clone.test.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose` from `apps/office`. Result pass. Evidence 20 tests including pinned tdf54197, tdf48274 and tdf94208, keyboard and menu dispatch, ownership of repeated text, full source patterns, protected and matrix edges, grouped-sheet undo, relative formula spans and native Repeat.
- The broader affected-module run covered input mode, recalculation, matrix entry, sheet protection, outlines, cell styles, transliteration, undo snapshots, conditional pattern copying and directional fill. Evidence 80 passes and one formula-preview timeout during the first pass. The named formula-preview case passed in the final focused run.
- Command `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort` plus Chromium keyboard and Sheet menu checks. Result pass. Evidence Ctrl+D filled the adjacent cell and refreshed its input line. Sheet / Fill Cells filled A2 and A3 from A1, returned focus to the grid, and Undo cleared both cells.
- Command `npm run typecheck --workspace @vite-office/office -- --incremental` plus scoped ESLint, Prettier, JSDoc, module boundaries, authored file-size, source provenance, runtime semantics and `git diff --check`. Result pass. Evidence 14 authored files, 13 provenance modules and 39 resolved capability markers.
- CALC-996 records the pinned empty-source behavior when the destination intersects a hidden row or column. The application preserves both source branches and exercises the filtered case.
- The upstream Graphify index exceeds the local Graphify JSON cap. The local graph located the existing owners and the pinned source supplied the fill implementation and test details.
