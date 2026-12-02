---
id: "202612021626-D2SWMT"
title: "Connect native Calc character insertion commands and picker"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "code"
  - "frontend"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused Calc symbol and formatting-mark, Writer character picker and shared font-map tests, plus scoped TypeScript, lint and source checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:26:19.842Z"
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
    body: "Start: Connect native character insertion and share the browser map picker."
events:
  -
    type: "status"
    at: "2026-12-02T16:26:20.208Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect native character insertion and share the browser map picker."
doc_version: 3
doc_updated_at: "2026-12-02T16:37:38.573Z"
doc_updated_by: "CODER"
description: "Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage."
sections:
  Summary: |-
    Connect native Calc character insertion commands and picker

    Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage.
  Scope: |-
    - In scope: Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage.
    - Out of scope: unrelated refactors not required for "Connect native Calc character insertion commands and picker".
  Plan: "Share the current native character picker and data across Calc and Writer. Preserve the Calc toolbar history popup and edit-only formatting marks, and use native typed symbol/font requests and script item sets. Prove insertion, replacement and persistence with focused application and shared tests."
  Verify Steps: |-
    1. Verify menu and toolbar picker entry, native typed symbol dispatch, formatting marks and selection behavior in focused Calc tests.
    2. Replay Writer enclosure-picker and shared font character-map tests.
    3. Run office TypeScript and changed-source lint, JSDoc, registry, file-size and dependency checks.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-character-map.test.tsx src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/source/core/data/script-type.test.ts --maxWorkers=2`.
      Result: pass. Evidence: 19 scenarios in 4 Calc files. Scope: worksheet character insertion, editor selection and formatting marks, history popup and its context actions, native script classification and ODS font run round-trip.
    - Command: From apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx --maxWorkers=2` and `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/vcl/browser/font-character-map.test.ts src/vcl/source/font/fontcharmap.test.ts --maxWorkers=2`.
      Result: pass. Evidence: 4 Writer and 7 shared scenarios. Scope: fixed-font Writer enclosure picker, glyph names, history and shared font maps.
    - Command: `npm run typecheck --workspace @vite-office/office`, `node_modules/.bin/eslint $(cat output/calc-next/D2SWMT-paths.txt) --max-warnings 0`, `node output/calc-next/D2SWMT-jsdoc.mjs`, `node scripts/check-module-boundaries.mjs`, `node scripts/check-file-size.mjs`, `node_modules/.bin/tsx output/calc-next/D2SWMT-provenance.ts`, `node_modules/.bin/tsx output/calc-next/D2SWMT-semantics.ts`, `git diff --check`.
      Result: pass. Evidence: 15 authored runtime, test and tooling files passed scoped checks, 13 changed modules passed provenance and semantic validation, and the moved generated character inventory is byte-identical.
    - Command: Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
      Result: pass. Evidence: replaced selected “word” with favorite “Ω” and committed “a Ω z”, then opened More Characters and inserted U+00A9 into the next cell.
    - Scope: The original Calc character-map dialog, direct symbol requests and eight formatting marks are represented. The separate Unicode notation toggle, Insert Field menu and drawing text shell require their own source routes.
id_source: "generated"
---
## Summary

Connect native Calc character insertion commands and picker

Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage.

## Scope

- In scope: Expose Calc Insert Symbol, the standard toolbar character history popup, and all eight native formatting-mark commands. Share the existing browser character-map implementation with the Writer bracket picker, keeping its existing fixed-font behavior. Route symbols and font attributes through native Calc worksheet and edit selections and verify the affected browser surfaces and rich-text storage.
- Out of scope: unrelated refactors not required for "Connect native Calc character insertion commands and picker".

## Plan

Share the current native character picker and data across Calc and Writer. Preserve the Calc toolbar history popup and edit-only formatting marks, and use native typed symbol/font requests and script item sets. Prove insertion, replacement and persistence with focused application and shared tests.

## Verify Steps

1. Verify menu and toolbar picker entry, native typed symbol dispatch, formatting marks and selection behavior in focused Calc tests.
2. Replay Writer enclosure-picker and shared font character-map tests.
3. Run office TypeScript and changed-source lint, JSDoc, registry, file-size and dependency checks.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-character-map.test.tsx src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-edit-font.test.tsx src/sc/source/core/data/script-type.test.ts --maxWorkers=2`.
  Result: pass. Evidence: 19 scenarios in 4 Calc files. Scope: worksheet character insertion, editor selection and formatting marks, history popup and its context actions, native script classification and ODS font run round-trip.
- Command: From apps/office, `../../node_modules/.bin/vitest run --config vitest.writer.config.ts src/sw/browser/presentation/WriterSearchTwoLinesPage.test.tsx --maxWorkers=2` and `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/vcl/browser/font-character-map.test.ts src/vcl/source/font/fontcharmap.test.ts --maxWorkers=2`.
  Result: pass. Evidence: 4 Writer and 7 shared scenarios. Scope: fixed-font Writer enclosure picker, glyph names, history and shared font maps.
- Command: `npm run typecheck --workspace @vite-office/office`, `node_modules/.bin/eslint $(cat output/calc-next/D2SWMT-paths.txt) --max-warnings 0`, `node output/calc-next/D2SWMT-jsdoc.mjs`, `node scripts/check-module-boundaries.mjs`, `node scripts/check-file-size.mjs`, `node_modules/.bin/tsx output/calc-next/D2SWMT-provenance.ts`, `node_modules/.bin/tsx output/calc-next/D2SWMT-semantics.ts`, `git diff --check`.
  Result: pass. Evidence: 15 authored runtime, test and tooling files passed scoped checks, 13 changed modules passed provenance and semantic validation, and the moved generated character inventory is byte-identical.
- Command: Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
  Result: pass. Evidence: replaced selected “word” with favorite “Ω” and committed “a Ω z”, then opened More Characters and inserted U+00A9 into the next cell.
- Scope: The original Calc character-map dialog, direct symbol requests and eight formatting marks are represented. The separate Unicode notation toggle, Insert Field menu and drawing text shell require their own source routes.
