---
id: "202611291112-VGX1N7"
title: "Connect Calc sheet rename and Navigator name refresh"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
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
  state: "pending"
  updated_at: null
  updated_by: null
  note: null
  attempts: 0
commit: null
comments:
  -
    author: "CODER"
    body: "Start: connect the native sheet rename dialog, typed commands, history, and Navigator refresh."
events:
  -
    type: "status"
    at: "2026-11-29T11:12:15.999Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native sheet rename dialog, typed commands, history, and Navigator refresh."
doc_version: 3
doc_updated_at: "2026-11-29T11:27:12.929Z"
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
