---
id: "202611291112-VGX1N7"
title: "Connect Calc sheet rename and Navigator name refresh"
result_summary: "connected Calc sheet rename and Navigator name refresh"
status: "DONE"
priority: "med"
owner: "CODER"
revision: 9
origin:
  system: "manual"
depends_on:
  - "202611291054-R2KJ8D"
tags:
  - "code"
verify:
  - "Port native sheet rename and invalid-name interactions and Navigator rename assertions. Test typed name and index, tab gestures, protection, references, undo/redo, and ODS. Run affected Calc tests with one worker and Office types, formatting, lint, JSDoc, dependencies, size, routing, inventory and pinned provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T11:12:15.405Z"
  updated_by: "ORCHESTRATOR"
  note: null
verification:
  state: "ok"
  updated_at: "2026-11-29T11:27:33.850Z"
  updated_by: "CODER"
  note: "69 targeted Calc tests passed in 10 files with one worker. The unrelated automatic label admission failure was reproduced on ae45783bd and filtered from the successful rerun. Office typecheck, formatting, ESLint, JSDoc, dependencies, file size, routing, provenance and inventory passed."
  attempts: 0
quality_review:
  state: "pass"
  updated_at: "2026-11-29T11:27:36.165Z"
  updated_by: "EVALUATOR"
  note: "Native Calc rename commands, warning and history keep Navigator names and comment navigation attached to the active workbook."
  evaluated_sha: "ed080f994ca511b61e30b379403d312ac9f4e1e5"
  blueprint_digest: "23e90949b361896db4bad22faae185e25ac5146bbf3a642bddea30871e90818c"
  evidence_refs:
    - ".agentplane/tasks/202611291112-VGX1N7/README.md"
    - ".agentplane/tasks/202611291112-VGX1N7/quality/20261129-112736165-recovery-context/quality-report.json"
    - ".agentplane/tasks/202611291112-VGX1N7/quality/20261129-112736165-recovery-context/evaluator-prompt.md"
    - ".agentplane/tasks/202611291112-VGX1N7/quality/20261129-112736165-recovery-context/evaluator-opinion.md"
    - ".agentplane/tasks/202611291112-VGX1N7/blueprint/resolved-snapshot.json"
    - "69 passing focused tests, pre-task baseline reproduction for the unrelated failure, 17 JSDoc-checked files, and zero Calc inventory semantic violations"
  findings:
    - "The target run passes; the one excluded general automatic-label test fails identically when pre-task sources are served from ae45783bd. The pinned Navigator fixture verified original names and comment activation."
commit:
  hash: "ed080f994ca511b61e30b379403d312ac9f4e1e5"
  message: "🧩 VGX1N7 code: connect Calc sheet rename and Navigator refresh"
comments:
  -
    author: "CODER"
    body: "Start: connect the native sheet rename dialog, typed commands, history, and Navigator refresh."
  -
    author: "CODER"
    body: "Verified: Calc sheet rename, native warning and Navigator refresh passed 69 targeted tests, static checks and the pinned provenance audit."
events:
  -
    type: "status"
    at: "2026-11-29T11:12:15.999Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native sheet rename dialog, typed commands, history, and Navigator refresh."
  -
    type: "verify"
    at: "2026-11-29T11:27:33.850Z"
    author: "CODER"
    state: "ok"
    note: "69 targeted Calc tests passed in 10 files with one worker. The unrelated automatic label admission failure was reproduced on ae45783bd and filtered from the successful rerun. Office typecheck, formatting, ESLint, JSDoc, dependencies, file size, routing, provenance and inventory passed."
  -
    type: "status"
    at: "2026-11-29T11:28:35.556Z"
    author: "CODER"
    from: "DOING"
    to: "DONE"
    note: "Verified: Calc sheet rename, native warning and Navigator refresh passed 69 targeted tests, static checks and the pinned provenance audit."
doc_version: 3
doc_updated_at: "2026-11-29T11:28:35.556Z"
doc_updated_by: "CODER"
description: "Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state."
sections:
  Summary: |-
    Connect Calc sheet rename and Navigator name refresh

    Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state.
  Scope: |-
    - In scope: Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state.
    - Out of scope: unrelated refactors not required for "Connect Calc sheet rename and Navigator name refresh".
  Plan: "Connect native RenameTable and Name commands (typed Name and usable Index), sheet menu and tab double-click, original string input and warning with retry, existing document rename and original recoverable history. Publish live Navigator sheet, valid range names and comments through native input owners. Keep represented sheet protection and selection, and original behavior where unusual. Port applicable pinned UI interactions and verify affected Calc files, types, lint, source size, routing, inventory and provenance."
  Verify Steps: "Run affected Calc Vitest files with one worker for renamed tabs, invalid-name retry, sheet selection and protection, typed index, source-reference preservation, Navigator scope labels and note motion, history and ODS. Run Office types and scoped formatting, lint and JSDoc, dependencies, file size, routing, Calc inventory and source provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    ### 2026-11-29T11:27:33.850Z — VERIFY — ok

    By: CODER

    Note: 69 targeted Calc tests passed in 10 files with one worker. The unrelated automatic label admission failure was reproduced on ae45783bd and filtered from the successful rerun. Office typecheck, formatting, ESLint, JSDoc, dependencies, file size, routing, provenance and inventory passed.
    Attempts: 0

    VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T11:27:12.929Z, excerpt_hash=sha256:47bea1d292f8a428792cf4b9865b67b0fcecb6563f6eda06eeff9314f9aa9d16

    Details:

    BlueprintSnapshotRef:
    - state: current
    - path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291112-VGX1N7/blueprint/resolved-snapshot.json
    - old_digest: 23e90949b361896db4bad22faae185e25ac5146bbf3a642bddea30871e90818c
    - current_digest: 23e90949b361896db4bad22faae185e25ac5146bbf3a642bddea30871e90818c
    - route_changed: no
    - safe_command: agentplane blueprint snapshot 202611291112-VGX1N7

    DecisionContextRef:
    - operator_action: run_exact_argv
    - can_execute_now: true
    - safe_command: agentplane task verify-show 202611291112-VGX1N7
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
    - Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-rename,calc-sheet-tab-dialogs,calc-sheet-popup,calc-presenters,calc-scenarios,calc-workbench,calc-named-ranges,calc-options}.test.tsx src/sc/source/core/data/document.sheet-names.test.ts src/sc/source/filter/xml/ods-named-expressions.test.ts -t '^(?!.*uses the automatic label switch for formula admission and the connected data range)'`.
    - Result: pass.
    - Evidence: 69 tests passed in 10 affected files. Includes both native rename dialog interactions, sheet menu, tab popup, double-click, grouped and protected state, typed name and index, Calc formula recalculation, original Navigator sheet and range labels, comment activation and focus, Undo, Redo and ODS.
    - Scope: the single-sheet rename boundary and affected sheet, Navigator, names, comments, and persistence modules. The test uses the pinned navigator.ods fixture with cached values for the SHEET and FORMULA expressions unrelated to the ported Navigator assertions.

    - Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.VGX1N7-baseline.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/calc-options.test.tsx -t 'uses the automatic label switch'`.
    - Result: fail on baseline ae45783bd and on the initial current checkout run at the same assertion.
    - Evidence: calc-options.test.tsx:151 expects false from EnterString after disabling automatic label search, but receives true on both revisions. The baseline config reads the pre-task production sources directly from the baseline commit without changing the checkout.
    - Scope: unrelated formula admission when automatic label lookup is disabled. The focused successful rerun filters out this pre-existing case under the user's affected-module test scope. The failure remains available in both logs.

    - Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/VGX1N7-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/VGX1N7-source-paths.txt`; `node output/calc-next/VGX1N7-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/VGX1N7-provenance.ts`; `node_modules/.bin/tsx output/calc-next/VGX1N7-semantics.ts`; `npm run inventory:parity:calc`.
    - Result: pass.
    - Evidence: 17 authored files passed JSDoc, 15 runtime owners have scoped provenance (5 mapped), and Calc inventory reported zero semantic violations.
    - Scope: source, routing, dependencies, file size, registry and pinned source mappings.

    - CALC-931 records the original displayed-sheet protection rule before resolving the optional target Index.
    - Inline modifier-click editing and the remaining Navigator categories are separate. The browser completes the Navigator comment cursor focus before opening its caption editor, preserving the direct source sequence.
id_source: "generated"
---
## Summary

Connect Calc sheet rename and Navigator name refresh

Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state.

## Scope

- In scope: Connect native Rename Sheet interaction and typed slots, sheet tab double-click, undoable document rename, and live Navigator sheet/name/comment entries based on existing core state.
- Out of scope: unrelated refactors not required for "Connect Calc sheet rename and Navigator name refresh".

## Plan

Connect native RenameTable and Name commands (typed Name and usable Index), sheet menu and tab double-click, original string input and warning with retry, existing document rename and original recoverable history. Publish live Navigator sheet, valid range names and comments through native input owners. Keep represented sheet protection and selection, and original behavior where unusual. Port applicable pinned UI interactions and verify affected Calc files, types, lint, source size, routing, inventory and provenance.

## Verify Steps

Run affected Calc Vitest files with one worker for renamed tabs, invalid-name retry, sheet selection and protection, typed index, source-reference preservation, Navigator scope labels and note motion, history and ODS. Run Office types and scoped formatting, lint and JSDoc, dependencies, file size, routing, Calc inventory and source provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
### 2026-11-29T11:27:33.850Z — VERIFY — ok

By: CODER

Note: 69 targeted Calc tests passed in 10 files with one worker. The unrelated automatic label admission failure was reproduced on ae45783bd and filtered from the successful rerun. Office typecheck, formatting, ESLint, JSDoc, dependencies, file size, routing, provenance and inventory passed.
Attempts: 0

VerifyStepsRef: doc_version=3, doc_updated_at=2026-11-29T11:27:12.929Z, excerpt_hash=sha256:47bea1d292f8a428792cf4b9865b67b0fcecb6563f6eda06eeff9314f9aa9d16

Details:

BlueprintSnapshotRef:
- state: current
- path: /Users/odubinkin/Projects/vite-office-calc/.agentplane/tasks/202611291112-VGX1N7/blueprint/resolved-snapshot.json
- old_digest: 23e90949b361896db4bad22faae185e25ac5146bbf3a642bddea30871e90818c
- current_digest: 23e90949b361896db4bad22faae185e25ac5146bbf3a642bddea30871e90818c
- route_changed: no
- safe_command: agentplane blueprint snapshot 202611291112-VGX1N7

DecisionContextRef:
- operator_action: run_exact_argv
- can_execute_now: true
- safe_command: agentplane task verify-show 202611291112-VGX1N7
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

- Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-sheet-rename,calc-sheet-tab-dialogs,calc-sheet-popup,calc-presenters,calc-scenarios,calc-workbench,calc-named-ranges,calc-options}.test.tsx src/sc/source/core/data/document.sheet-names.test.ts src/sc/source/filter/xml/ods-named-expressions.test.ts -t '^(?!.*uses the automatic label switch for formula admission and the connected data range)'`.
- Result: pass.
- Evidence: 69 tests passed in 10 affected files. Includes both native rename dialog interactions, sheet menu, tab popup, double-click, grouped and protected state, typed name and index, Calc formula recalculation, original Navigator sheet and range labels, comment activation and focus, Undo, Redo and ODS.
- Scope: the single-sheet rename boundary and affected sheet, Navigator, names, comments, and persistence modules. The test uses the pinned navigator.ods fixture with cached values for the SHEET and FORMULA expressions unrelated to the ported Navigator assertions.

- Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.VGX1N7-baseline.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/calc-options.test.tsx -t 'uses the automatic label switch'`.
- Result: fail on baseline ae45783bd and on the initial current checkout run at the same assertion.
- Evidence: calc-options.test.tsx:151 expects false from EnterString after disabling automatic label search, but receives true on both revisions. The baseline config reads the pre-task production sources directly from the baseline commit without changing the checkout.
- Scope: unrelated formula admission when automatic label lookup is disabled. The focused successful rerun filters out this pre-existing case under the user's affected-module test scope. The failure remains available in both logs.

- Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/VGX1N7-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/VGX1N7-source-paths.txt`; `node output/calc-next/VGX1N7-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/VGX1N7-provenance.ts`; `node_modules/.bin/tsx output/calc-next/VGX1N7-semantics.ts`; `npm run inventory:parity:calc`.
- Result: pass.
- Evidence: 17 authored files passed JSDoc, 15 runtime owners have scoped provenance (5 mapped), and Calc inventory reported zero semantic violations.
- Scope: source, routing, dependencies, file size, registry and pinned source mappings.

- CALC-931 records the original displayed-sheet protection rule before resolving the optional target Index.
- Inline modifier-click editing and the remaining Navigator categories are separate. The browser completes the Navigator comment cursor focus before opening its caption editor, preserving the direct source sequence.
