---
id: "202611291024-QHS3RF"
title: "Connect Calc scenario creation and range extension"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 7
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "scenarios"
verify: []
plan_approval:
  state: "approved"
  updated_at: "2026-11-29T10:24:58.700Z"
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
    body: "Start: continue direct-mode task in current checkout."
events:
  -
    type: "status"
    at: "2026-11-29T10:25:06.725Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: continue direct-mode task in current checkout."
doc_version: 3
doc_updated_at: "2026-11-29T10:39:33.479Z"
doc_updated_by: "CODER"
description: "Port Scenario Manager, copy and insertion lifecycle, scenario options, creation history and native extension through the existing saved-scenario model."
sections:
  Summary: |-
    Connect Calc scenario creation and range extension

    Port Scenario Manager, copy and insertion lifecycle, scenario options, creation history and native extension through the existing saved-scenario model.
  Scope: "Scenario Manager create and extend command, dialog and native defaults, selected versus whole-sheet copy, scenario marks/protection, adjacent insertion and reference/selection integrity, creation and extension Undo/Redo and ODS. Include relevant tests, registry and documented source findings. Existing saved selection and file policies remain as before."
  Plan: "Use pinned ScNewScenarioDlg, ScViewFunc, ScDocShell, TableContentCopier and original scenario history contracts. Reuse existing sheet copying, reference updates, pattern operations, sheet modal and ODS owners. Port native creation interaction and critical edge cases."
  Verify Steps: "Port both Scenario Manager calls from native scenarios.py, verify defaults and validation, named scenarios, copy bounds, copy-back, whole-sheet visibility and extension, source formulas and sheets after insertion, Undo/Redo and ODS. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, policy routing, Calc inventory and provenance."
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection,calc-database-range}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-named-expressions,ods-database-ranges}.test.ts src/sc/source/core/data/{reference-protocol,clipboard-attribute-copy}.test.ts src/sc/source/ui/view/tabview3.test.ts`.
    - Result: pass.
    - Evidence: 10 files, 46 tests. Both native Scenario Manager interactions using B1:B4 are ported. Coverage includes warning and default options, range extension, whole-sheet visibility, typed arguments, copy-back, ODS roundtrip, Undo and Redo, database owner indices, and formula listeners on surviving sheets.
    - Scope: scenario UI, sheet state and protocol, and affected document filters. The targeted configuration restricts this run to Calc as requested.

    - Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/QHS3RF-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/QHS3RF-source-paths.txt`; `node output/calc-next/QHS3RF-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/QHS3RF-provenance.ts`; `node_modules/.bin/tsx output/calc-next/QHS3RF-semantics.ts`; `npm run inventory:parity:calc`.
    - Result: pass.
    - Evidence: 17 authored files passed JSDoc, 16 runtime owners have provenance (11 mapped), and Calc inventory reported zero semantic violations.
    - Scope: source, policy, dependencies, file size, registry and pinned LibreOffice responsibility mappings.

    - CALC-923 through CALC-925 document pinned native behavior retained for the protected option default, scenario balance after Undo, and tab selection after Redo.
    - Browser profile availability leaves the author blank in default comments. Arbitrary drawing object transfer and Navigator scenario property editing lie beyond this command's implementation scope.
id_source: "generated"
---
## Summary

Connect Calc scenario creation and range extension

Port Scenario Manager, copy and insertion lifecycle, scenario options, creation history and native extension through the existing saved-scenario model.

## Scope

Scenario Manager create and extend command, dialog and native defaults, selected versus whole-sheet copy, scenario marks/protection, adjacent insertion and reference/selection integrity, creation and extension Undo/Redo and ODS. Include relevant tests, registry and documented source findings. Existing saved selection and file policies remain as before.

## Plan

Use pinned ScNewScenarioDlg, ScViewFunc, ScDocShell, TableContentCopier and original scenario history contracts. Reuse existing sheet copying, reference updates, pattern operations, sheet modal and ODS owners. Port native creation interaction and critical edge cases.

## Verify Steps

Port both Scenario Manager calls from native scenarios.py, verify defaults and validation, named scenarios, copy bounds, copy-back, whole-sheet visibility and extension, source formulas and sheets after insertion, Undo/Redo and ODS. Run affected Vitest files with one worker, Office typecheck, scoped formatting lint JSDoc, dependencies, file size, policy routing, Calc inventory and provenance.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, `../../node_modules/.bin/vitest run -c ../../output/calc-next/vitest.GE34WV.config.ts --project calc --maxWorkers 1 --testTimeout 120000 --reporter verbose src/sc/browser/presentation/{calc-scenarios,calc-workbench,calc-sheet-protection,calc-database-range}.test.tsx src/sc/source/filter/xml/{ods-what-if,ods-named-expressions,ods-database-ranges}.test.ts src/sc/source/core/data/{reference-protocol,clipboard-attribute-copy}.test.ts src/sc/source/ui/view/tabview3.test.ts`.
- Result: pass.
- Evidence: 10 files, 46 tests. Both native Scenario Manager interactions using B1:B4 are ported. Coverage includes warning and default options, range extension, whole-sheet visibility, typed arguments, copy-back, ODS roundtrip, Undo and Redo, database owner indices, and formula listeners on surviving sheets.
- Scope: scenario UI, sheet state and protocol, and affected document filters. The targeted configuration restricts this run to Calc as requested.

- Command: `npm run typecheck --workspace @vite-office/office`; `git diff --check`; `xargs node_modules/.bin/prettier --check < output/calc-next/QHS3RF-paths.txt`; `xargs node_modules/.bin/eslint < output/calc-next/QHS3RF-source-paths.txt`; `node output/calc-next/QHS3RF-jsdoc.mjs`; `node .agentplane/policy/check-routing.mjs`; `npm run check:dependencies`; `npm run check:file-size`; `node_modules/.bin/tsx output/calc-next/QHS3RF-provenance.ts`; `node_modules/.bin/tsx output/calc-next/QHS3RF-semantics.ts`; `npm run inventory:parity:calc`.
- Result: pass.
- Evidence: 17 authored files passed JSDoc, 16 runtime owners have provenance (11 mapped), and Calc inventory reported zero semantic violations.
- Scope: source, policy, dependencies, file size, registry and pinned LibreOffice responsibility mappings.

- CALC-923 through CALC-925 document pinned native behavior retained for the protected option default, scenario balance after Undo, and tab selection after Redo.
- Browser profile availability leaves the author blank in default comments. Arbitrary drawing object transfer and Navigator scenario property editing lie beyond this command's implementation scope.
