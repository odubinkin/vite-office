---
id: "202611291043-N5B4S4"
title: "Connect Calc Navigator scenario selection and properties"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on:
  - "202611291024-QHS3RF"
tags:
  - "code"
verify:
  - "Run affected Calc UI and ODS Vitest files with one worker, Office typecheck, formatting, ESLint, JSDoc, policy routing, dependencies, source size, Calc inventory and source provenance."
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:43:41.653Z"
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
    body: "Start: connect the native Navigator scenario state and property editing to the Calc workbench."
events:
  -
    type: "status"
    at: "2026-11-29T10:43:55.537Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: connect the native Navigator scenario state and property editing to the Calc workbench."
doc_version: 3
doc_updated_at: "2026-11-29T10:51:13.869Z"
doc_updated_by: "CODER"
description: "Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state."
sections:
  Summary: |-
    Connect Calc Navigator scenario selection and properties

    Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.
  Scope: |-
    - In scope: Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.
    - Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario selection and properties".
  Plan: "Trace Navigator panel, ScScenarioWindow and document shell to the pinned sources. Implement the existing Navigator command and its scenario list and comment mode, apply scenarios using the native slot, and edit scenario properties via the original slot, dialog state and metadata undo. Keep the default sheet content mode navigable through the available sheet model. Scope scenario management to selection and edit; generic sheet deletion with native reference restoration and other Navigator categories remain separate. Record preserved source quirks and update Calc provenance and inventory."
  Verify Steps: "Verify F5 and View Navigator, native scenario list/selection/comment/keyboard, property edit and protection, name collision, undo/redo and ODS through affected Calc UI and filter suites with one worker. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, source size, inventory and pinned provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection,calc-sheet-popup}.test.tsx src/sc/source/filter/xml/ods-what-if.test.ts src/sc/source/core/data/document.sheet-names.test.ts`.
    - Result: pass.
    - Evidence: 42 tests in 6 affected Calc files, including 8 scenario cases. Navigator opens through F5 and the View menu, lists sheet scenarios, routes scenario-sheet entries to their base, shows a selected scenario comment or the scenario sheet's sole comment, and applies a scenario on Return. Properties cover protection, cancellation, valid rename, name collision, CopyAll initialization, Undo, Redo, and ODS persistence.
    - Scope: mounted Calc UI, source sheet-name boundary and ODS scenario state. The targeted run uses a single worker as requested.

    - Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/N5B4S4-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/N5B4S4-source-paths.txt`; `node output/calc-next/N5B4S4-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/N5B4S4-provenance.ts`; `node_modules/.bin/tsx output/calc-next/N5B4S4-semantics.ts`; `npm run inventory:parity:calc`.
    - Result: pass.
    - Evidence: 15 authored files passed JSDoc, 14 runtime owners have provenance (5 mapped), and Calc inventory reported zero semantic violations.
    - Scope: source, policy, dependencies, file size and pinned LibreOffice mappings.

    - CALC-926 and CALC-927 record the original behavior when a requested edit name collides and when the editor initializes a saved CopyAll scenario.
    - Navigator uses an independent browser dock and the current workbook's Sheets contents. Scenario deletion, other content categories and selection across documents remain separate work.
    - The pinned Graphify file exceeds the installed CLI's 512 MiB parser limit. The local Calc Graphify query and direct pinned source inspection supplied source context for this change.
id_source: "generated"
---
## Summary

Connect Calc Navigator scenario selection and properties

Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.

## Scope

- In scope: Connect the native Calc Navigator scenario list and comment, scenario activation, and original scenario properties dialog and history using existing document state.
- Out of scope: unrelated refactors not required for "Connect Calc Navigator scenario selection and properties".

## Plan

Trace Navigator panel, ScScenarioWindow and document shell to the pinned sources. Implement the existing Navigator command and its scenario list and comment mode, apply scenarios using the native slot, and edit scenario properties via the original slot, dialog state and metadata undo. Keep the default sheet content mode navigable through the available sheet model. Scope scenario management to selection and edit; generic sheet deletion with native reference restoration and other Navigator categories remain separate. Record preserved source quirks and update Calc provenance and inventory.

## Verify Steps

Verify F5 and View Navigator, native scenario list/selection/comment/keyboard, property edit and protection, name collision, undo/redo and ODS through affected Calc UI and filter suites with one worker. Run Office types, scoped Prettier, ESLint and JSDoc, routing, dependencies, source size, inventory and pinned provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection,calc-sheet-popup}.test.tsx src/sc/source/filter/xml/ods-what-if.test.ts src/sc/source/core/data/document.sheet-names.test.ts`.
- Result: pass.
- Evidence: 42 tests in 6 affected Calc files, including 8 scenario cases. Navigator opens through F5 and the View menu, lists sheet scenarios, routes scenario-sheet entries to their base, shows a selected scenario comment or the scenario sheet's sole comment, and applies a scenario on Return. Properties cover protection, cancellation, valid rename, name collision, CopyAll initialization, Undo, Redo, and ODS persistence.
- Scope: mounted Calc UI, source sheet-name boundary and ODS scenario state. The targeted run uses a single worker as requested.

- Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/N5B4S4-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/N5B4S4-source-paths.txt`; `node output/calc-next/N5B4S4-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/N5B4S4-provenance.ts`; `node_modules/.bin/tsx output/calc-next/N5B4S4-semantics.ts`; `npm run inventory:parity:calc`.
- Result: pass.
- Evidence: 15 authored files passed JSDoc, 14 runtime owners have provenance (5 mapped), and Calc inventory reported zero semantic violations.
- Scope: source, policy, dependencies, file size and pinned LibreOffice mappings.

- CALC-926 and CALC-927 record the original behavior when a requested edit name collides and when the editor initializes a saved CopyAll scenario.
- Navigator uses an independent browser dock and the current workbook's Sheets contents. Scenario deletion, other content categories and selection across documents remain separate work.
- The pinned Graphify file exceeds the installed CLI's 512 MiB parser limit. The local Calc Graphify query and direct pinned source inspection supplied source context for this change.
