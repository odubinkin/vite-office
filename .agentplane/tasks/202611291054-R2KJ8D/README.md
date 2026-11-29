---
id: "202611291054-R2KJ8D"
title: "Connect Calc Navigator scenario deletion and sheet history"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202611291043-N5B4S4"
tags:
  - "code"
verify:
  - "Verify scenario context menu and Delete key confirmation, protected behavior, retained cell and sheet metadata, Undo and Redo, cross-sheet references and ODS. Run only affected Calc tests with one worker plus Office types, formatting, lint, JSDoc, dependencies, source size, routing, Calc inventory and pinned provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:54:21.497Z"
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
    body: "Start: connect Navigator scenario deletion to the native sheet removal and undo path."
events:
  -
    type: "status"
    at: "2026-11-29T10:54:46.368Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect Navigator scenario deletion to the native sheet removal and undo path."
doc_version: 3
doc_updated_at: "2026-11-29T11:09:07.442Z"
doc_updated_by: "CODER"
description: "Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator."
sections:
  Summary: |-
    Connect Calc Navigator scenario deletion and sheet history

    Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator.
  Scope: |-
    - In scope: Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator.
    - Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario deletion and sheet history".
  Plan: "Connect navigator menu and Delete keyboard behavior and native confirmation to SID_DELETE_SCENARIO ScenarioName. Implement the native single-sheet DeleteTable and ScUndoDeleteTab responsibilities over the represented current workbook, reusing the existing structural reference update, shared-pool undo document, ScRefUndoData and browser sheet history. Restore scenario contents, metadata, reference owners and view selection. Keep the native mode differences and record any suspected upstream issues. Scope covers scenario deletion and the shared single-sheet path it uses. Update Calc registry and run focused verification only."
  Verify Steps: "Verify Navigator confirmation and cancellation, protection and Delete keyboard route, native typed dispatch, scenario and affected cell and reference state after deletion, undo/redo and ODS. Run affected Calc Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, routing, Calc inventory and pinned provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-cut,calc-sheet-protection,calc-sheet-popup,calc-sheet-outline}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-named-expressions,ods-database-ranges}.test.ts src/sc/source/core/data/{reference-protocol,clipboard-undo-copy,document.sheet-names}.test.ts`.
    - Result: pass.
    - Evidence: 83 tests passed across 12 affected files. Coverage includes the Navigator confirmation and cancellation, protected keyboard deletion, the typed command and native B2 text history assertions, scenario marks, geometry and notes, named database restoration, cross-sheet formula deletion and live listener restoration, and ODS persistence.
    - Scope: Navigator, sheet view and history, clipboard and reference owners, and affected Calc filters. The targeted test runs use a single worker.

    - Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-sheet-outline,calc-query-copy}.test.tsx src/sc/source/core/data/clipboard-undo-copy.test.ts`.
    - Result: pass.
    - Evidence: Rechecked the 36 scenario, outline, query and clipboard-copy tests after separating the note-copy helper and aligning the lazy sheet outline declaration.
    - Scope: the final copy helper and sheet outline changes.

    - Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/R2KJ8D-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/R2KJ8D-source-paths.txt`; `node output/calc-next/R2KJ8D-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/R2KJ8D-provenance.ts`; `node_modules/.bin/tsx output/calc-next/R2KJ8D-semantics.ts`; `npm run inventory:parity:calc`.
    - Result: pass.
    - Evidence: 24 authored JSDoc-checked files, 22 registered runtime owners (13 mapped), and zero semantic inventory violations.
    - Scope: source, routing, dependencies, file size, Calc inventory and pinned mappings.

    - CALC-928 through CALC-930 describe retained native behavior for protected keyboard deletion, the document command's name lookup, and sheet-level protection and RTL in single-sheet undo.
    - The shared native single-sheet deletion path covers the modeled workbook. The multi-sheet Remove command and native VBA, sparkline and additional drawing services remain separate.
    - Verification found the current column copy boundary rejects the drawing-object bit. The action now stages those objects through the separate drawing owner, following the original sheet deletion design.
id_source: "generated"
---
## Summary

Connect Calc Navigator scenario deletion and sheet history

Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator.

## Scope

- In scope: Implement the native scenario confirmation, typed delete command, original sheet deletion view path, and undoable cell and reference restoration used by the Navigator.
- Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario deletion and sheet history".

## Plan

Connect navigator menu and Delete keyboard behavior and native confirmation to SID_DELETE_SCENARIO ScenarioName. Implement the native single-sheet DeleteTable and ScUndoDeleteTab responsibilities over the represented current workbook, reusing the existing structural reference update, shared-pool undo document, ScRefUndoData and browser sheet history. Restore scenario contents, metadata, reference owners and view selection. Keep the native mode differences and record any suspected upstream issues. Scope covers scenario deletion and the shared single-sheet path it uses. Update Calc registry and run focused verification only.

## Verify Steps

Verify Navigator confirmation and cancellation, protection and Delete keyboard route, native typed dispatch, scenario and affected cell and reference state after deletion, undo/redo and ODS. Run affected Calc Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, routing, Calc inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-cut,calc-sheet-protection,calc-sheet-popup,calc-sheet-outline}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-named-expressions,ods-database-ranges}.test.ts src/sc/source/core/data/{reference-protocol,clipboard-undo-copy,document.sheet-names}.test.ts`.
- Result: pass.
- Evidence: 83 tests passed across 12 affected files. Coverage includes the Navigator confirmation and cancellation, protected keyboard deletion, the typed command and native B2 text history assertions, scenario marks, geometry and notes, named database restoration, cross-sheet formula deletion and live listener restoration, and ODS persistence.
- Scope: Navigator, sheet view and history, clipboard and reference owners, and affected Calc filters. The targeted test runs use a single worker.

- Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-sheet-outline,calc-query-copy}.test.tsx src/sc/source/core/data/clipboard-undo-copy.test.ts`.
- Result: pass.
- Evidence: Rechecked the 36 scenario, outline, query and clipboard-copy tests after separating the note-copy helper and aligning the lazy sheet outline declaration.
- Scope: the final copy helper and sheet outline changes.

- Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/R2KJ8D-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/R2KJ8D-source-paths.txt`; `node output/calc-next/R2KJ8D-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/R2KJ8D-provenance.ts`; `node_modules/.bin/tsx output/calc-next/R2KJ8D-semantics.ts`; `npm run inventory:parity:calc`.
- Result: pass.
- Evidence: 24 authored JSDoc-checked files, 22 registered runtime owners (13 mapped), and zero semantic inventory violations.
- Scope: source, routing, dependencies, file size, Calc inventory and pinned mappings.

- CALC-928 through CALC-930 describe retained native behavior for protected keyboard deletion, the document command's name lookup, and sheet-level protection and RTL in single-sheet undo.
- The shared native single-sheet deletion path covers the modeled workbook. The multi-sheet Remove command and native VBA, sparkline and additional drawing services remain separate.
- Verification found the current column copy boundary rejects the drawing-object bit. The action now stages those objects through the separate drawing owner, following the original sheet deletion design.
