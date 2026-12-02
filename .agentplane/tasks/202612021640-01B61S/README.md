---
id: "202612021640-01B61S"
title: "Connect Calc Insert Field and current date and time commands"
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
  - "Run focused Calc field/date insertion, ODS rich fields, formatter, edit input and history tests, plus scoped TypeScript, lint and registry checks."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:40:57.185Z"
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
    body: "Start: Connect the original Calc date, time and dynamic field commands."
events:
  -
    type: "status"
    at: "2026-12-02T16:40:57.568Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect the original Calc date, time and dynamic field commands."
doc_version: 3
doc_updated_at: "2026-12-02T16:53:42.245Z"
doc_updated_by: "CODER"
description: "Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence."
sections:
  Summary: |-
    Connect Calc Insert Field and current date and time commands

    Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence.
  Scope: |-
    - In scope: Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence.
    - Out of scope: unrelated refactors not required for "Connect Calc Insert Field and current date and time commands".
  Plan: "Connect the five original Calc slots with source shell state and edit selection. Consume native EditEngine field values and generalize feature insertion without changing hyperlink behavior. Port the source date/time stamping and numeric history owner with the original formatter and workbook null date. Verify menu, accelerator and ODS parity with focused checks."
  Verify Steps: |-
    1. Run focused Calc insertion, clipboard/edit and ODS field tests. Verify both formula-line and cell edit text, date/time combinations, protection, history and actual ODS field types.
    2. Validate TypeScript, lint, module boundaries, JSDoc, file size and affected semantic and provenance records.
    3. Verify source menu placement, worksheet date shortcut and actual dynamic-field insertion in Chromium.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-insert-field.test.tsx src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-document-properties.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/browser/presentation/calc-input-traversal.test.tsx --maxWorkers=2`.
      Result: pass. Evidence: 37 scenarios in 6 files. Scope: all five native insertion slots, distinct numeric and editor paths, grouped undo, protection, popup dispatch, ODS dynamic pages and title preference.
    - Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/filter/xml/ods-worker-client.test.ts src/sc/browser/filter/xml/ods-worker-runtime.test.ts src/sc/browser/filter/xml/ods-worker-boundaries.test.ts src/sc/browser/presentation/calc-insert-field.test.tsx --maxWorkers=2`.
      Result: pass. Evidence: 19 scenarios in 4 files, including 13 additional Worker scenarios. Scope: native metadata adoption before title-field evaluation and title persistence after Worker transfer.
    - Command: From apps/office, `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/framework/browser/accelerators/keymapping.test.ts src/svl/source/numbers/zforfind.locale-clock.test.ts src/sfx2/source/doc/SfxDocumentMetaData.owner.test.ts --maxWorkers=2`.
      Result: pass. Evidence: 12 shared scenarios in 3 files. Scope: semicolon controls, native clock formats and metadata ownership.
    - Command: `npm run typecheck --workspace @vite-office/office`, `node_modules/.bin/prettier --check $(cat output/calc-next/01B61S-paths.txt)`, `node_modules/.bin/eslint $(cat output/calc-next/01B61S-paths.txt) --max-warnings 0`, `node output/calc-next/01B61S-jsdoc.mjs`, `node scripts/check-file-size.mjs`, `node scripts/check-module-boundaries.mjs`, `node_modules/.bin/tsx output/calc-next/01B61S-provenance.ts`, `node_modules/.bin/tsx output/calc-next/01B61S-semantics.ts`, and `git diff --check`.
      Result: pass. Evidence: 17 changed authored files and 14 production provenance/semantic records verified.
    - Command: Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
      Result: pass. Evidence: platform semicolon shortcut wrote the worksheet date and native edit popup inserted and committed “Sheet: Sheet1”.
    - Scope: The existing platform-clock and default sheet-view profile is represented. Desktop LibreOfficeKit timezone overlay and native automation services remain separate. The original actual-zero clock branch and fixed cell-date field behavior are documented in CALC-959 and CALC-787 and retained.
id_source: "generated"
---
## Summary

Connect Calc Insert Field and current date and time commands

Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence.

## Scope

- In scope: Bind the five native Calc field and date-time insertions to the existing menu and edit selection. Preserve the source numeric date/time state machine, locale formats, protection, paste-mode reset and grouped history. Insert actual sheet-name, document-title and variable-date EditEngine fields and verify their display and ODS persistence.
- Out of scope: unrelated refactors not required for "Connect Calc Insert Field and current date and time commands".

## Plan

Connect the five original Calc slots with source shell state and edit selection. Consume native EditEngine field values and generalize feature insertion without changing hyperlink behavior. Port the source date/time stamping and numeric history owner with the original formatter and workbook null date. Verify menu, accelerator and ODS parity with focused checks.

## Verify Steps

1. Run focused Calc insertion, clipboard/edit and ODS field tests. Verify both formula-line and cell edit text, date/time combinations, protection, history and actual ODS field types.
2. Validate TypeScript, lint, module boundaries, JSDoc, file size and affected semantic and provenance records.
3. Verify source menu placement, worksheet date shortcut and actual dynamic-field insertion in Chromium.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-insert-field.test.tsx src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-document-properties.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts src/sc/browser/presentation/calc-input-traversal.test.tsx --maxWorkers=2`.
  Result: pass. Evidence: 37 scenarios in 6 files. Scope: all five native insertion slots, distinct numeric and editor paths, grouped undo, protection, popup dispatch, ODS dynamic pages and title preference.
- Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/filter/xml/ods-worker-client.test.ts src/sc/browser/filter/xml/ods-worker-runtime.test.ts src/sc/browser/filter/xml/ods-worker-boundaries.test.ts src/sc/browser/presentation/calc-insert-field.test.tsx --maxWorkers=2`.
  Result: pass. Evidence: 19 scenarios in 4 files, including 13 additional Worker scenarios. Scope: native metadata adoption before title-field evaluation and title persistence after Worker transfer.
- Command: From apps/office, `../../node_modules/.bin/vitest run --config vitest.shared.config.ts src/framework/browser/accelerators/keymapping.test.ts src/svl/source/numbers/zforfind.locale-clock.test.ts src/sfx2/source/doc/SfxDocumentMetaData.owner.test.ts --maxWorkers=2`.
  Result: pass. Evidence: 12 shared scenarios in 3 files. Scope: semicolon controls, native clock formats and metadata ownership.
- Command: `npm run typecheck --workspace @vite-office/office`, `node_modules/.bin/prettier --check $(cat output/calc-next/01B61S-paths.txt)`, `node_modules/.bin/eslint $(cat output/calc-next/01B61S-paths.txt) --max-warnings 0`, `node output/calc-next/01B61S-jsdoc.mjs`, `node scripts/check-file-size.mjs`, `node scripts/check-module-boundaries.mjs`, `node_modules/.bin/tsx output/calc-next/01B61S-provenance.ts`, `node_modules/.bin/tsx output/calc-next/01B61S-semantics.ts`, and `git diff --check`.
  Result: pass. Evidence: 17 changed authored files and 14 production provenance/semantic records verified.
- Command: Chromium against `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
  Result: pass. Evidence: platform semicolon shortcut wrote the worksheet date and native edit popup inserted and committed “Sheet: Sheet1”.
- Scope: The existing platform-clock and default sheet-view profile is represented. Desktop LibreOfficeKit timezone overlay and native automation services remain separate. The original actual-zero clock branch and fixed cell-date field behavior are documented in CALC-959 and CALC-787 and retained.
