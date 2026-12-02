---
id: "202612021605-WBY6W8"
title: "Connect native Calc URL fields to hyperlink commands and dialog"
status: "DOING"
priority: "med"
owner: "CODER"
revision: 6
origin:
  system: "manual"
depends_on: []
tags:
  - "calc"
  - "ui"
task_kind: "code"
mutation_scope: "code"
verify:
  - "Run focused Vitest coverage for Calc hyperlink editing, cell command dialogs, clipboard and ODS rich text fields."
  - "Run scoped TypeScript and registry checks and verify the dialog and command flow in Chromium."
plan_approval:
  state: "approved"
  updated_at: "2026-12-02T16:05:58.812Z"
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
    body: "Start: Connect native Calc URL field actions and hyperlink dialog."
events:
  -
    type: "status"
    at: "2026-12-02T16:05:59.205Z"
    author: "CODER"
    from: "TODO"
    to: "DOING"
    note: "Start: Connect native Calc URL field actions and hyperlink dialog."
doc_version: 3
doc_updated_at: "2026-12-02T16:22:42.109Z"
doc_updated_by: "CODER"
description: "Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests."
sections:
  Summary: |-
    Connect native Calc URL fields to hyperlink commands and dialog

    Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.
  Scope: |-
    - In scope: Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.
    - Out of scope: unrelated refactors not required for "Connect native Calc URL fields to hyperlink commands and dialog".
  Plan: "Port native EditView field selection and Sheet/Edit Shell hyperlink command behavior. Reuse URLField items, clipboard and shared dialog structures. Keep URL activation and cell editing browser-native. Validate command availability and action lifecycles, rich field round-trip and adjacent clipboard regressions, plus scoped static and browser checks."
  Verify Steps: |-
    1. Run only the focused Calc hyperlink, Character, edit clipboard, worksheet clipboard, edit effects and ODS field tests plus the affected shared URL-field tests. Check worksheet replacement, mixed and multiple URL fields, edit popup, and ODS persistence.
    2. Check the office TypeScript project, changed-source ESLint and JSDoc, module boundaries, file-size limit, and the changed modules’ provenance and semantic registry.
    3. In Chromium, insert a link into selected cell text, copy its URL from the edit popup, commit the field and reach its document destination with the hyperlink modifier.
  Verification: |-
    <!-- BEGIN VERIFICATION RESULTS -->
    <!-- END VERIFICATION RESULTS -->
  Rollback Plan: |-
    - Revert task-related commit(s).
    - Re-run required checks to confirm rollback safety.
  Findings: |-
    - Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-character-dialog.test.tsx src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts --maxWorkers=2`.
      Result: pass. Evidence: 46 scenarios in six Calc files. Scope: the hyperlink popup and dialog, editing and clipboard behavior, and ODS storage. The final hyperlink and edit clipboard replay passed 13 scenarios in two files after the source-specific distinction between Ctrl+K and the Edit Hyperlink command was added.
    - Command: From apps/office, `../../node_modules/.bin/vitest run src/cui/source/dialogs/hyperlinkinternettabpage.test.ts src/editeng/source/items/native-field-values.test.ts --maxWorkers=2`.
      Result: pass. Evidence: 9 scenarios in two shared files. Scope: native field values and the browser Internet page's source query-removal behavior.
    - Command: `npm run typecheck --workspace @vite-office/office`, `node_modules/.bin/eslint $(cat output/calc-next/WBY6W8-paths.txt) --max-warnings 0`, `node output/calc-next/WBY6W8-jsdoc.mjs`, `node scripts/check-file-size.mjs`, `node scripts/check-module-boundaries.mjs`, `node_modules/.bin/tsx output/calc-next/WBY6W8-provenance.ts`, `node_modules/.bin/tsx output/calc-next/WBY6W8-semantics.ts`, and `git diff --check`.
      Result: pass. Evidence: 15 authored files passed scoped ESLint and JSDoc. Fourteen changed production provenance and semantic records passed. Scope: changed Calc behavior, registry, source contracts and module boundaries.
    - Command: Chromium with `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
      Result: pass. Evidence: Browser inserted the link into “this” inside “Read this now”, copied “#C3”, committed the field and jumped to C3 with the platform hyperlink modifier. The document page was repositioned and its content made scrollable after Chromium showed its original action bar below the viewport.
    - Pinned source cases: The tdf80043 empty/text, multiple-field and worksheet replacement behaviors are exercised. The tdf148437 workflow uses an existing Calc string-result formula as the starting cell. Calc's HYPERLINK formula evaluator, drawing-button links, native target picker and desktop new-document link page are separate source paths beyond the existing native text-field slice.
    - Full suite execution is excluded by the goal's test scope.
id_source: "generated"
---
## Summary

Connect native Calc URL fields to hyperlink commands and dialog

Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.

## Scope

- In scope: Route Calc hyperlink insertion, opening, editing, copying and removal through native EditEngine fields in cell editing and worksheet views. Project the pinned hyperlink commands and dialog into the browser UI and verify rich field persistence, text projection and command state with focused tests.
- Out of scope: unrelated refactors not required for "Connect native Calc URL fields to hyperlink commands and dialog".

## Plan

Port native EditView field selection and Sheet/Edit Shell hyperlink command behavior. Reuse URLField items, clipboard and shared dialog structures. Keep URL activation and cell editing browser-native. Validate command availability and action lifecycles, rich field round-trip and adjacent clipboard regressions, plus scoped static and browser checks.

## Verify Steps

1. Run only the focused Calc hyperlink, Character, edit clipboard, worksheet clipboard, edit effects and ODS field tests plus the affected shared URL-field tests. Check worksheet replacement, mixed and multiple URL fields, edit popup, and ODS persistence.
2. Check the office TypeScript project, changed-source ESLint and JSDoc, module boundaries, file-size limit, and the changed modules’ provenance and semantic registry.
3. In Chromium, insert a link into selected cell text, copy its URL from the edit popup, commit the field and reach its document destination with the hyperlink modifier.

## Verification

<!-- BEGIN VERIFICATION RESULTS -->
<!-- END VERIFICATION RESULTS -->

## Rollback Plan

- Revert task-related commit(s).
- Re-run required checks to confirm rollback safety.

## Findings

- Command: From apps/office, `../../node_modules/.bin/vitest run --config ../../output/calc-next/XDPBX1-vitest.config.ts src/sc/browser/presentation/calc-hyperlink.test.tsx src/sc/browser/presentation/calc-character-dialog.test.tsx src/sc/browser/presentation/calc-edit-clipboard.test.tsx src/sc/browser/presentation/calc-cell-clipboard.test.tsx src/sc/browser/presentation/calc-edit-effects.test.tsx src/sc/source/filter/xml/ods-rich-text-fields.test.ts --maxWorkers=2`.
  Result: pass. Evidence: 46 scenarios in six Calc files. Scope: the hyperlink popup and dialog, editing and clipboard behavior, and ODS storage. The final hyperlink and edit clipboard replay passed 13 scenarios in two files after the source-specific distinction between Ctrl+K and the Edit Hyperlink command was added.
- Command: From apps/office, `../../node_modules/.bin/vitest run src/cui/source/dialogs/hyperlinkinternettabpage.test.ts src/editeng/source/items/native-field-values.test.ts --maxWorkers=2`.
  Result: pass. Evidence: 9 scenarios in two shared files. Scope: native field values and the browser Internet page's source query-removal behavior.
- Command: `npm run typecheck --workspace @vite-office/office`, `node_modules/.bin/eslint $(cat output/calc-next/WBY6W8-paths.txt) --max-warnings 0`, `node output/calc-next/WBY6W8-jsdoc.mjs`, `node scripts/check-file-size.mjs`, `node scripts/check-module-boundaries.mjs`, `node_modules/.bin/tsx output/calc-next/WBY6W8-provenance.ts`, `node_modules/.bin/tsx output/calc-next/WBY6W8-semantics.ts`, and `git diff --check`.
  Result: pass. Evidence: 15 authored files passed scoped ESLint and JSDoc. Fourteen changed production provenance and semantic records passed. Scope: changed Calc behavior, registry, source contracts and module boundaries.
- Command: Chromium with `npm run dev --workspace @vite-office/office -- --host 127.0.0.1 --port 4178 --strictPort`.
  Result: pass. Evidence: Browser inserted the link into “this” inside “Read this now”, copied “#C3”, committed the field and jumped to C3 with the platform hyperlink modifier. The document page was repositioned and its content made scrollable after Chromium showed its original action bar below the viewport.
- Pinned source cases: The tdf80043 empty/text, multiple-field and worksheet replacement behaviors are exercised. The tdf148437 workflow uses an existing Calc string-result formula as the starting cell. Calc's HYPERLINK formula evaluator, drawing-button links, native target picker and desktop new-document link page are separate source paths beyond the existing native text-field slice.
- Full suite execution is excluded by the goal's test scope.
