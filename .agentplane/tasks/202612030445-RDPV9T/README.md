---
id: "202612030445-RDPV9T"
title: "Connect Calc matrix spill reconciliation to worksheet edits"
result_summary: "Worksheet edits and history now reconcile blocked and expanded matrix formulas."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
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
  state: "ok"
  updated_at: "2026-12-03T04:56:20.814Z"
  updated_by: "CODER"
  note: "91 targeted tests passed across 15 files. Chromium confirmed blocker deletion, member edits and Undo/Redo. Typecheck, scoped lint/format/JSDoc, module boundaries, file size, source provenance and registry checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T04:56:26.493Z"
  updated_by: "EVALUATOR"
  note: "The matrix spill state reaches normal worksheet edits and history with pinned source behavior."
  evaluated_sha: "ad89e746f97dcadd0db8b363d6744ea3273268cd"
  blueprint_digest: "fcf5965924ecbb74403effc00bfdd988cbc38b04bbd94c6cd244abcc4d584fcd"
  evidence_refs:
    - ".agentplane/tasks/202612030445-RDPV9T/README.md"
    - ".agentplane/tasks/202612030445-RDPV9T/quality/20261203-045626493-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030445-RDPV9T/quality/20261203-045626493-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030445-RDPV9T/quality/20261203-045626493-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030445-RDPV9T/blueprint/resolved-snapshot.json"
    - "output/calc-next/RDPV9T-tests.log"
    - "output/calc-next/RDPV9T-provenance.log"
  findings:
    - "Deleting a blocker rebuilds actual matrix reference cells, typing into a reference collapses the output, and undo/redo reproduce both states. Static marked input remains fixed."
commit:
  hash: "ad89e746f97dcadd0db8b363d6744ea3273268cd"
  message: "✨ RDPV9T calc: reconcile matrix spills after worksheet edits"
comments:
  -
    author: "CODER"
    body: "Start: connect original Calc spill recovery and collapse to worksheet changes."
  -
    author: "CODER"
    body: "Verified: 91 targeted tests, Chromium worksheet editing and history, scoped checks and pinned provenance."
events:
  -
    type: "status"
    at: "2026-12-03T04:46:13.421Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect original Calc spill recovery and collapse to worksheet changes."
  -
    type: "verify"
    at: "2026-12-03T04:56:20.814Z"
    author: "CODER"
    state: "ok"
    note: "91 targeted tests passed across 15 files. Chromium confirmed blocker deletion, member edits and Undo/Redo. Typecheck, scoped lint/format/JSDoc, module boundaries, file size, source provenance and registry checks passed."
  -
    type: "status"
    at: "2026-12-03T04:58:04.292Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 91 targeted tests, Chromium worksheet editing and history, scoped checks and pinned provenance."
doc_version: 3
doc_updated_at: "2026-12-03T04:58:04.293Z"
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
    ### 2026-12-03T04:56:20.814Z — VERIFY — ok

    By: CODER

    Note: 91 targeted tests passed across 15 files. Chromium confirmed blocker deletion, member edits and Undo/Redo. Typecheck, scoped lint/format/JSDoc, module boundaries, file size, source provenance and registry checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T04:56:15.907Z, excerpt_hash=sha256:d96467e764bbab16499149f9eee2a5648b00c10dbb70e80e8a38cf022f6ac6b2

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030445-RDPV9T/blueprint/resolved-snapshot.json
    - old_digest: fcf5965924ecbb74403effc00bfdd988cbc38b04bbd94c6cd244abcc4d584fcd
    - current_digest: fcf5965924ecbb74403effc00bfdd988cbc38b04bbd94c6cd244abcc4d584fcd
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030445-RDPV9T

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030445-RDPV9T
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
### 2026-12-03T04:56:20.814Z — VERIFY — ok

By: CODER

Note: 91 targeted tests passed across 15 files. Chromium confirmed blocker deletion, member edits and Undo/Redo. Typecheck, scoped lint/format/JSDoc, module boundaries, file size, source provenance and registry checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T04:56:15.907Z, excerpt_hash=sha256:d96467e764bbab16499149f9eee2a5648b00c10dbb70e80e8a38cf022f6ac6b2

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030445-RDPV9T/blueprint/resolved-snapshot.json
- old_digest: fcf5965924ecbb74403effc00bfdd988cbc38b04bbd94c6cd244abcc4d584fcd
- current_digest: fcf5965924ecbb74403effc00bfdd988cbc38b04bbd94c6cd244abcc4d584fcd
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030445-RDPV9T

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030445-RDPV9T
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
