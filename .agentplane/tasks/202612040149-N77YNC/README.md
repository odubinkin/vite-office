---
id: "202612040149-N77YNC"
title: "Move Calc column stores for horizontal structural edits"
result_summary: "Connected Calc horizontal structural operations and their native mdds transfer."
status: "DONE"
priority: "high"
owner: "CODER"
revision: 10
origin:
  system: "manual"
depends_on:
  - "202612040123-GM1T3K"
tags:
  - "calc"
  - "core"
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-04T01:50:11.097Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-04T02:09:27.167Z"
  updated_by: "CODER"
  note: "90 focused Calc and 98 focused shared mdds tests passed. The final 12 column tests passed after the FilterData contract alignment. TypeScript, scoped lint and formatting, JSDoc, size, boundaries, provenance and diff checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-04T02:09:28.885Z"
  updated_by: "EVALUATOR"
  note: "The original horizontal column store, reference and geometry paths are connected and verified through the actual Calc workbook."
  evaluated_sha: "796a356ffe82d0c17c4a054bbe016b9cd28712db"
  blueprint_digest: "b626c2b41619b054f58707dfd5c6401500b57f274895350e2affeaa3916cc778"
  evidence_refs:
    - ".agentplane/tasks/202612040149-N77YNC/README.md"
    - ".agentplane/tasks/202612040149-N77YNC/quality/20261204-020928885-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612040149-N77YNC/quality/20261204-020928885-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612040149-N77YNC/quality/20261204-020928885-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612040149-N77YNC/blueprint/resolved-snapshot.json"
    - "output/calc-next/colmove-verified-calc.log"
    - "output/calc-next/colmove-final-columns.log"
    - "output/calc-next/colmove-verified-shared.log"
    - "output/calc-next/colmove-provenance.log"
  findings:
    - "Original whole-height skips and partial moves retain worksheet ownership, notes, formatting, broadcasters and shared formulas."
    - "Three suspicious native behaviors are explicitly preserved and documented. Native mdds transfer and the original Calc column regressions pass."
commit:
  hash: "796a356ffe82d0c17c4a054bbe016b9cd28712db"
  message: "✨ N77YNC calc: move horizontal column stores and references"
comments:
  -
    author: "CODER"
    body: "Start: port native column store moves and the horizontal document operation."
  -
    author: "CODER"
    body: "Verified: ported native column and strip movement through real column stores, horizontal references and sheet geometry. 188 focused tests passed."
events:
  -
    type: "status"
    at: "2026-12-04T01:50:11.743Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: port native column store moves and the horizontal document operation."
  -
    type: "verify"
    at: "2026-12-04T02:09:27.167Z"
    author: "CODER"
    state: "ok"
    note: "90 focused Calc and 98 focused shared mdds tests passed. The final 12 column tests passed after the FilterData contract alignment. TypeScript, scoped lint and formatting, JSDoc, size, boundaries, provenance and diff checks passed."
  -
    type: "status"
    at: "2026-12-04T02:11:21.220Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: ported native column and strip movement through real column stores, horizontal references and sheet geometry. 188 focused tests passed."
doc_version: 3
doc_updated_at: "2026-12-04T02:11:21.221Z"
doc_updated_by: "CODER"
description: "Port original ScColumn::SwapCol and MoveTo, table-wide and partial horizontal row-strip storage moves, original geometry and attribute inheritance, and their integration with ScDocument InsertCol and DeleteCol reference phases. Verify real formulas, notes, broadcasts and shifted column metadata before exposing column commands."
sections:
  Summary: |-
    Move Calc column stores for horizontal structural edits

    Port original ScColumn::SwapCol and MoveTo, table-wide and partial horizontal row-strip storage moves, original geometry and attribute inheritance, and their integration with ScDocument InsertCol and DeleteCol reference phases. Verify real formulas, notes, broadcasts and shifted column metadata before exposing column commands.
  Scope: "Implement the native horizontal structural store, ScTable and ScDocument paths. Support contiguous or selected sheets and partial row strips, original column width/flags, visibility, pagination, outlines, conditional ranges, formula/listener and sparse undo-reference phases. UI commands, dialog edits and FitBlock execution are follow-on integration."
  Plan: "Map native C++ table, column, reference and listener owners via Graphify and pinned sources. Port horizontal cell and attributes movement, geometry admission, and column insert/delete core phases on the actual Calc document. Port related native structural and reference tests and run the declared targeted checks."
  Verify Steps: "1. Run focused Calc core tests for whole-column and partial horizontal operations, edge admission, formula/reference listeners, notes and shifted column geometry. 2. Run office typecheck, scoped lint, format, JSDoc, size, module boundaries, provenance and diff checks. 3. Compare original operation sequencing and bounds with the pinned core and record residual differences."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-04T02:09:27.167Z — VERIFY — ok

    By: CODER

    Note: 90 focused Calc and 98 focused shared mdds tests passed. The final 12 column tests passed after the FilterData contract alignment. TypeScript, scoped lint and formatting, JSDoc, size, boundaries, provenance and diff checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T02:09:26.239Z, excerpt_hash=sha256:df51d38224c643f1cb02711e7ebc3d751e238b4cae6c7efb8c80b8ca7abbb0f4

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040149-N77YNC/blueprint/resolved-snapshot.json
    - old_digest: b626c2b41619b054f58707dfd5c6401500b57f274895350e2affeaa3916cc778
    - current_digest: b626c2b41619b054f58707dfd5c6401500b57f274895350e2affeaa3916cc778
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612040149-N77YNC

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612040149-N77YNC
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
    The real ScDocument InsertCol and DeleteCol paths update broadcast areas, token/reference owners, whole-table or partial-row stores, and listener state in source order. ScColumn SwapCol moves cells, attributes, text attributes, broadcasters and notes together, preserving their ownership and formula positions. ScColumn MoveTo transfers only the selected row strip using the original mdds block operations. The table owns width and flag inheritance, hidden and filtered column segments, outline and manual breaks and conditional range extension. FitBlock admission uses the same native TestInsertCol owner. Whole-column deletion uses the native ALL mask to remove each represented payload.

    CALC-1007 records first-chunk reuse for disjoint selected sheets. CALC-1008 records note-only terminal columns passing the admission check and exchanging their note into an inserted column. CALC-1009 records the original width-copy bound at the right edge. All three are preserved and covered by the new Calc regression tests. The pinned LibreOffice Graphify index resolved ScColumn::SwapCol and MoveTo, ScTable::InsertCol and DeleteCol, and both ScDocument operations before confirming their implementation in the pinned sources.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/source/core/data/document.columns.test.ts src/sc/source/core/data/document.rows.test.ts src/sc/source/core/data/document.fit-block.test.ts src/sc/source/core/data/document.reference-shift.test.ts src/sc/source/core/data/column.shift.test.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/data/clipboard-deletion.test.ts src/sc/source/core/data/conditional-copy.test.ts src/sc/source/core/data/compressedarray.test.ts src/sc/browser/presentation/calc-row-edit.test.tsx`.
    - Result: pass.
    - Evidence: 90 tests across 10 suites in `output/calc-next/colmove-verified-calc.log`. The final native FilterData method naming and output contract were followed by a re-run of `src/sc/source/core/data/document.columns.test.ts` with the same options. All 12 column checks passed in `output/calc-next/colmove-final-columns.log`.
    - Scope: original whole and partial column movement, sparse reference undo, moved notes and formatting, formula and broadcaster ownership, right-edge behavior, and unchanged adjacent row and clipboard operations.

    - Command: `cd apps/office && ../../node_modules/.bin/vitest run --config vitest.shared.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/external/mdds/include/mdds/multi_type_vector/soa/container-transfer.test.ts src/external/mdds/include/mdds/multi_type_vector/soa/container.test.ts src/external/mdds/include/mdds/multi_type_vector/soa/container-range.test.ts src/external/mdds/include/mdds/multi_type_vector/soa/container-range-owned.test.ts src/external/mdds/include/mdds/multi_type_vector/soa/container-set-owned.test.ts src/external/mdds/include/mdds/multi_type_vector/object_value_ownership.test.ts`.
    - Result: pass.
    - Evidence: 98 tests across six files in `output/calc-next/colmove-verified-shared.log`.
    - Scope: native mdds managed values, whole and partial block transfers, destination overwrite, boundary merges, and prior block and object ownership checks.

    - Command: `cd apps/office && npm run typecheck`. From root: `npm run check:file-size`, `node scripts/check-module-boundaries.mjs`, `node output/calc-next/colmove-jsdoc.mjs`, `./node_modules/.bin/tsx output/calc-next/colmove-provenance.ts`, scoped ESLint and Prettier, and `git diff --check`.
    - Result: pass.
    - Evidence: `output/calc-next/colmove-{typecheck-final,lint-final,format-final,jsdoc,size,boundaries,provenance,final-diff}.log`. Provenance verified 15 runtime modules with zero semantic violations and resolved 57 evidence markers.
    - Scope: changed authored files, module boundaries, Calc issue documentation, and pinned source and registry mappings.

    This core work supplies the horizontal methods for upcoming Calc column and cell-shift commands and for linked-area FitBlock execution. Drawing captions, LOK notifications and Sparkline cells remain at their respective native service boundary. Only targeted suites ran.
id_source: "generated"
---
## Summary

Move Calc column stores for horizontal structural edits

Port original ScColumn::SwapCol and MoveTo, table-wide and partial horizontal row-strip storage moves, original geometry and attribute inheritance, and their integration with ScDocument InsertCol and DeleteCol reference phases. Verify real formulas, notes, broadcasts and shifted column metadata before exposing column commands.

## Scope

Implement the native horizontal structural store, ScTable and ScDocument paths. Support contiguous or selected sheets and partial row strips, original column width/flags, visibility, pagination, outlines, conditional ranges, formula/listener and sparse undo-reference phases. UI commands, dialog edits and FitBlock execution are follow-on integration.

## Plan

Map native C++ table, column, reference and listener owners via Graphify and pinned sources. Port horizontal cell and attributes movement, geometry admission, and column insert/delete core phases on the actual Calc document. Port related native structural and reference tests and run the declared targeted checks.

## Verify Steps

1. Run focused Calc core tests for whole-column and partial horizontal operations, edge admission, formula/reference listeners, notes and shifted column geometry. 2. Run office typecheck, scoped lint, format, JSDoc, size, module boundaries, provenance and diff checks. 3. Compare original operation sequencing and bounds with the pinned core and record residual differences.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-04T02:09:27.167Z — VERIFY — ok

By: CODER

Note: 90 focused Calc and 98 focused shared mdds tests passed. The final 12 column tests passed after the FilterData contract alignment. TypeScript, scoped lint and formatting, JSDoc, size, boundaries, provenance and diff checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-04T02:09:26.239Z, excerpt_hash=sha256:df51d38224c643f1cb02711e7ebc3d751e238b4cae6c7efb8c80b8ca7abbb0f4

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612040149-N77YNC/blueprint/resolved-snapshot.json
- old_digest: b626c2b41619b054f58707dfd5c6401500b57f274895350e2affeaa3916cc778
- current_digest: b626c2b41619b054f58707dfd5c6401500b57f274895350e2affeaa3916cc778
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612040149-N77YNC

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612040149-N77YNC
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

The real ScDocument InsertCol and DeleteCol paths update broadcast areas, token/reference owners, whole-table or partial-row stores, and listener state in source order. ScColumn SwapCol moves cells, attributes, text attributes, broadcasters and notes together, preserving their ownership and formula positions. ScColumn MoveTo transfers only the selected row strip using the original mdds block operations. The table owns width and flag inheritance, hidden and filtered column segments, outline and manual breaks and conditional range extension. FitBlock admission uses the same native TestInsertCol owner. Whole-column deletion uses the native ALL mask to remove each represented payload.

CALC-1007 records first-chunk reuse for disjoint selected sheets. CALC-1008 records note-only terminal columns passing the admission check and exchanging their note into an inserted column. CALC-1009 records the original width-copy bound at the right edge. All three are preserved and covered by the new Calc regression tests. The pinned LibreOffice Graphify index resolved ScColumn::SwapCol and MoveTo, ScTable::InsertCol and DeleteCol, and both ScDocument operations before confirming their implementation in the pinned sources.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/source/core/data/document.columns.test.ts src/sc/source/core/data/document.rows.test.ts src/sc/source/core/data/document.fit-block.test.ts src/sc/source/core/data/document.reference-shift.test.ts src/sc/source/core/data/column.shift.test.ts src/sc/source/core/data/column.structural.test.ts src/sc/source/core/data/clipboard-deletion.test.ts src/sc/source/core/data/conditional-copy.test.ts src/sc/source/core/data/compressedarray.test.ts src/sc/browser/presentation/calc-row-edit.test.tsx`.
- Result: pass.
- Evidence: 90 tests across 10 suites in `output/calc-next/colmove-verified-calc.log`. The final native FilterData method naming and output contract were followed by a re-run of `src/sc/source/core/data/document.columns.test.ts` with the same options. All 12 column checks passed in `output/calc-next/colmove-final-columns.log`.
- Scope: original whole and partial column movement, sparse reference undo, moved notes and formatting, formula and broadcaster ownership, right-edge behavior, and unchanged adjacent row and clipboard operations.

- Command: `cd apps/office && ../../node_modules/.bin/vitest run --config vitest.shared.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/external/mdds/include/mdds/multi_type_vector/soa/container-transfer.test.ts src/external/mdds/include/mdds/multi_type_vector/soa/container.test.ts src/external/mdds/include/mdds/multi_type_vector/soa/container-range.test.ts src/external/mdds/include/mdds/multi_type_vector/soa/container-range-owned.test.ts src/external/mdds/include/mdds/multi_type_vector/soa/container-set-owned.test.ts src/external/mdds/include/mdds/multi_type_vector/object_value_ownership.test.ts`.
- Result: pass.
- Evidence: 98 tests across six files in `output/calc-next/colmove-verified-shared.log`.
- Scope: native mdds managed values, whole and partial block transfers, destination overwrite, boundary merges, and prior block and object ownership checks.

- Command: `cd apps/office && npm run typecheck`. From root: `npm run check:file-size`, `node scripts/check-module-boundaries.mjs`, `node output/calc-next/colmove-jsdoc.mjs`, `./node_modules/.bin/tsx output/calc-next/colmove-provenance.ts`, scoped ESLint and Prettier, and `git diff --check`.
- Result: pass.
- Evidence: `output/calc-next/colmove-{typecheck-final,lint-final,format-final,jsdoc,size,boundaries,provenance,final-diff}.log`. Provenance verified 15 runtime modules with zero semantic violations and resolved 57 evidence markers.
- Scope: changed authored files, module boundaries, Calc issue documentation, and pinned source and registry mappings.

This core work supplies the horizontal methods for upcoming Calc column and cell-shift commands and for linked-area FitBlock execution. Drawing captions, LOK notifications and Sparkline cells remain at their respective native service boundary. Only targeted suites ran.
