---
id: "202612030518-K73DD8"
title: "Connect whole-matrix cut and worksheet paste history"
result_summary: "Whole matrix Cut and Move preserve formulas, references, history and worksheet selection."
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
task_kind: "code"
mutation_scope: "code"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-12-03T05:18:41.202Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-03T05:31:05.083Z"
  updated_by: "CODER"
  note: "107 targeted tests across 13 files passed. Chromium confirmed real Cut/Paste, moved formulas and selection through both history actions. Typecheck, scoped checks, boundaries, size and source provenance passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-03T05:31:12.485Z"
  updated_by: "EVALUATOR"
  note: "The native cut, move and history boundaries now admit whole matrices and restore the corresponding worksheet blocks."
  evaluated_sha: "10d9dd452a7f18225d68927a75d1ed8e023dfe8c"
  blueprint_digest: "bdb11bb7a6b2dd44edbc4e923d5faf44079f1b3cb7022f3e71487bae6838807d"
  evidence_refs:
    - ".agentplane/tasks/202612030518-K73DD8/README.md"
    - ".agentplane/tasks/202612030518-K73DD8/quality/20261203-053112485-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612030518-K73DD8/quality/20261203-053112485-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612030518-K73DD8/quality/20261203-053112485-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612030518-K73DD8/blueprint/resolved-snapshot.json"
    - "output/calc-next/K73DD8-tests-final.log"
    - "output/calc-next/K73DD8-provenance.log"
  findings:
    - "Master and member references survive same-sheet and cross-sheet moves, dependent formulas follow the moved block, and tested whole-array history restores selection. The original live Cut and single-range paste spill timing is recorded."
commit:
  hash: "10d9dd452a7f18225d68927a75d1ed8e023dfe8c"
  message: "✨ K73DD8 calc: move whole matrices through Cut and history"
comments:
  -
    author: "CODER"
    body: "Start: admit and move whole matrices through the native worksheet cut path."
  -
    author: "CODER"
    body: "Verified: 107 targeted tests, native Chromium cut/paste and history, source pin and scoped gates."
events:
  -
    type: "status"
    at: "2026-12-03T05:18:41.823Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: admit and move whole matrices through the native worksheet cut path."
  -
    type: "verify"
    at: "2026-12-03T05:31:05.083Z"
    author: "CODER"
    state: "ok"
    note: "107 targeted tests across 13 files passed. Chromium confirmed real Cut/Paste, moved formulas and selection through both history actions. Typecheck, scoped checks, boundaries, size and source provenance passed."
  -
    type: "status"
    at: "2026-12-03T05:37:41.110Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: 107 targeted tests, native Chromium cut/paste and history, source pin and scoped gates."
doc_version: 3
doc_updated_at: "2026-12-03T05:37:41.112Z"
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
    ### 2026-12-03T05:31:05.083Z — VERIFY — ok

    By: CODER

    Note: 107 targeted tests across 13 files passed. Chromium confirmed real Cut/Paste, moved formulas and selection through both history actions. Typecheck, scoped checks, boundaries, size and source provenance passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T05:30:54.943Z, excerpt_hash=sha256:1fbf296baba289b12ae03df59a05db76c86c66e955ee3da198d081d586f377ae

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030518-K73DD8/blueprint/resolved-snapshot.json
    - old_digest: bdb11bb7a6b2dd44edbc4e923d5faf44079f1b3cb7022f3e71487bae6838807d
    - current_digest: bdb11bb7a6b2dd44edbc4e923d5faf44079f1b3cb7022f3e71487bae6838807d
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612030518-K73DD8

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612030518-K73DD8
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
### 2026-12-03T05:31:05.083Z — VERIFY — ok

By: CODER

Note: 107 targeted tests across 13 files passed. Chromium confirmed real Cut/Paste, moved formulas and selection through both history actions. Typecheck, scoped checks, boundaries, size and source provenance passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-03T05:30:54.943Z, excerpt_hash=sha256:1fbf296baba289b12ae03df59a05db76c86c66e955ee3da198d081d586f377ae

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612030518-K73DD8/blueprint/resolved-snapshot.json
- old_digest: bdb11bb7a6b2dd44edbc4e923d5faf44079f1b3cb7022f3e71487bae6838807d
- current_digest: bdb11bb7a6b2dd44edbc4e923d5faf44079f1b3cb7022f3e71487bae6838807d
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612030518-K73DD8

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612030518-K73DD8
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
