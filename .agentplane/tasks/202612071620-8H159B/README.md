---
id: "202612071620-8H159B"
title: "Connect Calc native Goal Seek dialog and document solver"
result_summary: "Connected native Goal Seek with exact pinned workbook cases, live calculation precision, remembered input and accepted-value Undo; retained CALC-1086 through CALC-1088."
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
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
  updated_at: "2026-12-07T16:21:15.570Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-12-07T16:57:32.290Z"
  updated_by: "CODER"
  note: "120 latest cases in 23 affected suites; 35 passed in the final seven suites, including all pinned Goal Seek cases. All scoped static and provenance checks passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-12-07T16:57:33.528Z"
  updated_by: "EVALUATOR"
  note: "Native Calc Goal Seek solver, Sfx slots, ref dialog and XGoalSeek verified."
  evaluated_sha: "93691331f8f0635803162198c65a28bd1b1f2171"
  blueprint_digest: "d9fcea6b42302c4351904f45938ae007554b839c9749d84a20d38e2c0a7bab38"
  evidence_refs:
    - ".agentplane/tasks/202612071620-8H159B/README.md"
    - ".agentplane/tasks/202612071620-8H159B/quality/20261207-165733528-recovery-context/quality-report.json"
    - ".agentplane/tasks/202612071620-8H159B/quality/20261207-165733528-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202612071620-8H159B/quality/20261207-165733528-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202612071620-8H159B/blueprint/resolved-snapshot.json"
    - "output/calc-next/goalseek-related-tests.log"
    - "output/calc-next/goalseek-final-tests.log"
    - "output/calc-next/goalseek-provenance.log"
  findings:
    - "Original four model tests and mounted goalSeek.ods source UI pass, including exact long-chain value; restored scalar and formula precision-as-shown paths, worksheet reference ownership, confirmation and numeric Undo."
commit:
  hash: "93691331f8f0635803162198c65a28bd1b1f2171"
  message: "✨ 8H159B calc: connect native Goal Seek"
comments:
  -
    author: "CODER"
    body: "Start: continue direct-mode task in current checkout."
  -
    author: "CODER"
    body: "Verified: original Goal Seek solver, dialog, native reference projection and XGoalSeek; 120 affected tests and all scoped checks."
events:
  -
    type: "status"
    at: "2026-12-07T16:24:29.421Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
  -
    type: "verify"
    at: "2026-12-07T16:57:32.290Z"
    author: "CODER"
    state: "ok"
    note: "120 latest cases in 23 affected suites; 35 passed in the final seven suites, including all pinned Goal Seek cases. All scoped static and provenance checks passed."
  -
    type: "status"
    at: "2026-12-07T16:59:09.009Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: original Goal Seek solver, dialog, native reference projection and XGoalSeek; 120 affected tests and all scoped checks."
doc_version: 3
doc_updated_at: "2026-12-07T16:59:09.010Z"
doc_updated_by: "CODER"
description: "Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface."
sections:
  Summary: |-
    Connect Calc native Goal Seek dialog and document solver

    Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface.
  Scope: |-
    - In scope: Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface.
    - Out of scope: unrelated refactors not required for "Connect Calc native Goal Seek dialog and document solver".
  Plan: "Connect the original Tools > Goal Seek dialog and result confirmation to the Calc document and native calculation owners. Implement the consumed ScDocument::Solver procedure using the actual formula cell, locale number formatter, direct trial value and dependency invalidation, restoring the original cell and document state before applying anything. Restore native workbook Goal Seek settings and source validation order, ScSolveParam/ScSolveItem, Sfx dialog and solve slot, source range picking/focus and confirmation default. Route accepted results through native EnterValue and Undo. Implement the original XGoalSeek seekGoal owner using the same document result semantics for pinned model tests. Retain the existing stack-specific browser save and input policy. Port the pinned blank, long-cycle, empty variable and failure regressions and UI fixture including remembered settings and rejected confirmation. Run only affected tests on one worker and scoped static checks."
  Verify Steps: |-
    1. Compare the source solver steps with the pinned implementation and verify tolerance, numerical formatting, nonconvergence, empty and typed source restoration, automatic calculation, document revision behavior, and UNO result and divergence fields.
    2. Verify source Tools slot, modeless reference edits, original error order and messages, remembered formula/target/variable settings, native exact and approximate question text, default No, actual EnterValue and Undo through the mounted Calc view. Port and run applicable GoalSeekTest.cxx and goalSeek.py fixtures.
    3. Run only affected solver, formula and dependency calculation, UNO model, history, modal/reference dialog and ODS fixture suites with one Vitest worker. Run typecheck, ESLint, Prettier, docs, resources, module boundaries, source tree, file size, scoped provenance and whitespace checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-12-07T16:57:32.290Z — VERIFY — ok

    By: CODER

    Note: 120 latest cases in 23 affected suites; 35 passed in the final seven suites, including all pinned Goal Seek cases. All scoped static and provenance checks passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T16:57:31.579Z, excerpt_hash=sha256:332bbc1ac39e65f65e3d31943d0840973dafc307904321135c76ec633654f33f

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071620-8H159B/blueprint/resolved-snapshot.json
    - old_digest: d9fcea6b42302c4351904f45938ae007554b839c9749d84a20d38e2c0a7bab38
    - current_digest: d9fcea6b42302c4351904f45938ae007554b839c9749d84a20d38e2c0a7bab38
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202612071620-8H159B

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202612071620-8H159B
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
    - Command: from apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-goal-seek,calc-consolidation,calc-sampling,calc-options,calc-general-options,calc-pointer-selection,calc-pane-commands,calc-formula-autoinput,calc-number-format,calc-matrix-entry,calc-sheet-commands,calc-block-drag}.test.tsx src/sc/browser/presentation/calc-matrix-spill.test.ts src/sc/source/core/data/{documen4.goal-seek,document.reference-shift,clipboard-reference}.test.ts src/sc/source/core/tool/{interpr1.reference,interpr1.jump-matrix,interpr3.paired}.test.ts src/sc/source/ui/unoobj/{docuno,docuno-services}.test.ts src/sc/source/filter/xml/ods-formula-grammar.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`.
      Result: 119 passed across 23 affected suites. Evidence covers real scalar/reference and matrix computation, locale number formatting, mounted reference dialogs, original XGoalSeek cases, rendered Sfx commands and current ODS parsing.
    - Command: same configuration and environment for `src/sc/browser/presentation/{calc-goal-seek,calc-consolidation,calc-sampling,calc-pointer-selection,calc-pane-commands,calc-sheet-commands}.test.tsx src/sc/source/core/data/documen4.goal-seek.test.ts`.
      Result: 35 passed in the final seven suites. Combined latest count is 120 cases in 23 affected suites. The final run includes source RefEdit focus, actual sheet-qualified pointing, ordinary selection when the plain target owns focus, all four upstream model tests and the original goalSeek.ods UI fixture.
    - Findings: tdf37341 initially produced a different closest value. The worksheet enables precision as shown, and the scalar reference read and formula result owners omitted the corresponding source rounding. Both original calculation points are now connected to the existing RoundValueAsShown engine. The pinned 11778.08775 regression passes at the original numerical tolerance. Numeric trials preserve original content, dependent formula listeners, number formats and Undo.
    - Commands: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, and `git diff --check`.
      Result: pass. Native resource generation evidence covers 520 commands.
    - Command: `node_modules/.bin/tsx output/calc-next/goalseek-provenance.ts`.
      Result: pass. Evidence: 25 runtime/provenance modules, one capability, 69 resolved markers and zero semantic violations.
    - CALC-1086 through CALC-1088 record original attempted-input storage before validation, UNO success divergence sentinel and the zero-target initial error fallback. The workbench uses the existing numeric cell edit/undo operation for the accepted solution. Desktop wait/render and the full unrepresented UNO spreadsheet surface are outside this task. The full suite was excluded per user instruction.
id_source: "generated"
---
## Summary

Connect Calc native Goal Seek dialog and document solver

Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface.

## Scope

- In scope: Connect the original Tools Goal Seek through the native formula dependency calculation, document-owned dialog settings and reference picking, result confirmation, undo and XGoalSeek model interface.
- Out of scope: unrelated refactors not required for "Connect Calc native Goal Seek dialog and document solver".

## Plan

Connect the original Tools > Goal Seek dialog and result confirmation to the Calc document and native calculation owners. Implement the consumed ScDocument::Solver procedure using the actual formula cell, locale number formatter, direct trial value and dependency invalidation, restoring the original cell and document state before applying anything. Restore native workbook Goal Seek settings and source validation order, ScSolveParam/ScSolveItem, Sfx dialog and solve slot, source range picking/focus and confirmation default. Route accepted results through native EnterValue and Undo. Implement the original XGoalSeek seekGoal owner using the same document result semantics for pinned model tests. Retain the existing stack-specific browser save and input policy. Port the pinned blank, long-cycle, empty variable and failure regressions and UI fixture including remembered settings and rejected confirmation. Run only affected tests on one worker and scoped static checks.

## Verify Steps

1. Compare the source solver steps with the pinned implementation and verify tolerance, numerical formatting, nonconvergence, empty and typed source restoration, automatic calculation, document revision behavior, and UNO result and divergence fields.
2. Verify source Tools slot, modeless reference edits, original error order and messages, remembered formula/target/variable settings, native exact and approximate question text, default No, actual EnterValue and Undo through the mounted Calc view. Port and run applicable GoalSeekTest.cxx and goalSeek.py fixtures.
3. Run only affected solver, formula and dependency calculation, UNO model, history, modal/reference dialog and ODS fixture suites with one Vitest worker. Run typecheck, ESLint, Prettier, docs, resources, module boundaries, source tree, file size, scoped provenance and whitespace checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-12-07T16:57:32.290Z — VERIFY — ok

By: CODER

Note: 120 latest cases in 23 affected suites; 35 passed in the final seven suites, including all pinned Goal Seek cases. All scoped static and provenance checks passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-12-07T16:57:31.579Z, excerpt_hash=sha256:332bbc1ac39e65f65e3d31943d0840973dafc307904321135c76ec633654f33f

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202612071620-8H159B/blueprint/resolved-snapshot.json
- old_digest: d9fcea6b42302c4351904f45938ae007554b839c9749d84a20d38e2c0a7bab38
- current_digest: d9fcea6b42302c4351904f45938ae007554b839c9749d84a20d38e2c0a7bab38
- route_changed: no
- safe_command: agentplane blueprint snapshot 202612071620-8H159B

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202612071620-8H159B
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

- Command: from apps/office, `NODE_OPTIONS=--max-old-space-size=1536 ../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts --maxWorkers=1 --testTimeout=90000 --reporter=verbose src/sc/browser/presentation/{calc-goal-seek,calc-consolidation,calc-sampling,calc-options,calc-general-options,calc-pointer-selection,calc-pane-commands,calc-formula-autoinput,calc-number-format,calc-matrix-entry,calc-sheet-commands,calc-block-drag}.test.tsx src/sc/browser/presentation/calc-matrix-spill.test.ts src/sc/source/core/data/{documen4.goal-seek,document.reference-shift,clipboard-reference}.test.ts src/sc/source/core/tool/{interpr1.reference,interpr1.jump-matrix,interpr3.paired}.test.ts src/sc/source/ui/unoobj/{docuno,docuno-services}.test.ts src/sc/source/filter/xml/ods-formula-grammar.test.ts src/sc/uiconfig/scalc/ui-resources.test.tsx`.
  Result: 119 passed across 23 affected suites. Evidence covers real scalar/reference and matrix computation, locale number formatting, mounted reference dialogs, original XGoalSeek cases, rendered Sfx commands and current ODS parsing.
- Command: same configuration and environment for `src/sc/browser/presentation/{calc-goal-seek,calc-consolidation,calc-sampling,calc-pointer-selection,calc-pane-commands,calc-sheet-commands}.test.tsx src/sc/source/core/data/documen4.goal-seek.test.ts`.
  Result: 35 passed in the final seven suites. Combined latest count is 120 cases in 23 affected suites. The final run includes source RefEdit focus, actual sheet-qualified pointing, ordinary selection when the plain target owns focus, all four upstream model tests and the original goalSeek.ods UI fixture.
- Findings: tdf37341 initially produced a different closest value. The worksheet enables precision as shown, and the scalar reference read and formula result owners omitted the corresponding source rounding. Both original calculation points are now connected to the existing RoundValueAsShown engine. The pinned 11778.08775 regression passes at the original numerical tolerance. Numeric trials preserve original content, dependent formula listeners, number formats and Undo.
- Commands: `npm run typecheck`, scoped ESLint and Prettier, `npm run check:docs`, `npm run check:calc-resources`, `npm run check:dependencies`, `npm run check:file-size`, `npm run check:source-tree`, and `git diff --check`.
  Result: pass. Native resource generation evidence covers 520 commands.
- Command: `node_modules/.bin/tsx output/calc-next/goalseek-provenance.ts`.
  Result: pass. Evidence: 25 runtime/provenance modules, one capability, 69 resolved markers and zero semantic violations.
- CALC-1086 through CALC-1088 record original attempted-input storage before validation, UNO success divergence sentinel and the zero-target initial error fallback. The workbench uses the existing numeric cell edit/undo operation for the accepted solution. Desktop wait/render and the full unrepresented UNO spreadsheet surface are outside this task. The full suite was excluded per user instruction.
